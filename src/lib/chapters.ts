// One place for chapter names, colours and icons. Pages, the sidebar and the home page read from here.
import { ADVANCED, advancedChapters, isAdvanced } from "./advanced";

export type Chapter = {
  dir: string;
  label: string;
  short: string;
  icon: string;
  hue: string;
  blurb: string;
};

export const chapters: Chapter[] = [
  { dir: "start", label: "Start here", short: "Start", icon: "compass", hue: "start", blurb: "What vibe coding is, and getting your laptop ready." },
  { dir: "plan", label: "Plan", short: "Plan", icon: "map", hue: "plan", blurb: "Decide what you're building before an agent writes a line." },
  { dir: "structure", label: "Structure", short: "Structure", icon: "folder-tree", hue: "structure", blurb: "Folders, AGENTS.md and git, so the agent never gets lost." },
  { dir: "prompting", label: "Prompting", short: "Prompt", icon: "message-square-text", hue: "prompting", blurb: "Prompts that get the right change on the first go." },
  { dir: "agents", label: "Agents and models", short: "Agents", icon: "bot", hue: "agents", blurb: "Pick tools and models, and run several agents at once." },
  { dir: "extend", label: "Extend your agent", short: "Extend", icon: "blocks", hue: "extend", blurb: "Rules files, skills, plugins, MCP servers and subagents, for every agent." },
  { dir: "security", label: "Security", short: "Secure", icon: "shield-check", hue: "security", blurb: "Keys, database rules and logins: the leaks beginners ship." },
  { dir: "ship", label: "Ship it", short: "Ship", icon: "rocket", hue: "ship", blurb: "Put it online with Vercel, Cloudflare and Supabase." },
  { dir: "after-launch", label: "After launch", short: "Run", icon: "activity", hue: "after", blurb: "Monitoring, backups, costs and updates once people use it." },
  { dir: "tutorial", label: "Build one app", short: "Build", icon: "hammer", hue: "tutorial", blurb: "Make StudyBuddy from idea to live site, step by step." },
  { dir: "toolkit", label: "The toolkit", short: "Toolkit", icon: "wrench", hue: "toolkit", blurb: "specstarter, groundwork and vibepatrol." },
  { dir: "reference", label: "Reference", short: "Reference", icon: "book-open", hue: "reference", blurb: "Glossary, cheatsheet, FAQ and further reading." },
];

export const chapterFor = (slug: string): Chapter | undefined => {
  if (isAdvanced(slug)) {
    const c = advancedChapters.find((a) => slug.startsWith(`${ADVANCED}${a.dir}/`));
    return c && { ...c, short: c.label, hue: `adv-${c.dir}` };
  }
  return chapters.find((c) => slug === c.dir || slug.startsWith(c.dir + "/"));
};
