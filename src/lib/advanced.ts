// The advanced course: its own home page, sidebar and look, under /advanced/.
// [folder under src/content/docs/advanced, label, icon, one line about it]
export type AdvancedChapter = { dir: string; label: string; icon: string; blurb: string };

export const advancedChapters: AdvancedChapter[] = [
  { dir: "start", label: "The shift", icon: "compass", blurb: "What changes when other people depend on what you build." },
  { dir: "design", label: "Design", icon: "pencil-ruler", blurb: "Decide well before there is code, and write down why." },
  { dir: "harness", label: "Agent harness", icon: "cable", blurb: "Build the setup that lets an agent do good work without you watching." },
  { dir: "data", label: "Data under pressure", icon: "database", blurb: "What a database does when everyone arrives at once." },
  { dir: "failure", label: "Failing well", icon: "unplug", blurb: "Networks drop, workers die, queues fill. Plan for it." },
  { dir: "testing", label: "Tests with teeth", icon: "flask-conical", blurb: "Checks that fail when the code is wrong, and only then." },
  { dir: "ai", label: "AI engineering", icon: "brain-circuit", blurb: "Features and agents built on a part that is sometimes wrong." },
  { dir: "security", label: "Security in depth", icon: "shield", blurb: "Assume one thing is already broken. Limit what it can reach." },
  { dir: "production", label: "In production", icon: "activity", blurb: "Release slowly, see clearly, recover fast." },
  { dir: "next", label: "Keep going", icon: "footprints", blurb: "Practice that makes it stick, and what to read." },
];

export const ADVANCED = "advanced/";
export const isAdvanced = (id: string) => id.startsWith(ADVANCED);
