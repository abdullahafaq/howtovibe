// Adds a social card, structured data and breadcrumbs to every lesson page.
import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { sections } from "./lib/sections";
import { AUTHOR, OG_ALT, SITE_NAME, SITE_URL, ogImage } from "./lib/seo";

const chapters = Object.fromEntries(sections);

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const { entry, head } = route;
  const id = entry.id;
  const key = id.split("/")[0];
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
      educationalLevel: "Beginner",
      author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
      isPartOf: { "@type": "Course", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: chapters[key] ?? key, item: url },
        { "@type": "ListItem", position: 3, name: entry.data.title, item: url },
      ],
    },
  ];
  head.push({ tag: "script", attrs: { type: "application/ld+json" }, content: JSON.stringify(data) });
});
