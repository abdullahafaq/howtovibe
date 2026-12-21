// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { sections } from "./src/lib/sections.ts";
import { advancedChapters } from "./src/lib/advanced.ts";
import { satteri } from "@astrojs/markdown-satteri";
import { glossaryPlugin } from "./src/lib/glossary-links.mjs";

export default defineConfig({
  site: "https://howtovibe.iabd.dev",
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
      favicon: "/favicon.svg",
      routeMiddleware: "./src/routeData.ts",
      titleDelimiter: "|",
      customCss: ["./src/styles/font.css", "./src/styles/theme.css", "./src/styles/sidebar-icons.css", "./src/styles/advanced.css", "./src/styles/blocks.css"],
      components: {
        PageTitle: "./src/components/PageTitle.astro",
        ThemeSelect: "./src/components/ThemeToggle.astro",
        Pagination: "./src/components/Pagination.astro",
        Sidebar: "./src/components/Sidebar.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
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
      head: [
        { tag: "link", attrs: { rel: "preload", href: "/fonts/figtree.woff2", as: "font", type: "font/woff2", crossorigin: "" } },
        { tag: "link", attrs: { rel: "alternate", type: "text/plain", title: "llms.txt", href: "/llms.txt" } },
        { tag: "link", attrs: { rel: "icon", href: "/favicon.ico", sizes: "48x48" } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
        { tag: "link", attrs: { rel: "manifest", href: "/site.webmanifest" } },
        { tag: "meta", attrs: { name: "theme-color", content: "#141312" } },
        { tag: "meta", attrs: { name: "author", content: "Abdullah Afaq" } },
        { tag: "meta", attrs: { name: "twitter:card", content: "summary_large_image" } },
      ],
      // Both courses live in one config. routeData.ts shows each page only its own course.
      sidebar: [
        ...sections.map(([directory, label]) => ({ label, items: [{ autogenerate: { directory } }] })),
        ...advancedChapters.map(({ dir, label }) => ({ label, items: [{ autogenerate: { directory: `advanced/${dir}` } }] })),
      ],
    }),
  ],
});
