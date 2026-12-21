// Every lesson as plain Markdown at /<lesson>.md, for agents and text-only readers.
import type { APIRoute, GetStaticPaths } from "astro";
import { pages, toMarkdown } from "../lib/markdown";

export const getStaticPaths: GetStaticPaths = async () => {
  const courses = await Promise.all([pages("basics"), pages("advanced")]);
  return courses.flatMap((list) => list.map((entry, i) => ({ params: { slug: entry.id }, props: { entry, next: list[i + 1] } })));
};

export const GET: APIRoute = ({ props }) =>
  new Response(toMarkdown(props.entry, props.next), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
