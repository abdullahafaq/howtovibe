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
  claude: { name: "Claude Code", si: "siClaude" },
  cursor: { name: "Cursor", si: "siCursor" },
  codex: { name: "Codex", ui: "square-terminal" },
  chatgpt: { name: "ChatGPT", ui: "message-circle" },
  gemini: { name: "Gemini", si: "siGooglegemini" },
  t3code: { name: "T3 Code", ui: "panels-top-left" },
  windsurf: { name: "Windsurf", si: "siWindsurf" },
  github: { name: "GitHub", si: "siGithub" },
  git: { name: "Git", si: "siGit" },
  actions: { name: "GitHub Actions", si: "siGithubactions" },
  vercel: { name: "Vercel", si: "siVercel" },
  cloudflare: { name: "Cloudflare", si: "siCloudflare" },
  supabase: { name: "Supabase", si: "siSupabase" },
  nextjs: { name: "Next.js", si: "siNextdotjs" },
  node: { name: "Node.js", si: "siNodedotjs" },
  npm: { name: "npm", si: "siNpm" },
  postgres: { name: "Postgres", si: "siPostgresql" },
  react: { name: "React", si: "siReact" },
  typescript: { name: "TypeScript", si: "siTypescript" },
  tailwind: { name: "Tailwind", si: "siTailwindcss" },
  homebrew: { name: "Homebrew", si: "siHomebrew" },
  sentry: { name: "Sentry", si: "siSentry" },
  stripe: { name: "Stripe", si: "siStripe" },
  resend: { name: "Resend", si: "siResend" },
  netlify: { name: "Netlify", si: "siNetlify" },
  ollama: { name: "Ollama", si: "siOllama" },
  openrouter: { name: "OpenRouter", si: "siOpenrouter" },
  deepseek: { name: "DeepSeek", si: "siDeepseek" },
  mistral: { name: "Mistral", si: "siMistralai" },
  vscode: { name: "VS Code", ui: "code-xml" },
  dependabot: { name: "Dependabot", si: "siDependabot" },
  v0: { name: "v0", si: "siV0" },
  specstarter: { name: "specstarter", ui: "file-pen-line" },
  groundwork: { name: "groundwork", ui: "layers" },
  vibepatrol: { name: "vibepatrol", ui: "shield-check" },
} as const;

/** A brand logo as inline SVG plus its display name. */
export function brand(key: string): { name: string; svg: string; hex?: string } {
  const b = (brands as Record<string, { name: string; si?: string; ui?: string }>)[key];
  if (!b) throw new Error(`Unknown brand: ${key}`);
  if (b.ui) return { name: b.name, svg: ui(b.ui) };
  const icon = (SI as unknown as Record<string, { path: string; hex: string }>)[b.si!];
  return {
    name: b.name,
    hex: icon.hex,
    svg: `<svg class="hv-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="${icon.path}"/></svg>`,
  };
}
