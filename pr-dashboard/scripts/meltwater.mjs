const API_BASE = 'https://api.meltwater.com';

const REVIEWED_TITLES = Object.freeze({
  '台湾传媒类专业硕士留学申请难度等同于澳洲平面设计硕士申请': 'Applying for a Media Master’s in Taiwan Is as Competitive as Applying for a Graphic Design Master’s in Australia',
  '创意工作者反击AI数据抓取：RMIT推出免费网页扩展与机器无法读取的字体': 'Creative Workers Push Back Against AI Scraping: RMIT Releases a Free Browser Extension and a Machine-Unreadable Font',
  '预算832万 中国安全生产科学研究院采购仪器设备': 'China Academy of Safety Science and Technology Budgets RMB 8.32 Million for Equipment',
  '预算366.6万元 疆生产建设兵团第七师医院采购消毒供应中心设备': 'Xinjiang Production and Construction Corps Seventh Division Hospital Budgets RMB 3.666 Million for Sterile Supply Equipment',
  '2026年上海交互设计留学作品 垂直专精': '2026 Shanghai Interaction Design Study-Abroad Portfolios Focus on Specialisation',
  '游戏圈顶流齐聚，浙江加速打造游戏产业高地，这场大会看点拉满': 'Gaming Industry Leaders Gather as Zhejiang Builds Its Games Sector',
  '冯清 刘淑华：“亚洲世纪”背景下澳大利亚-东盟高等教育合作路径研究': 'Feng Qing and Liu Shuhua: Pathways for Australia–ASEAN Higher Education Cooperation in the Asian Century',
  '任和，在零下40度“追云”': 'Ren He Chases Clouds at Minus 40 Degrees',
  '沈农 ×匈牙利塞格德农村发展硕士项目是什么？博泰教育从哪些维度筛选这类中外合作项目？': 'What Is the Shenyang Agricultural University–University of Szeged Master’s in Rural Development? How Does Botai Education Assess Joint Programmes?',
  '香港室内设计博士留学如何申请': 'How to Apply for a PhD in Interior Design in Hong Kong',
  '澳洲影视传媒专业博士留学本科申请条件': 'Undergraduate Entry Requirements for Film, Television and Media PhD Study in Australia',
  '澳洲奢侈品管理专业硕士留学入学条件': 'Entry Requirements for Master’s Study in Luxury Management in Australia',
  '【澳洲·项目】天际立标，锋芒首绽 | Aurum开盘领衔墨尔本CBD北翼价值跃升': '【Australia · Project】A New Landmark Rises | Aurum Launch Leads Growth in Melbourne CBD’s Northern Quarter',
  '江南大学代表团出访澳新 务实推进交流合作': 'Jiangnan University Delegation Visits Australia and New Zealand to Advance Exchange and Cooperation',
  '澳洲传播专业作品集要求详解': 'Portfolio Requirements for Communications Programs in Australia',
  '前夫：她性欲太强我承受不住，拒给儿女抚养费，如今叶蕴仪过咋样': '“Her Sex Drive Was Too Much for Me,” Said Her Ex-Husband, Who Refused to Pay Child Support. How Is Gloria Yip Doing Now?',
  '80后老板接盘"吊顶第一股"，1元变卖子公司！': 'Business Owner Born in the 1980s Takes Over China’s First Listed Ceiling Company and Sells a Subsidiary for RMB 1!',
  '80后老板接盘"吊顶第一股"，1元变卖子公司': 'Business Owner Born in the 1980s Takes Over China’s First Listed Ceiling Company and Sells a Subsidiary for RMB 1',
  '2026交互设计本科留学前十所院校有哪些': 'Which Are the Top 10 Schools for Undergraduate Interactive Design Study Abroad in 2026?',
  '澳洲游戏设计本科留学申请条件是什么': 'Entry Requirements for Undergraduate Game Design Study in Australia',
  '2026全球能源前沿报告：光热发电配套大容量熔盐储热实现规模化部署': '2026 Global Energy Frontiers Report: Large-Scale Deployment of High-Capacity Molten Salt Thermal Storage for Solar Thermal Power',
  '研究报告 | 全球能源领域前沿技术发展报告（2026）': 'Research Report | Frontier Technology Developments in Global Energy (2026)',
  '澳洲游戏设计专业申请流程解析': 'The Application Process for Game Design Programs in Australia',
  '澳洲服装设计本科留学申请要求': 'Entry Requirements for Undergraduate Fashion Design Study in Australia',
  '澳洲奢侈品管理专业研究生留学入学条件': 'Entry Requirements for Postgraduate Luxury Management Study in Australia',
});

