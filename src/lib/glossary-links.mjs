// Links the first use of each glossary term on a page to its glossary entry,
// with the short definition as a tooltip. Also gives each glossary row an id.
// One link per text node; a term is linked once per page.
import { readFileSync } from "node:fs";

const FILE = new URL("../content/docs/reference/glossary.mdx", import.meta.url);
const HREF = "/reference/glossary/";
const SKIP = new Set(["a", "code", "pre", "kbd", "h1", "h2", "h3", "h4", "h5", "h6", "figcaption", "button", "script", "style", "svg"]);

// Terms too often used as ordinary words to link automatically.
const NO_AUTO = new Set(["Build"]);

// Phrases where a term is part of a bigger idea, so it must not link to the glossary entry.
// The text before the match is tested, keyed by term id.
const NOT_AFTER = {
  model: /\b(?:threat|data|domain|business|mental|database|design|state|permission|pricing)\s+$/i,
};

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plain = (md) =>
  md.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/`/g, "").replace(/\s*See .*$/, "").trim();
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function loadTerms() {
  const rows = readFileSync(FILE, "utf8").split("\n").filter((l) => /^\| (?!Term |---)/.test(l));
  return rows.map((row) => {
    const auto = !NO_AUTO.has(row.split("|")[1].trim());
    const [, term, meaning] = row.split("|").map((c) => c.trim());
    // "Auth (authentication)" matches "Auth" and "authentication".
    const names = [term.replace(/\s*\(.*\)$/, ""), ...(term.match(/\(([^)]+)\)/)?.[1].split(/,\s*/) ?? [])]
      .map((n) => n.trim())
      .filter((n) => n.length > 1);
    const sources = names.map((n) => {
      const exact = /^[A-Z0-9.]+$/.test(n) || /[a-z][A-Z]|\./.test(n); // acronyms and names keep their case
      // Not inside a file name such as AGENTS.md (a dot then a letter or digit follows).
      return { re: new RegExp(`(?<![\\w./-])${escape(n)}(?:s|es)?(?![\\w-]|\\.\\w)`, exact ? "g" : "gi") };
    });
    return { term, id: slug(term.replace(/\s*\(.*\)$/, "")), tip: plain(meaning), sources: auto ? sources : [] };
  });
}

let cache;
const terms = () => (cache ??= loadTerms());


const isSkipped = (node, ctx) => {
  for (let p = ctx.parent(node); p; p = ctx.parent(p)) {
    if (p.type?.startsWith?.("mdx")) return true;
    if (p.type !== "element") continue;
    if (SKIP.has(p.tagName)) return true;
    const cls = [].concat(p.properties?.className ?? []).join(" ");
    if (/expressive-code|not-content|hv-/.test(cls)) return true;
  }
  return false;
};

const where = (ctx) => (ctx.fileURL ? decodeURIComponent(ctx.fileURL.pathname) : "");

/** Sätteri hast plugin (Astro 7's Markdown engine). */
export const glossaryPlugin = {
  name: "howtovibe-glossary",
  element: {
    filter: ["td"],
    visit(node, ctx) {
      if (!where(ctx).endsWith("reference/glossary.mdx")) return;
      const label = ctx.textContent(node).trim();
      const t = terms().find((x) => x.term === label);
      const row = ctx.parent(node);
      if (t && row) ctx.setProperty(row, "id", t.id);
    },
  },
  text(node, ctx) {
    const path = where(ctx);
    if (!path.includes("/content/docs/") || path.endsWith("reference/glossary.mdx")) return;
    const seen = (ctx.data.glossarySeen ??= new Set());
    let best;
    for (const t of terms()) {
      if (seen.has(t.id)) continue;
      for (const { re } of t.sources) {
        re.lastIndex = 0;
        for (let m; (m = re.exec(node.value)); ) {
          if (NOT_AFTER[t.id]?.test(node.value.slice(0, m.index))) continue;
          if (!best || m.index < best.m.index) best = { t, m };
          break;
        }
      }
    }
    if (!best || isSkipped(node, ctx)) return;
    const { t, m } = best;
    seen.add(t.id);
    const before = node.value.slice(0, m.index);
    const after = node.value.slice(m.index + m[0].length);
    ctx.replaceNode(node, [
      ...(before ? [{ type: "text", value: before }] : []),
      { type: "element", tagName: "a", properties: { href: `${HREF}#${t.id}`, className: ["hv-term"], title: t.tip }, children: [{ type: "text", value: m[0] }] },
      ...(after ? [{ type: "text", value: after }] : []),
    ]);
  },
};
