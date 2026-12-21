// Content checks for howtovibe. Zero dependencies. Run with `npm run check`.
// Fails on: em dashes, broken internal links, missing frontmatter, missing
// "## Next" sections (the Next card does that), and secret-shaped strings.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const DOCS = join(ROOT, "src/content/docs");
const BASE = "";

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const pages = walk(DOCS).filter((f) => /\.mdx?$/.test(f));
const slugs = new Set(
  pages.map((f) => {
    const slug = relative(DOCS, f).replace(/\.mdx?$/, "").replace(/(^|\/)index$/, "");
    return slug.toLowerCase();
  }),
);
// Pages that are not lessons: the home page of the advanced course.
slugs.add("advanced");

// Repo files outside the site that must also stay clean.
const extra = ["README.md", "CONTRIBUTING.md", "SECURITY.md", "CODE_OF_CONDUCT.md", "CHANGELOG.md"].map((f) => join(ROOT, f));

const errors = [];
const secretShapes = [
  /sk-(?:ant-|proj-)?[A-Za-z0-9_-]{24,}/,
  /AKIA[0-9A-Z]{16}/,
  /ghp_[A-Za-z0-9]{30,}/,
  /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\./,
  /T3BlbkFJ/,
];

let links = 0;
for (const file of [...pages, ...extra]) {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  const rel = relative(ROOT, file);
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (line.includes("\u2014")) errors.push(`${rel}:${i + 1}  em dash`);
    for (const re of secretShapes) if (re.test(line)) errors.push(`${rel}:${i + 1}  looks like a real secret (${re.source})`);
  });
  if (!pages.includes(file)) continue;

  const front = text.startsWith("---\n") ? text.slice(4, text.indexOf("\n---", 4)) : "";
  if (!/^title:/m.test(front)) errors.push(`${rel}  missing frontmatter title`);
  if (!/^description:/m.test(front)) errors.push(`${rel}  missing frontmatter description`);

  // The Next card under each lesson comes from the sidebar order, so pages don't repeat it.
  if (/^## Next\b/m.test(text)) errors.push(`${rel}  has a "## Next" section; the Next card already links onward`);

  // Strip fenced code so example links in code don't count.
  const prose = text.replace(/```[\s\S]*?```/g, "");
  for (const m of prose.matchAll(/(?:\]\(|href=["'])(\/[^)"'\s#]*)(#[^)"'\s]*)?/g)) {
    const url = m[1];
    links++;
    const slug = url.slice(BASE.length).replace(/^\/|\/$/g, "").toLowerCase();
    if (slug && !slugs.has(slug) && !/\.(svg|png|jpg|webp)$/.test(slug)) errors.push(`${rel}  broken link: ${url}`);
  }
}

// Advanced lessons are easy to turn into walls of text, so they get limits:
// a short version up top, something to play with, short paragraphs, and a total length.
const PLAY = /^<(Replay|Quiz|Dial|Sort|Spot)\b/gm;
for (const file of pages.filter((f) => f.startsWith(join(DOCS, "advanced")))) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, "utf8").split("\n---\n").slice(1).join("\n---\n");
  if (!/^<Short\b/m.test(text)) errors.push(`${rel}  no <Short> block at the top`);
  if (!(text.match(PLAY) ?? []).length) errors.push(`${rel}  nothing to play with (Replay, Quiz, Dial, Sort or Spot)`);
  const prose = text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/^<[A-Z][^\n]*\/>$/gm, "")
    .replace(/^<[A-Z]\w*$[\s\S]*?^\/?>$/gm, "")
    .replace(/^(import|<).*$/gm, "");
  const count = (s) => s.replace(/\]\([^)]*\)/g, "]").split(/\s+/).filter((w) => /\w/.test(w)).length;
  for (const para of prose.split(/\n\s*\n/)) {
    if (/^\s*(#|\||[-*] |\d+\. |:::)/.test(para)) continue;
    if (count(para) > 50) errors.push(`${rel}  paragraph of ${count(para)} words (limit 50): "${para.trim().slice(0, 50)}..."`);
  }
  if (count(prose) > 900) errors.push(`${rel}  ${count(prose)} words of prose (limit 900)`);
  if (process.argv.includes("--stats")) console.log(`${String(count(prose)).padStart(5)} words  ${(text.match(PLAY) ?? []).length} to play with  ${rel.replace("src/content/docs/advanced/", "")}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} problem(s) in ${pages.length} pages.`);
  process.exit(1);
}
console.log(`OK: ${pages.length} pages, ${links} internal links, no em dashes, no secret-shaped strings.`);