const TOPIC_LABELS = {
  colleges_and_universities: 'Colleges & universities',
  study_abroad: 'Study abroad',
  machine_learning_and_artificial_intelligence: 'AI & machine learning',
  art_museums_and_galleries: 'Arts & galleries',
  architecture: 'Architecture',
  design: 'Design',
  visual_arts_and_design_education: 'Design education',
  fashion_designers_and_collections: 'Fashion design',
  standardized_and_admissions_tests: 'Admissions',
};

export function getThreeMonthRange(now = new Date()) {
  const end = new Date(now);
  const start = new Date(now);
  start.setUTCMonth(start.getUTCMonth() - 3);
  return {
    start: toApiDate(start),
    end: toApiDate(end),
    startIso: start.toISOString(),
    endIso: end.toISOString(),
  };
}

function toApiDate(date) {
  return date.toISOString().replace(/\.\d{3}Z$/, '');
}

export async function fetchMeltwaterDashboard({ apiKey, searchId, now = new Date(), fetchImpl = fetch }) {
  if (!apiKey) throw new Error('MELTWATER_API_KEY is not configured');
  const range = getThreeMonthRange(now);
  const commonParams = new URLSearchParams({
    start: range.start,
    end: range.end,
    tz: 'Australia/Melbourne',
  });

  const searchResponse = await apiRequest(fetchImpl, apiKey, `/v3/searches/${searchId}`);
  const analytics = await apiRequest(fetchImpl, apiKey, `/v3/analytics/${searchId}?${commonParams}`);
  const topicsResponse = await apiRequest(fetchImpl, apiKey, `/v3/analytics/${searchId}/top_topics?${commonParams}&size=12`);
  const mentionsResponse = await apiRequest(fetchImpl, apiKey, `/v3/search/${searchId}`, {
    method: 'POST',
    body: JSON.stringify({
      start: range.start,
      end: range.end,
      page: 1,
      page_size: 100,
      sort_by: 'date',
      sort_order: 'desc',
      tz: 'Australia/Melbourne',
      template: { name: 'api.json' },
    }),
  });
  const reachResponse = await apiRequest(fetchImpl, apiKey, `/v3/analytics/${searchId}/custom`, {
    method: 'POST',
    timeoutMs: 45_000,
    body: JSON.stringify({
      start: range.start,
      end: range.end,
      tz: 'Australia/Melbourne',
      analysis: {
        type: 'measure_statistics',
        measures: ['reach', 'estimated_views'],
      },
    }),
  }).catch(() => ({}));

  const peakDays = selectPeakDays(analytics.time_series || [], 3);
  const recentDocuments = mentionsResponse.result?.documents || [];
  const peakResults = [];
  for (const peak of peakDays) {
    const cachedDocuments = selectDocumentsForDate(recentDocuments, peak.date, 4);
    if (cachedDocuments.length) {
      peakResults.push({ ...peak, documents: cachedDocuments });
      continue;
    }
    const dayRange = getDayRange(peak.date);
    try {
      const response = await apiRequest(fetchImpl, apiKey, `/v3/search/${searchId}`, {
        method: 'POST',
        body: JSON.stringify({
          start: dayRange.start,
          end: dayRange.end,
          page: 1,
          page_size: 4,
          sort_by: 'reach',
          sort_order: 'desc',
          tz: 'Australia/Melbourne',
          template: { name: 'api.json' },
        }),
      });
      peakResults.push({
        ...peak,
        documents: response.result?.documents || [],
      });
    } catch {
      peakResults.push({ ...peak, documents: [] });
    }
  }

  return normalizeDashboard({
    search: searchResponse.search,
    analytics,
    topics: topicsResponse.topics,
    documents: recentDocuments,
    reachAnalytics: reachResponse,
    peakResults,
    range,
    generatedAt: now.toISOString(),
  });
}

