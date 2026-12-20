// @ts-check
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://abdullahafaq.github.io",
  base: "/howtovibe",
  integrations: [
    starlight({
      title: "howtovibe",
      description:
        "Learn to vibe code the proper way: plan, structure, prompt, secure and ship like an engineer.",
      logo: { src: "./src/assets/mark.svg", alt: "howtovibe" },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/font.css", "./src/styles/theme.css"],
      components: { PageTitle: "./src/components/PageTitle.astro" },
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
        { label: "1. Plan", items: [{ autogenerate: { directory: "plan" } }] },
        { label: "2. Structure", items: [{ autogenerate: { directory: "structure" } }] },
        { label: "3. Prompting", items: [{ autogenerate: { directory: "prompting" } }] },
        { label: "4. Agents and models", items: [{ autogenerate: { directory: "agents" } }] },
        { label: "5. Security", items: [{ autogenerate: { directory: "security" } }] },
        { label: "6. Ship it", items: [{ autogenerate: { directory: "ship" } }] },
        { label: "7. After launch", items: [{ autogenerate: { directory: "after-launch" } }] },
        { label: "Build one app, start to finish", items: [{ autogenerate: { directory: "tutorial" } }] },
        { label: "The toolkit", items: [{ autogenerate: { directory: "toolkit" } }] },
        { label: "Reference", items: [{ autogenerate: { directory: "reference" } }] },
      ],
    }),
  ],
});
