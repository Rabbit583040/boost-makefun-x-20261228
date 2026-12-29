// Boost X daily 20261228-2000 entry: validates POSTS.json for make.fun submission.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

const POST_URL_PATTERN = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

function fail(message: string): never {
  throw new Error(message);
}

let raw: string;
try {
  raw = readFileSync(inputPath, "utf8");
} catch {
  fail(`Could not read POSTS.json from ${inputPath}`);
}

let manifest: unknown;
try {
  manifest = JSON.parse(raw!);
} catch {
  fail(`POSTS.json at ${inputPath} is not valid JSON`);
}

if (typeof manifest !== "object" || manifest === null || Array.isArray(manifest)) {
  fail("POSTS.json must be a JSON object");
}

const extraKeys = Object.keys(manifest).filter((key) => key !== "posts");
if (extraKeys.length > 0) {
  fail(`POSTS.json may only contain the "posts" key; found extra key(s): ${extraKeys.join(", ")}`);
}

const posts = (manifest as { posts?: unknown }).posts;

if (!Array.isArray(posts)) {
  fail('POSTS.json must contain a "posts" array');
}

if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must contain between 1 and 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
let account: string | null = null;
const validated: string[] = [];

for (const post of posts) {
  if (typeof post !== "string") {
    fail("Every entry in \"posts\" must be a string URL");
  }

  const match = POST_URL_PATTERN.exec(post);
  if (!match) {
    fail(`Not a canonical X post URL: ${post}`);
  }

  const [, handle, id] = match;
  const canonical = `https://x.com/${handle}/status/${id}`;
  if (canonical !== post) {
    fail(`Post URL is not in canonical form: ${post}`);
  }

  const normalizedHandle = handle.toLowerCase();
  if (account === null) {
    account = normalizedHandle;
  } else if (account !== normalizedHandle) {
    fail(`All posts must belong to a single account; found @${account} and @${handle}`);
  }

  if (seen.has(post)) {
    fail(`Duplicate post URL: ${post}`);
  }
  seen.add(post);
  validated.push(post);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, `${JSON.stringify({ posts: validated }, null, 2)}\n`, "utf8");

console.log(`Validated ${validated.length} post(s) from @${account}; wrote ${outputPath}`);
