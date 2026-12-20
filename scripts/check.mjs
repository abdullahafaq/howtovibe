// Content checks for howtovibe. Zero dependencies. Run with `npm run check`.
// Fails on: em dashes, broken internal links, missing frontmatter, missing
// "## Next" on chapter pages, and secret-shaped strings.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const DOCS = join(ROOT, "src/content/docs");
const BASE = "/howtovibe";
// Sections whose pages are a sequence and must end by pointing to the next one.
const CHAPTERS = new Set(["start", "plan", "structure", "prompting", "agents", "extend", "security", "ship", "after-launch", "tutorial"]);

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

  const section = relative(DOCS, file).split("/")[0];
  if (CHAPTERS.has(section) && !/^## Next\b/m.test(text)) errors.push(`${rel}  missing "## Next" section`);

  // Strip fenced code so example links in code don't count.
  const prose = text.replace(/```[\s\S]*?```/g, "");
  for (const m of prose.matchAll(/(?:\]\(|href=["'])(\/[^)"'\s#]*)(#[^)"'\s]*)?/g)) {
    const url = m[1];
    links++;
    if (!url.startsWith(`${BASE}/`) && url !== BASE) {
      errors.push(`${rel}  internal link without ${BASE} base: ${url}`);
      continue;
    }
    const slug = url.slice(BASE.length).replace(/^\/|\/$/g, "").toLowerCase();
    if (slug && !slugs.has(slug) && !/\.(svg|png|jpg|webp)$/.test(slug)) errors.push(`${rel}  broken link: ${url}`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  console.error(`\n${errors.length} problem(s) in ${pages.length} pages.`);
  process.exit(1);
}
console.log(`OK: ${pages.length} pages, ${links} internal links, no em dashes, no secret-shaped strings.`);