async function apiRequest(fetchImpl, apiKey, endpoint, options = {}) {
  const { timeoutMs = 20_000, ...fetchOptions } = options;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    await delay(1_100);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(`${API_BASE}${endpoint}`, {
        ...fetchOptions,
        headers: {
          Accept: 'application/json',
          apikey: apiKey,
          ...(fetchOptions.body ? { 'Content-Type': 'application/json' } : {}),
          ...fetchOptions.headers,
        },
        signal: controller.signal,
      });
      if (response.status === 429 && attempt < 2) {
        await delay(750 * (attempt + 1));
        continue;
      }
      if (!response.ok) throw new Error(`Meltwater request ${endpoint.split('?')[0]} failed with status ${response.status}`);
      return response.json();
    } finally {
      clearTimeout(timeout);
    }
  }
  throw new Error(`Meltwater request ${endpoint.split('?')[0]} failed after retries`);
}

function delay(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export function normalizeDashboard({ search = {}, analytics = {}, topics = [], documents = [], reachAnalytics = {}, peakResults = [], range, generatedAt }) {
  const sentiment = analytics.sentiment || {};
  const reach = reachAnalytics.result?.analysis || {};
  const trend = (analytics.time_series || []).map((item) => ({
    date: item.date,
    count: numberOrZero(item.document_count),
  }));

  return {
    meta: {
      searchId: search.id ?? null,
      searchName: String(search.name || 'RMIT China DSC').trim(),
      rangeLabel: 'Past 3 months',
      start: range.startIso,
      end: range.endIso,
      generatedAt,
    },
    summary: {
      totalMentions: numberOrZero(analytics.volume?.document_count),
      averagePerDay: numberOrZero(analytics.volume?.per_day),
      positive: numberOrZero(sentiment.positive?.document_count),
      positivePercent: numberOrZero(sentiment.positive?.percentage),
      neutral: numberOrZero(sentiment.neutral?.document_count),
      neutralPercent: numberOrZero(sentiment.neutral?.percentage),
      negative: numberOrZero(sentiment.negative?.document_count),
      negativePercent: numberOrZero(sentiment.negative?.percentage),
      potentialReach: numberOrZero(reach.reach?.sum),
      estimatedViews: numberOrZero(reach.estimated_views?.sum),
    },
    trend,
    topics: selectTopics(topics),
    mentions: documents.map(normalizeMention).filter((mention) => mention.title && mention.url),
    peaks: peakResults.map((peak) => {
      const peakDocuments = peak.documents?.length
        ? peak.documents
        : selectDocumentsForDate(documents, peak.date, 4);
      return {
        date: peak.date,
        count: numberOrZero(peak.count),
        mentions: peakDocuments.map(normalizeMention).filter((mention) => mention.title && mention.url),
      };
    }),
  };
}

function selectPeakDays(timeSeries, limit) {
  return timeSeries
    .map((item) => ({ date: item.date, count: numberOrZero(item.document_count) }))
    .filter((item) => item.date && item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

function getDayRange(dateString) {
  const start = new Date(`${dateString}T00:00:00.000Z`);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 1);
  return {
    start: `${dateString}T00:00:00`,
    end: toApiDate(end),
  };
}

function selectDocumentsForDate(documents, dateString, limit) {
  return documents
    .filter((document) => String(document.published_date || document.indexed_date || '').slice(0, 10) === dateString)
    .sort((left, right) => numberOrZero(right.source?.metrics?.reach) - numberOrZero(left.source?.metrics?.reach))
    .slice(0, limit);
}

function selectTopics(topics) {
  const leaves = [];
  const visit = (topic) => {
    if (Array.isArray(topic.sub_topics) && topic.sub_topics.length) {
      topic.sub_topics.forEach(visit);
      return;
    }
    if (topic.document_count) leaves.push(topic);
  };
  topics.forEach(visit);

  return leaves
    .filter((topic) => TOPIC_LABELS[topic.topic])
    .sort((a, b) => numberOrZero(b.document_count) - numberOrZero(a.document_count))
    .slice(0, 6)
    .map((topic) => ({
      name: TOPIC_LABELS[topic.topic] || topic.display_name || topic.topic,
      count: numberOrZero(topic.document_count),
      percentage: numberOrZero(topic.percentage),
    }));
}

function normalizeMention(document) {
  const matchedKeywords = Array.isArray(document.matched?.keywords) ? document.matched.keywords : [];
  const title = cleanText(document.content?.title || document.content?.opening_text || 'Untitled mention');
  return {
    id: String(document.id || document.external_id || ''),
    title,
    titleEn: translateTitle(title),
    source: cleanText(document.source?.name || document.source?.domain || 'Unknown source'),
    sourceType: cleanText(document.source?.information_type || document.source?.type || 'Mention'),
    url: safeUrl(document.url),
    publishedDate: document.published_date || document.indexed_date || null,
    sentiment: ['positive', 'negative', 'neutral'].includes(document.enrichments?.sentiment)
      ? document.enrichments.sentiment
      : 'neutral',
    language: cleanText(document.enrichments?.language_code || ''),
    matchedKeywords: matchedKeywords.slice(0, 6).map(cleanText),
    hitSentence: cleanText(document.matched?.hit_sentence || '').slice(0, 280),
    reach: numberOrZero(document.source?.metrics?.reach),
    estimatedViews: numberOrZero(document.metrics?.estimated_views),
  };
}

function translateTitle(title) {
  const normalized = title.replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim();
  if (Object.hasOwn(REVIEWED_TITLES, normalized)) return REVIEWED_TITLES[normalized];
  if (normalized.includes('上海性价比高的国际中本贯通学校：东鼎新加坡方向深度解析')) {
    return 'A Detailed Look at Shanghai Dongding\'s Singapore Pathway';
  }
  if (normalized.includes('第七届城市热岛效应对策国际会议')) {
    return 'The 7th International Conference on Countermeasures to Urban Heat Islands Concludes in Nanjing';
  }
  if (normalized.includes('澳洲服装设计硕士就业前景解析')) {
    return 'Fashion Design Master\'s Degrees in Australia: Career Prospects and Portfolio Preparation';
  }
  if (normalized.includes('上海大学再次亮相世界设计之都大会')) {
    return 'Shanghai University Returns to the World Design Cities Conference';
  }
  if (normalized.includes('下一代设计，正在北京发生')) {
    return 'The Next Generation of Design Is Taking Shape in Beijing';
  }
  if (normalized.includes('澳大利亚皇家墨尔本理工大学代表团到访成都东软学院')) {
    return 'RMIT University Delegation Visits Chengdu Neusoft University';
  }
  if (normalized.includes('北京时装周青年设计师扶持计划')) {
    return 'Beijing Fashion Week Emerging Designer Program Creates a Stage for New Talent';
  }
  if (normalized.includes('下一种风格，正在成形')) {
    return 'BFW NEXT | The Next Style Is Taking Shape';
  }
  if (normalized.includes('从"建造"到"创造"')) {
    return 'From “Building” to “Creating”: New Questions for Art and Design Education Amid Urban and Industrial Change';
  }
  if (normalized.includes('澳洲游戏设计专业研究生留学申请方法')) {
    return '2026 Update: How to Apply for Postgraduate Game Design Study in Australia';
  }
  if (normalized.includes('外滩大会首次设立AI艺术节')) {
    return 'The Inclusion Conference on the Bund Launches Its First AI Arts Festival';
  }
  if (normalized.includes('AI艺人开唱、顶尖数字艺术家集结')) {
    return 'AI Performers, Leading Digital Artists and 100+ Screenings Create a New AI Arts Showcase';
  }
  if (normalized.includes('中国视觉艺术百年发展史铺陈在苏州河畔')) {
    return 'A Century of Chinese Visual Arts Unfolds Along Suzhou Creek';
  }
  if (normalized.includes('风起海上，青春作答')) {
    return 'A New Wave Meets Youthful Creativity at Shanghai’s Modern Illustration Exhibition';
  }
  return '';
}

function cleanText(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function safeUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : '';
  } catch {
    return '';
  }
}

function numberOrZero(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
