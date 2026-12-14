#!/usr/bin/env node
/**
 * Submit guesshh.com URLs to IndexNow (Bing, Yandex, Seznam, Naver... share submissions).
 *
 * Usage:
 *   node scripts/indexnow.mjs --all                    every URL in the live sitemap
 *   node scripts/indexnow.mjs --changed <file-list>    only pages whose files changed
 *   node scripts/indexnow.mjs ... --dry-run            print what would be sent
 *
 * <file-list> is a text file of repo paths, one per line (git diff --name-only).
 * A page file (app/<route>/page.tsx) maps to its URL. A change to anything shared
 * (components, layout, styles, lib, ...) can alter every page, so it submits them all.
 * Repo-only files (scripts, workflows, lockfiles, docs) submit nothing.
 * Only URLs listed in the sitemap (app/sitemap.ts) are ever sent. The list is read from
 * the source, not https://guesshh.com/sitemap.xml: Cloudflare answers 403 to GitHub's
 * runners, so the live site can't be fetched from CI.
 *
 * The key is not a secret: IndexNow verifies ownership by fetching the key file
 * from the site, public/<KEY>.txt.
 */

import fs from "node:fs";

const HOST = "guesshh.com";
const ORIGIN = `https://${HOST}`;
const KEY = "e1cfdfc9350ae0cc6dd0d8705e15614f";
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

// Files that never change what the site serves.
const IGNORED = [
  /^scripts\//,
  /^\.github\//,
  /^README/i,
  /\.md$/i,
  /^package-lock\.json$/,
  /^pnpm-lock\.yaml$/,
  /^\.gitignore$/,
  /^public\/[0-9a-f]{32}\.txt$/, // IndexNow key file
];

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const all = args.includes("--all");
const changedIdx = args.indexOf("--changed");
const changedFile = changedIdx >= 0 ? args[changedIdx + 1] : null;

if (!all && !changedFile) {
  console.error("Usage: node scripts/indexnow.mjs --all | --changed <file-list> [--dry-run]");
  process.exit(2);
}

function sitemapUrls() {
  const src = fs.readFileSync(new URL("../app/sitemap.ts", import.meta.url), "utf8");
  const urls = [...src.matchAll(/url:\s*`\$\{baseUrl\}([^`]*)`/g)].map((m) => `${ORIGIN}${m[1]}`.replace(/\/$/, ""));
  if (urls.length === 0) throw new Error("No URLs found in app/sitemap.ts (expected url: `${baseUrl}/...` entries)");
  return [...new Set(urls)];
}

// app/page.tsx -> https://guesshh.com, app/blog/x/page.tsx -> https://guesshh.com/blog/x
function pageUrl(file) {
  const m = file.match(/^app\/(?:(.*)\/)?page\.(tsx|ts|jsx|js|mdx)$/);
  if (!m) return null;
  const route = (m[1] || "")
    .split("/")
    .filter((seg) => seg && !/^\(.*\)$/.test(seg)) // drop route groups like (marketing)
    .join("/");
  return route ? `${ORIGIN}/${route}` : ORIGIN;
}

function selectUrls(changedFiles, known) {
  const relevant = changedFiles.filter((f) => f && !IGNORED.some((re) => re.test(f)));
  if (relevant.length === 0) return { urls: [], reason: "no site files changed" };

  const pages = relevant.map(pageUrl);
  if (pages.some((u) => u === null)) {
    const shared = relevant.filter((f, i) => pages[i] === null);
    return { urls: known, reason: `shared files changed (${shared.slice(0, 5).join(", ")}${shared.length > 5 ? ", ..." : ""})` };
  }
  return { urls: [...new Set(pages)].filter((u) => known.includes(u)), reason: "changed pages" };
}

async function main() {
  const known = sitemapUrls();
  let urls;
  let reason;
  if (all) {
    urls = known;
    reason = "--all";
  } else {
    const files = fs.readFileSync(changedFile, "utf8").split(/\r?\n/).map((s) => s.trim());
    ({ urls, reason } = selectUrls(files, known));
  }

  console.log(`IndexNow: ${urls.length} URL(s), ${reason}`);
  urls.forEach((u) => console.log(`  ${u}`));
  if (urls.length === 0 || dryRun) return;

  // IndexNow rejects submissions whose key file is missing or different. Catch a wrong
  // key here; a 403 is just Cloudflare blocking this machine, and IndexNow checks itself.
  const keyRes = await fetch(KEY_LOCATION, { headers: { "cache-control": "no-cache" } }).catch(() => null);
  if (keyRes?.ok) {
    const keyText = (await keyRes.text()).trim();
    if (keyText !== KEY) throw new Error(`Key file ${KEY_LOCATION} does not contain the key`);
  } else {
    console.warn(`Could not check ${KEY_LOCATION} from here (HTTP ${keyRes?.status ?? "error"}); submitting anyway.`);
  }

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
  });
  const body = await res.text();
  // 200 = accepted, 202 = accepted, key validation pending.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow returned ${res.status}: ${body.slice(0, 300)}`);
  }
  console.log(`IndexNow accepted the submission (HTTP ${res.status}).`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
