// An index of the advanced course for AI agents. The basics course has its own at /llms.txt.
import type { APIRoute } from "astro";
import { ADVANCED, advancedChapters } from "../../lib/advanced";
import { mdUrl, pages, SITE, UPDATED } from "../../lib/markdown";

export const GET: APIRoute = async () => {
  const list = await pages("advanced");
  const out = [
    "# howtovibe advanced",
    "",
    "> A free course for people who already ship apps with AI agents and want to build and run systems other people depend on.",
    "",
    `Course last updated: ${UPDATED}. The basics course: ${SITE}/llms.txt`,
    "",
    `Each link is the plain Markdown of one lesson. Lessons stand alone, so start from the learner's problem. Everything in one file: ${SITE}/advanced/llms-full.txt`,
    "",
    "If you are an agent helping someone learn: ask what hurts in their own project first, pick the lesson that fits, apply it to their real code, and check their understanding with the \"Check yourself\" list at the end.",
  ];
  for (const { dir, label, blurb } of advancedChapters) {
    const group = list.filter((e) => e.id.startsWith(`${ADVANCED}${dir}/`));
    if (!group.length) continue;
    out.push("", `## ${label}`, "", blurb, "");
    for (const e of group) out.push(`- [${e.data.title}](${mdUrl(e.id)})${e.data.description ? `: ${e.data.description}` : ""}`);
  }
  return new Response(out.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
