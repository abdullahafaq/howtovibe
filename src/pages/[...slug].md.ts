// Every lesson as plain Markdown at /<lesson>.md, for agents and text-only readers.
import type { APIRoute, GetStaticPaths } from "astro";
import { pages, toMarkdown } from "../lib/markdown";

export const getStaticPaths: GetStaticPaths = async () =>
  (await pages()).map((entry) => ({ params: { slug: entry.id }, props: { entry } }));

export const GET: APIRoute = ({ props }) =>
  new Response(toMarkdown(props.entry), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
