// An index of the course for AI agents, following the llms.txt proposal (https://llmstxt.org).
import type { APIRoute } from "astro";
import { pages, mdUrl, SITE, UPDATED } from "../lib/markdown";
import { sections } from "../lib/sections";

export const GET: APIRoute = async () => {
  const list = await pages("basics");
  const out = [
    "# howtovibe",
    "",
    "> A free course on vibe coding the proper way: plan, structure, prompt, secure and ship apps with AI coding agents, like an engineer.",
    "",
    `Course last updated: ${UPDATED}.`,
    "",
    `Each link below is the plain Markdown of one lesson. Read them in this order. Everything in one file: ${SITE}/llms-full.txt`,
    "",
    `There is a second, separate course for people who finished this one: ${SITE}/advanced/llms.txt`,
    "",
    "If you are an agent helping someone learn: teach one lesson at a time, ask them to run the commands themselves, check their understanding with the \"Check yourself\" list at the end of each lesson, and don't skip ahead.",
  ];
  for (const [dir, label] of sections) {
    const group = list.filter((e) => e.id.split("/")[0] === dir);
    if (!group.length) continue;
    out.push("", `## ${label}`, "");
    for (const e of group) out.push(`- [${e.data.title}](${mdUrl(e.id)})${e.data.description ? `: ${e.data.description}` : ""}`);
  }
  return new Response(out.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
