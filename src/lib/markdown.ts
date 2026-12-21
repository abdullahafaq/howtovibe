// Turns a course page (MDX) into plain Markdown for AI agents and other readers
// that don't run JavaScript. Used by /llms.txt, /llms-full.txt and /<page>.md.
import { getCollection, type CollectionEntry } from "astro:content";
import { ADVANCED, advancedChapters, isAdvanced } from "./advanced";
import { dials, knobText, knobValue } from "./dials";
import { brand } from "./icons";
import { dedent } from "./inline";

export const SITE = "https://howtovibe.iabd.dev";

/** The day this build ran, shown as "Course last updated". */
export const UPDATED = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const ORDER = ["start", "plan", "structure", "prompting", "agents", "extend", "security", "ship", "after-launch", "tutorial", "toolkit", "reference"];

const ADVANCED_ORDER = advancedChapters.map((c) => c.dir);

/** Every page of one course in reading order (sidebar group, then sidebar order). */
export async function pages(course: "basics" | "advanced" | "all" = "all"): Promise<CollectionEntry<"docs">[]> {
  if (course === "all") return [...(await pages("basics")), ...(await pages("advanced"))];
  const advanced = course === "advanced";
  const all = await getCollection("docs", (e) => e.id !== "index" && !e.id.startsWith("404") && isAdvanced(e.id) === advanced);
  const rank = (e: CollectionEntry<"docs">) => {
    const order = advanced ? ADVANCED_ORDER : ORDER;
    const i = order.indexOf((advanced ? e.id.slice(ADVANCED.length) : e.id).split("/")[0]);
    return i === -1 ? order.length : i;
  };
  return all.sort((a, b) => rank(a) - rank(b) || (a.data.sidebar?.order ?? 99) - (b.data.sidebar?.order ?? 99) || a.id.localeCompare(b.id));
}

export const pageUrl = (id: string) => `${SITE}/${id}/`;
export const mdUrl = (id: string) => `${SITE}/${id}.md`;

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
const brandName = (key?: string) => {
  try {
    return key ? brand(key).name : "";
  } catch {
    return key ?? "";
  }
};

// Reads the props of a self-closing block component. They are plain literals written in our own lessons.
function props(tag: string): Record<string, any> {
  const out: Record<string, any> = {};
  let rest = tag.replace(/^<\w+/, "").replace(/\/?>\s*$/, "");
  while ((rest = rest.trim())) {
    const text = rest.match(/^(\w+)="([^"]*)"/);
    if (text) {
      out[text[1]] = text[2];
      rest = rest.slice(text[0].length);
      continue;
    }
    const name = rest.match(/^(\w+)=\{/);
    if (!name) break;
    // Walk to the matching brace, skipping strings.
    let depth = 0;
    let quote = "";
    let i = name[0].length - 1;
    for (; i < rest.length; i++) {
      const c = rest[i];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = "";
      } else if (c === '"' || c === "'" || c === "`") quote = c;
      else if (c === "{") depth++;
      else if (c === "}" && --depth === 0) break;
    }
    out[name[1]] = new Function(`return (${rest.slice(name[0].length, i)})`)();
    rest = rest.slice(i + 1);
  }
  return out;
}

type Row = Record<string, any>;
const answers = (rows: Row[]) => rows.map((a) => `- ${a.text} ${a.right ? "**Yes.**" : "No."} ${a.why}`).join("\n");

/** The interactive blocks as text: same content, nothing to click. */
function block(name: string, p: Record<string, any>): string {
  if (name === "Replay") {
    const track = (rows: Row[]) =>
      rows.map((s, i) => `${i + 1}. ${s.lane < 0 ? "" : `**${p.lanes[s.lane]}:** `}${s.text}${s.state ? ` (${p.state ?? "state"}: ${s.state})` : ""}`).join("\n");
    const [a, b] = p.labels ?? ["Broken", "Fixed"];
    return p.fixed ? `**${p.title}**\n\n${a}:\n\n${track(p.steps)}\n\n${b}:\n\n${track(p.fixed)}` : `**${p.title}**\n\n${track(p.steps)}`;
  }
  if (name === "Bars") return `**${p.title}**\n\n${p.items.map((i: Row) => `- ${i.label}: ${i.show}`).join("\n")}${p.note ? `\n\n${p.note}` : ""}`;
  if (name === "Sort") return `**${p.title}**\n\n${p.items.map((i: Row) => `- ${i.text} **${i.answer === "a" ? p.a : p.b}.** ${i.why}`).join("\n")}`;
  if (name === "Spot") return `**${p.title}**\n\n\`\`\`${p.lang ?? "ts"}\n${dedent(p.code)}\n\`\`\`\n\nThe bug is on line ${[p.line].flat().join(" and ")}. ${p.why}`;
  if (name === "Quiz") return `**${p.question}**\n\n${answers(p.answers)}`;
  if (name === "Dial") {
    const d = dials[p.kind];
    const r = d.read(Object.fromEntries(d.knobs.map((k) => [k.id, knobValue(k, k.value)])));
    return `**${p.title ?? d.title}** With ${d.knobs.map((k) => `${k.label.toLowerCase()}: ${knobText(k, k.value)}`).join(", ")}: ${r.big}. ${r.say}`;
  }
  return "";
}

