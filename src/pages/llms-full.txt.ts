// The whole course as one Markdown file, for agents that want everything at once.
import type { APIRoute } from "astro";
import { pages, toMarkdown } from "../lib/markdown";

export const GET: APIRoute = async () => {
  const list = await pages("basics");
  const body = list.map((e) => toMarkdown(e)).join("\n---\n\n");
  return new Response(`# howtovibe: the full course\n\n${body}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
