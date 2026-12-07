import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  SNAPSHOT_LIMITS,
  archivePreviousSnapshot,
  getNextMelbourneWeeklyRefresh,
  limitSnapshotDetails,
  serializeSnapshot,
} from './scripts/snapshot-utils.mjs';

test('caps the published detail without narrowing the Meltwater totals', async () => {
  const article = { title: 'Article', titleEn: 'Article', url: 'https://example.com/article', hitSentence: 'Unused excerpt', matchedKeywords: ['Unused'] };
  const details = Array.from({ length: 120 }, (_, index) => ({
    date: new Date(Date.UTC(2026, 0, index + 1)).toISOString().slice(0, 10),
    count: index,
  }));
  const oversized = {
    summary: { totalMentions: 3000, potentialReach: 123456 },
    trend: details.reverse(),
    topics: details,
    mentions: Array(100).fill(article),
    peaks: details.slice(0, 4).map((day) => ({ ...day, mentions: Array(5).fill(article) })),
  };
  const capped = limitSnapshotDetails(oversized);
  assert.deepEqual(capped.summary, oversized.summary);
  assert.equal(capped.trend.length, SNAPSHOT_LIMITS.trendDays);
  assert.equal(capped.trend.at(-1).count, 119);
  assert.equal(capped.topics.length, SNAPSHOT_LIMITS.topics);
  assert.equal(capped.mentions.length, SNAPSHOT_LIMITS.recentArticles);
  assert.equal(capped.peaks.length, SNAPSHOT_LIMITS.peakDays);
  assert.ok(capped.peaks.every(({ mentions }) => mentions.length === SNAPSHOT_LIMITS.articlesPerPeak));
  assert.ok(!('hitSentence' in capped.mentions[0]) && !('matchedKeywords' in capped.peaks[0].mentions[0]));
  assert.throws(() => serializeSnapshot({ title: '世'.repeat(SNAPSHOT_LIMITS.bytes / 2) }), /byte cap/);

  const published = await readFile(new URL('./data/meltwater.json', import.meta.url), 'utf8');
  assert.equal(serializeSnapshot(limitSnapshotDetails(JSON.parse(published))), published);
});

test('calculates the next Monday 10:00 in Melbourne across daylight saving', () => {
  assert.equal(
    getNextMelbourneWeeklyRefresh(new Date('2026-09-30T00:04:48.023Z')).toISOString(),
    '2026-10-04T23:00:00.000Z',
  );
  assert.equal(
    getNextMelbourneWeeklyRefresh(new Date('2026-10-05T00:30:00.000Z')).toISOString(),
    '2026-10-11T23:00:00.000Z',
  );
});

test('archives the current snapshot before a changed refresh and preserves it on identical refreshes', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'rmit-snapshot-'));
  const currentPath = path.join(directory, 'current.json');
  const previousPath = path.join(directory, 'history', 'previous.json');
  const current = { meta: { generatedAt: '2026-09-30T00:00:00Z' }, summary: { totalMentions: 246 } };
  const changed = { meta: { generatedAt: '2026-10-05T00:00:00Z' }, summary: { totalMentions: 260 } };

  try {
    await writeFile(currentPath, `${JSON.stringify(current)}\n`);
    assert.equal(await archivePreviousSnapshot({ currentPath, previousPath, nextSnapshot: changed }), true);
    assert.deepEqual(JSON.parse(await readFile(previousPath, 'utf8')), current);

    await writeFile(currentPath, `${JSON.stringify(changed)}\n`);
    assert.equal(await archivePreviousSnapshot({ currentPath, previousPath, nextSnapshot: changed }), false);
    assert.deepEqual(JSON.parse(await readFile(previousPath, 'utf8')), current);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
