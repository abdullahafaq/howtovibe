// One social card per lesson, plus the home card, built at build time.
import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { renderCard } from "../../lib/og.mjs";
import { sections } from "../../lib/sections";

const chapters = Object.fromEntries(sections);

export const getStaticPaths = (async () => {
  const docs = await getCollection("docs");
  return [
    { params: { slug: "home" }, props: {} },
    ...docs.map((doc) => {
      const key = doc.id.split("/")[0];
      return {
        params: { slug: doc.id },
        props: { title: doc.data.title, description: doc.data.description, chapter: chapters[key], chapterKey: key },
      };
    }),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderCard(props)), {
    headers: { "Content-Type": "image/png" },
  });
