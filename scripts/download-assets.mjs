#!/usr/bin/env node
// Downloads assets for the natroceutics.com clone into public/.
// Run: node scripts/download-assets.mjs
// Extend the `assets` array as Phase 3 component extraction discovers more images/videos.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

const assets = [
  {
    url: "https://cdn.prod.website-files.com/63088dc6f3670c21541c6fe6/63a58693ea7e9c6eb044a658_fav%20copy.png",
    dest: "seo/favicon.png",
  },
  {
    url: "https://cdn.prod.website-files.com/63088dc6f3670c21541c6fe6/63a58624760c9d5ec1c4c7b2_fav_2.png",
    dest: "seo/apple-touch-icon.png",
  },
];

async function downloadOne({ url, dest }) {
  const destPath = join(publicDir, dest);
  await mkdir(dirname(destPath), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`FAILED ${url} -> ${res.status}`);
    return;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(destPath, buf);
  console.log(`OK ${dest} (${buf.length} bytes)`);
}

async function main() {
  const batchSize = 4;
  for (let i = 0; i < assets.length; i += batchSize) {
    const batch = assets.slice(i, i + batchSize);
    await Promise.all(batch.map(downloadOne));
  }
}

main();