/** Replaces block components with text. Runs before code is split off, because Spot carries code in a prop. */
function blocks(text: string): string {
  return text
    // One-line blocks first, so the pattern for longer ones can't run on from them.
    .replace(/^<(Replay|Bars|Sort|Spot|Dial|Quiz)\b.*\/>$/gm, (t, name: string) => block(name, props(t)))
    .replace(/^<(Replay|Bars|Sort|Spot|Dial|Quiz)\b(?:(?!^\/?>$)[\s\S])*^\/>$/gm, (t, name: string) => block(name, props(t)))
    // A quiz with code inside: question, then the code, then the answers.
    .replace(/^<Quiz\b((?:(?!^\/?>$)[\s\S])*)^>$([\s\S]*?)^<\/Quiz>$/gm, (_, head: string, body: string) => {
      const p = props(`<Quiz${head}/>`);
      return `**${p.question}**\n${body}\n${answers(p.answers)}`;
    })
    .replace(/^<Story\b((?:(?!^\/?>$)[\s\S])*)^>$([\s\S]*?)^<\/Story>$/gm, (_, head: string, body: string) => {
      const p = props(`<Story${head}/>`);
      return `**True story: ${p.who}, ${p.when}.** ${p.stat} ${p.statNote}.\n${body}\nSource: [${p.source}](${p.href})`;
    })
    .replace(/^<Short\b[^>]*>$/gm, "**The short version**");
}

// Rewrites MDX components and site links outside code.
function prose(text: string): string {
  return text
    .replace(/^import .*$/gm, "")
    // <Flow items={[{ label, note }, ...]} /> becomes a numbered list.
    .replace(/<Flow\b[\s\S]*?\]\}\s*\/>/g, (t) => {
      const title = t.match(/^<Flow\s+label="([^"]*)"/m)?.[1] ?? t.match(/\blabel="([^"]*)"\s*\n?\s*items=/)?.[1];
      const steps = [...t.matchAll(/\{[^{}]*\}/g)].map((m, i) => {
        const label = m[0].match(/label:\s*"([^"]*)"/)?.[1] ?? "";
        const note = m[0].match(/note:\s*"([^"]*)"/)?.[1];
        return `${i + 1}. **${label}**${note ? `: ${note}` : ""}`;
      });
      return `${title ? `**${title}**\n\n` : ""}${steps.join("\n")}`;
    })
    .replace(/<Logo\b[^>]*\/>/g, (t) => attr(t, "label") ?? brandName(attr(t, "name")))
    .replace(/<Tool\b([^>]*)>([\s\S]*?)<\/Tool>/g, (_, a: string, body: string) => {
      const label = attr(a, "label") ?? brandName(attr(a, "name"));
      const href = attr(a, "href") ?? (() => { try { return brand(attr(a, "name") ?? "").url; } catch { return ""; } })();
      const role = attr(a, "for");
      return `- ${href ? `[${label}](${href})` : label}${role ? ` (${role})` : ""}: ${body.trim()}`;
    })
    .replace(/<Glance\b[^>]*\/>/g, (t) => {
      const bits = [`**By the end:** ${attr(t, "outcome") ?? ""}`];
      if (attr(t, "time")) bits.push(`**Time:** ${attr(t, "time")}`);
      if (attr(t, "need")) bits.push(`**You need:** ${attr(t, "need")}`);
      if (attr(t, "install")) bits.push(`**You'll install:** ${attr(t, "install")}`);
      return bits.join("  \n");
    })
    .replace(/<Checklist\b[^>]*>/g, (t) => `**${attr(t, "title") ?? "Check yourself"}**`)
    .replace(/<(Prompt|TabItem|Compare|Bad|Good)\b[^>]*>/g, (t) => {
      const label = attr(t, "title") ?? attr(t, "label");
      return label ? `**${label}**` : "";
    })
    .replace(/<\/?[A-Z][A-Za-z]*\b[^>]*>/g, "")
    .replace(/\]\(\/(?!\/)([^)]*)\)/g, (_, p: string) => `](${SITE}/${p})`);
}

/** The page body as Markdown, with a title and source line on top. */
export function toMarkdown(entry: CollectionEntry<"docs">, next?: CollectionEntry<"docs">): string {
  const body = blocks(entry.body ?? "")
    // Starlight asides (:::note[Title] ... :::) become a bold label line; the closing marker goes.
    .replace(/^:::(\w+)(?:\[(.*)\])?[ \t]*$/gm, (_, kind: string, title?: string) => {
      const label = ({ note: "Note", tip: "Tip", caution: "Caution", danger: "Warning" } as Record<string, string>)[kind] ?? "Note";
      return title ? `**${label}: ${title}**` : `**${label}**`;
    })
    .replace(/^:::[ \t]*$/gm, "")
    // Keep fenced code and inline code untouched; clean everything between.
    .split(/(```[\s\S]*?```)/g)
    .map((part, i) => {
      if (i % 2) return part;
      const code: string[] = [];
      const held = part.replace(/`[^`\n]*`/g, (c) => `\u0000${code.push(c) - 1}\u0000`);
      return prose(held).replace(/\u0000(\d+)\u0000/g, (_, n) => code[Number(n)]);
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const head = [`# ${entry.data.title}`, "", entry.data.description ? `> ${entry.data.description}` : "", "", `Source: ${pageUrl(entry.id)}`];
  const tail = next ? `\n\nNext: [${next.data.title}](${mdUrl(next.id)})` : "";
  return `${head.join("\n")}\n\n${body}${tail}\n`;
}
