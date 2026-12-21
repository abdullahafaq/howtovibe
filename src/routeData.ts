// Adds a social card, structured data and breadcrumbs to every lesson page.
import { defineRouteMiddleware, type StarlightRouteData } from "@astrojs/starlight/route-data";
import { getCollection } from "astro:content";
import { ADVANCED, isAdvanced } from "./lib/advanced";
import { chapterFor } from "./lib/chapters";
import { sections } from "./lib/sections";
import { AUTHOR, OG_ALT, SITE_NAME, SITE_URL, ogImage } from "./lib/seo";

const chapters = Object.fromEntries(sections);
/** "plan" for plan/why-plan, "advanced/data" for advanced/data/race-conditions. */
const chapterKey = (id: string) => id.split("/").slice(0, isAdvanced(id) ? 2 : 1).join("/");

type Entry = StarlightRouteData["sidebar"][number];
type Link = Extract<Entry, { type: "link" }>;
const flat = (entries: Entry[]): Link[] => entries.flatMap((e) => (e.type === "group" ? flat(e.entries) : [e]));

// The first lesson of each chapter, which stands in for the chapter in breadcrumbs.
let firstLessons: Promise<Map<string, string>> | undefined;
function chapterStart(key: string): Promise<string | undefined> {
  firstLessons ??= getCollection("docs").then((docs) => {
    const first = new Map<string, { id: string; order: number }>();
    for (const doc of docs) {
      const chapter = chapterKey(doc.id);
      const order = doc.data.sidebar?.order ?? Number.MAX_SAFE_INTEGER;
      const best = first.get(chapter);
      if (!best || order < best.order) first.set(chapter, { id: doc.id, order });
    }
    return new Map([...first].map(([chapter, { id }]) => [chapter, id]));
  });
  return firstLessons.then((map) => map.get(key));
}

export const onRequest = defineRouteMiddleware(async (context) => {
  const route = context.locals.starlightRoute;
  const { entry, head } = route;
  const id = entry.id;
  const key = chapterKey(id);
  const advanced = isAdvanced(id);

  // Two courses, two sidebars: keep only the groups that belong to this one, and stop
  // previous and next at its edges.
  route.sidebar = route.sidebar.filter((group) => {
    const first = flat([group])[0];
    return first ? first.href.startsWith(`/${ADVANCED}`) === advanced : false;
  });
  const lessons = flat(route.sidebar);
  const at = lessons.findIndex((l) => l.isCurrent);
  if (at !== -1) route.pagination = { prev: lessons[at - 1], next: lessons[at + 1] };
  const home = advanced ? { name: `${SITE_NAME} advanced`, url: `${SITE_URL}/advanced/` } : { name: SITE_NAME, url: `${SITE_URL}/` };
  if (advanced) {
    route.siteTitleHref = "/advanced/";
    const titleTag = head.find((t) => t.tag === "title");
    if (titleTag) titleTag.content = `${entry.data.title} | ${home.name}`;
  }

  const image = ogImage(id);
  const url = `${SITE_URL}/${id}/`;
  const meta = (attrs: Record<string, string>) => head.push({ tag: "meta", attrs, content: "" });

  meta({ property: "og:image", content: image });
  meta({ property: "og:image:width", content: "1200" });
  meta({ property: "og:image:height", content: "630" });
  meta({ property: "og:image:alt", content: `${entry.data.title}. ${OG_ALT}` });
  meta({ name: "twitter:image", content: image });
  meta({ name: "twitter:title", content: entry.data.title });
  if (entry.data.description) meta({ name: "twitter:description", content: entry.data.description });

  const data = [
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: entry.data.title,
      description: entry.data.description,
      url,
      image,
      inLanguage: "en",
      isAccessibleForFree: true,
      learningResourceType: "Lesson",
      educationalLevel: advanced ? "Advanced" : "Beginner",
      author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
      isPartOf: { "@type": "Course", ...home },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: home.name, item: home.url },
        { "@type": "ListItem", position: 2, name: chapterFor(id)?.label ?? chapters[key] ?? key, item: `${SITE_URL}/${(await chapterStart(key)) ?? id}/` },
        { "@type": "ListItem", position: 3, name: entry.data.title },
      ],
    },
  ];
  head.push({ tag: "script", attrs: { type: "application/ld+json" }, content: JSON.stringify(data) });
});
