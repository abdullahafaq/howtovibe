// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://abdullahafaq.github.io",
  base: "/howtovibe",
  // Put CSS inside each page, so a page cached from an older deploy never loses its styles.
  build: { inlineStylesheets: "always" },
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
      sidebar: [
        { label: "Start here", items: [{ autogenerate: { directory: "start" } }] },
        { label: "Plan", items: [{ autogenerate: { directory: "plan" } }] },
        { label: "Structure", items: [{ autogenerate: { directory: "structure" } }] },
        { label: "Prompting", items: [{ autogenerate: { directory: "prompting" } }] },
        { label: "Agents and models", items: [{ autogenerate: { directory: "agents" } }] },
        { label: "Extend your agent", items: [{ autogenerate: { directory: "extend" } }] },
        { label: "Security", items: [{ autogenerate: { directory: "security" } }] },
        { label: "Ship it", items: [{ autogenerate: { directory: "ship" } }] },
        { label: "After launch", items: [{ autogenerate: { directory: "after-launch" } }] },
        { label: "Build one app", items: [{ autogenerate: { directory: "tutorial" } }] },
        { label: "The toolkit", items: [{ autogenerate: { directory: "toolkit" } }] },
        { label: "Reference", items: [{ autogenerate: { directory: "reference" } }] },
      ],
    }),
  ],
});
