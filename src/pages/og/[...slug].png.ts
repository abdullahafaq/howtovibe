// One social card per lesson, plus the home card, built at build time.
import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection } from "astro:content";
import { renderCard } from "../../lib/og.mjs";
import { isAdvanced } from "../../lib/advanced";
import { chapterFor } from "../../lib/chapters";

export const getStaticPaths = (async () => {
  const docs = await getCollection("docs");
  return [
    { params: { slug: "home" }, props: {} },
    {
      params: { slug: "advanced" },
      props: {
        title: "It works. Now make it hold.",
        description: "The advanced course: races, failure, evals, rollouts and agents you can trust, for people who already ship.",
        chapter: "Advanced",
        chapterKey: "advanced",
      },
    },
    ...docs.map((doc) => {
      const advanced = isAdvanced(doc.id);
      return {
        params: { slug: doc.id },
        props: { title: doc.data.title, description: doc.data.description, chapter: chapterFor(doc.id)?.label, chapterKey: advanced ? "advanced" : doc.id.split("/")[0] },
      };
    }),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderCard(props)), {
    headers: { "Content-Type": "image/png" },
  });
