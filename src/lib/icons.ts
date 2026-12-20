// Inline SVG icons. UI icons come from Lucide (ISC), brand logos from Simple Icons (CC0).
import * as L from "lucide-static";
import * as SI from "simple-icons";

const toPascal = (name: string) =>
  name.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase());

/** A Lucide icon by kebab-case name, e.g. "shield-check". */
export function ui(name: string): string {
  const svg = (L as unknown as Record<string, string>)[toPascal(name)];
  if (!svg) throw new Error(`Unknown icon: ${name}`);
  return svg
    .replace(/\n\s*/g, " ")
    .replace(/class="[^"]*"/, 'class="hv-icon" aria-hidden="true" focusable="false"')
    .replace(/ width="24" height="24"/, "");
}

export type BrandKey = keyof typeof brands;

// Products without an official mark in Simple Icons get a Lucide stand-in.
export const brands = {
  claude: { name: "Claude Code", si: "siClaude", url: "https://code.claude.com/docs" },
  codex: { name: "Codex", ui: "square-terminal", url: "https://developers.openai.com/codex" },
  // Cursor became Grok Build on 30 Nov 2026 (https://grok.com/news/cursor-is-now-grok-build). Same app, same mark.
  cursor: { name: "Grok Build", si: "siCursor", url: "https://grok.com/product/build" },
  copilot: { name: "GitHub Copilot", si: "siGithubcopilot", url: "https://github.com/features/copilot" },
  gemini: { name: "Gemini CLI", si: "siGooglegemini", url: "https://github.com/google-gemini/gemini-cli" },
  antigravity: { name: "Antigravity", ui: "orbit", url: "https://antigravity.google" },
  opencode: { name: "OpenCode", si: "siOpencode", url: "https://opencode.ai" },
  t3code: { name: "T3 Code", ui: "panels-top-left", url: "https://github.com/pingdotgg/t3code" },
  windsurf: { name: "Windsurf", si: "siWindsurf", url: "https://windsurf.com" },
  zed: { name: "Zed", si: "siZedindustries", url: "https://zed.dev" },
  chatgpt: { name: "ChatGPT", ui: "message-circle", url: "https://chatgpt.com" },
  v0: { name: "v0", si: "siV0", url: "https://v0.app" },
  github: { name: "GitHub", si: "siGithub", url: "https://github.com" },
  git: { name: "Git", si: "siGit", url: "https://git-scm.com" },
  actions: { name: "GitHub Actions", si: "siGithubactions", url: "https://docs.github.com/actions" },
  dependabot: { name: "Dependabot", si: "siDependabot", url: "https://docs.github.com/code-security/dependabot" },
  vercel: { name: "Vercel", si: "siVercel", url: "https://vercel.com" },
  cloudflare: { name: "Cloudflare", si: "siCloudflare", url: "https://developers.cloudflare.com" },
  netlify: { name: "Netlify", si: "siNetlify", url: "https://www.netlify.com" },
  supabase: { name: "Supabase", si: "siSupabase", url: "https://supabase.com" },
  postgres: { name: "Postgres", si: "siPostgresql", url: "https://www.postgresql.org" },
  nextjs: { name: "Next.js", si: "siNextdotjs", url: "https://nextjs.org" },
  react: { name: "React", si: "siReact", url: "https://react.dev" },
  typescript: { name: "TypeScript", si: "siTypescript", url: "https://www.typescriptlang.org" },
  tailwind: { name: "Tailwind", si: "siTailwindcss", url: "https://tailwindcss.com" },
  vite: { name: "Vite", si: "siVite", url: "https://vite.dev" },
  vitest: { name: "Vitest", si: "siVitest", url: "https://vitest.dev" },
  eslint: { name: "ESLint", si: "siEslint", url: "https://eslint.org" },
  playwright: { name: "Playwright", ui: "drama", url: "https://playwright.dev" },
  node: { name: "Node.js", si: "siNodedotjs", url: "https://nodejs.org" },
  npm: { name: "npm", si: "siNpm", url: "https://www.npmjs.com" },
  pnpm: { name: "pnpm", si: "siPnpm", url: "https://pnpm.io" },
  bun: { name: "Bun", si: "siBun", url: "https://bun.sh" },
  docker: { name: "Docker", si: "siDocker", url: "https://www.docker.com" },
  homebrew: { name: "Homebrew", si: "siHomebrew", url: "https://brew.sh" },
  vscode: { name: "VS Code", ui: "code-xml", url: "https://code.visualstudio.com" },
  jetbrains: { name: "JetBrains", si: "siJetbrains", url: "https://www.jetbrains.com" },
  sentry: { name: "Sentry", si: "siSentry", url: "https://sentry.io" },
  posthog: { name: "PostHog", si: "siPosthog", url: "https://posthog.com" },
  stripe: { name: "Stripe", si: "siStripe", url: "https://stripe.com" },
  resend: { name: "Resend", si: "siResend", url: "https://resend.com" },
  figma: { name: "Figma", si: "siFigma", url: "https://www.figma.com" },
  linear: { name: "Linear", si: "siLinear", url: "https://linear.app" },
  notion: { name: "Notion", si: "siNotion", url: "https://www.notion.so" },
  context7: { name: "Context7", ui: "library-big", url: "https://context7.com" },
  mcp: { name: "MCP", ui: "plug", url: "https://modelcontextprotocol.io" },
  ollama: { name: "Ollama", si: "siOllama", url: "https://ollama.com" },
  openrouter: { name: "OpenRouter", si: "siOpenrouter", url: "https://openrouter.ai" },
  deepseek: { name: "DeepSeek", si: "siDeepseek", url: "https://www.deepseek.com" },
  mistral: { name: "Mistral", si: "siMistralai", url: "https://mistral.ai" },
  specstarter: { name: "specstarter", ui: "file-pen-line", url: "https://abdullahafaq.github.io/specstarter/" },
  groundwork: { name: "groundwork", ui: "layers", url: "https://github.com/abdullahafaq/groundwork" },
  vibepatrol: { name: "vibepatrol", ui: "shield-check", url: "https://github.com/abdullahafaq/vibepatrol" },
} as const;

/** A brand logo as inline SVG plus its display name. */
export function brand(key: string): { name: string; svg: string; hex?: string; url: string } {
  const b = (brands as Record<string, { name: string; si?: string; ui?: string; url: string }>)[key];
  if (!b) throw new Error(`Unknown brand: ${key}`);
  if (b.ui) return { name: b.name, svg: ui(b.ui), url: b.url };
  const icon = (SI as unknown as Record<string, { path: string; hex: string }>)[b.si!];
  return {
    name: b.name,
    url: b.url,
    hex: icon.hex,
    svg: `<svg class="hv-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="${icon.path}"/></svg>`,
  };
}
