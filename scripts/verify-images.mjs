import { readFileSync, readdirSync, statSync } from "fs";
import { join } from "path";

function walk(dir, files = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, files);
    else if (/\.(tsx?|jsx?)$/.test(f)) files.push(p);
  }
  return files;
}

const urls = new Set();
for (const f of walk("src")) {
  const content = readFileSync(f, "utf8");
  const re = /https:\/\/images\.unsplash\.com[^"'`\s]+/g;
  for (const m of content.matchAll(re)) urls.add(m[0]);
}

let failed = 0;
for (const u of urls) {
  const r = await fetch(u, { method: "HEAD" });
  console.log(r.status, u);
  if (!r.ok) failed++;
}
console.log(`\n${urls.size} URLs, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
