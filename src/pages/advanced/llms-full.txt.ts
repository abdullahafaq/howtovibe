// The whole advanced course as one Markdown file.
import type { APIRoute } from "astro";
import { pages, toMarkdown } from "../../lib/markdown";

export const GET: APIRoute = async () => {
  const body = (await pages("advanced")).map((e) => toMarkdown(e)).join("\n---\n\n");
  return new Response(`# howtovibe advanced: the full course\n\n${body}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
