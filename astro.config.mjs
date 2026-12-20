// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { sections } from "./src/lib/sections.ts";
import { satteri } from "@astrojs/markdown-satteri";
import { glossaryPlugin } from "./src/lib/glossary-links.mjs";

export default defineConfig({
  site: "https://abdullahafaq.github.io",
  base: "/howtovibe",
  // Put CSS inside each page, so a page cached from an older deploy never loses its styles.
  build: { inlineStylesheets: "always" },
  // Link the first use of each glossary term on a page.
  markdown: { processor: satteri({ hastPlugins: [glossaryPlugin] }) },
  integrations: [
    starlight({
      title: "howtovibe",
      description:
        "Learn to vibe code the proper way: plan, structure, prompt, secure and ship like an engineer.",
      logo: { src: "./src/assets/mark.svg", alt: "howtovibe" },
      favicon: "/mark.svg",
      customCss: ["./src/styles/font.css", "./src/styles/theme.css", "./src/styles/sidebar-icons.css"],
      components: {
        PageTitle: "./src/components/PageTitle.astro",
        ThemeSelect: "./src/components/ThemeToggle.astro",
        Pagination: "./src/components/Pagination.astro",
      },
      expressiveCode: {
        themes: ["github-dark-default", "github-light"],
        defaultProps: { wrap: true },
        styleOverrides: {
          borderRadius: "12px",
          codeFontSize: "0.9rem",
          frames: { shadowColor: "transparent" },
        },
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/abdullahafaq/howtovibe" },
      ],
      editLink: { baseUrl: "https://github.com/abdullahafaq/howtovibe/edit/main/" },
      lastUpdated: false,
      // Point agents at the plain-text version of the course.
      head: [{ tag: "link", attrs: { rel: "alternate", type: "text/plain", title: "llms.txt", href: "/howtovibe/llms.txt" } }],
      sidebar: sections.map(([directory, label]) => ({ label, items: [{ autogenerate: { directory } }] })),
    }),
  ],
});
