#!/usr/bin/env node
// Sets the shared password for fed-uni-sem1-yoy-funnel/index.html.
// Run it yourself in a terminal (not through an agent): node fed-uni-sem1-yoy-funnel/set-password.mjs
// The password is typed at a hidden prompt and never written anywhere.
// Only a random salt and a PBKDF2-SHA256 verifier are written into index.html.
// Changing the password also signs out every remembered device.
import { pbkdf2Sync, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ITERATIONS = 310000;
const page = join(dirname(fileURLToPath(import.meta.url)), "index.html");
const b64url = (buf) => buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/u, "");

function ask(prompt) {
  return new Promise((resolve, reject) => {
    const { stdin, stdout } = process;
    if (!stdin.isTTY) { reject(new Error("Run this in an interactive terminal so the password stays hidden.")); return; }
    stdout.write(prompt);
    stdin.setRawMode(true); stdin.resume(); stdin.setEncoding("utf8");
    let value = "";
    const onData = (chunk) => {
      for (const ch of chunk) { // a paste arrives as one chunk
        if (ch === "\u0003") { stdout.write("\n"); process.exit(130); }
        if (ch === "\r" || ch === "\n" || ch === "\u0004") {
          stdin.setRawMode(false); stdin.pause(); stdin.off("data", onData); stdout.write("\n"); resolve(value); return;
        }
        if (ch === "\u007f" || ch === "\b") { value = value.slice(0, -1); continue; }
        value += ch;
      }
    };
    stdin.on("data", onData);
  });
}

const first = await ask("New shared password (hidden): ");
if (first.length < 10 || first.length > 128) { console.error("Use 10 to 128 characters."); process.exit(1); }
const second = await ask("Type it again: ");
if (first !== second) { console.error("The two entries do not match. Nothing was changed."); process.exit(1); }

const salt = randomBytes(16);
const verifier = pbkdf2Sync(first, salt, ITERATIONS, 32, "sha256");
const cfg = `const CFG = Object.freeze({"iterations": ${ITERATIONS}, "salt": "${b64url(salt)}", "verifier": "${b64url(verifier)}"});`;

const html = readFileSync(page, "utf8");
const re = /const CFG = Object\.freeze\(\{[^}]*\}\);/u;
if (!re.test(html)) { console.error("Could not find the CFG line in index.html. Nothing was changed."); process.exit(1); }
writeFileSync(page, html.replace(re, cfg));
console.log("Password set. index.html now holds only the salt and verifier. Commit index.html; share the password outside GitHub.");
