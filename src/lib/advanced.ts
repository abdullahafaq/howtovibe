// The advanced course: its own home page, sidebar and look, under /advanced/.
/** One chapter: its folder under src/content/docs/advanced, name, icon, colour and one line about it. */
export type AdvancedChapter = { dir: string; label: string; icon: string; hue: string; blurb: string };

export const advancedChapters: AdvancedChapter[] = [
  { dir: "start", label: "The shift", icon: "compass", hue: "#7c8aa5", blurb: "What changes when other people depend on what you build." },
  { dir: "design", label: "Design", icon: "pencil-ruler", hue: "#3b82f6", blurb: "Decide well before there is code, and write down why." },
  { dir: "harness", label: "Agent harness", icon: "cable", hue: "#db4b9a", blurb: "Build the setup that lets an agent do good work without you watching." },
  { dir: "data", label: "Data under pressure", icon: "database", hue: "#0ea5e9", blurb: "What a database does when everyone arrives at once." },
  { dir: "failure", label: "Failing well", icon: "unplug", hue: "#e08a0b", blurb: "Networks drop, workers die, queues fill. Plan for it." },
  { dir: "testing", label: "Tests with teeth", icon: "flask-conical", hue: "#22a85a", blurb: "Checks that fail when the code is wrong, and only then." },
  { dir: "ai", label: "AI engineering", icon: "brain-circuit", hue: "#8b5cf6", blurb: "Features and agents built on a part that is sometimes wrong." },
  { dir: "security", label: "Security in depth", icon: "shield", hue: "#ef4444", blurb: "Assume one thing is already broken. Limit what it can reach." },
  { dir: "production", label: "In production", icon: "activity", hue: "#12a594", blurb: "Release slowly, see clearly, recover fast." },
  { dir: "next", label: "Keep going", icon: "footprints", hue: "#8a8f98", blurb: "Practice that makes it stick, and what to read." },
];

export const ADVANCED = "advanced/";
export const isAdvanced = (id: string) => id.startsWith(ADVANCED);
