// The sliders in the advanced lessons. Each dial is plain arithmetic: the page renders the first
// result, then the browser runs the same function as the reader moves a slider.
export interface Knob {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  /** How to print the value. "steps" picks from `options` instead of using the raw number. */
  unit?: string;
  before?: string;
  options?: number[];
}
export interface Reading {
  big: string;
  say: string;
  bars?: { label: string; value: number; show: string; tone?: "bad" | "good" }[];
}
export interface Dial {
  title: string;
  knobs: Knob[];
  read: (v: Record<string, number>) => Reading;
}

const n = (x: number, digits = 0) => x.toLocaleString("en-US", { maximumFractionDigits: digits });
const pct = (x: number) => (x >= 0.9995 && x < 1 ? "over 99.9%" : x > 0 && x < 0.001 ? "under 0.1%" : `${n(x * 100, x < 0.1 || x > 0.99 ? 1 : 0)}%`);
const tone = (bad: boolean) => (bad ? ("bad" as const) : ("good" as const));

function span(minutes: number): string {
  if (minutes < 1) return `${n(minutes * 60)} seconds`;
  if (minutes < 90) return `${n(minutes, minutes < 10 ? 1 : 0)} minutes`;
  if (minutes < 60 * 48) return `${n(minutes / 60, 1)} hours`;
  return `${n(minutes / 1440, 1)} days`;
}

/** Chance that an arriving job has to wait, for `c` workers and `a` workers' worth of load (Erlang C). */
function erlangC(c: number, a: number): number {
  let term = 1;
  let sum = 1;
  for (let k = 1; k < c; k++) {
    term *= a / k;
    sum += term;
  }
  const top = ((term * a) / c) * (c / (c - a));
  return top / (sum + top);
}

export const dials: Record<string, Dial> = {
  review: {
    title: "How much of your day is review?",
    knobs: [
      { id: "prs", label: "Agent pull requests a day", min: 1, max: 30, step: 1, value: 8 },
      { id: "lines", label: "Lines changed in each", min: 20, max: 1000, step: 20, value: 300 },
      { id: "speed", label: "Lines you can really read in an hour", min: 100, max: 1000, step: 50, value: 400 },
    ],
    read: ({ prs, lines, speed }) => {
      const hours = (prs * lines) / speed;
      return {
        big: `${n(hours, 1)} hours`,
        say: hours > 8 ? "More than a working day, every day. Some of this is merging unread." : hours > 4 ? "Over half your day. The next agent you start makes the queue longer, not the product better." : "You can keep up. Smaller changes are what keeps it that way.",
        bars: [
          { label: "Review needed", value: hours, show: `${n(hours, 1)} h`, tone: tone(hours > 4) },
          { label: "A working day", value: 8, show: "8 h" },
        ],
      };
    },
  },
  chain: {
    title: "How often does the whole run succeed?",
    knobs: [
      { id: "each", label: "Each step is right", min: 80, max: 99.5, step: 0.5, value: 95, unit: "%" },
      { id: "steps", label: "Steps in a row", min: 1, max: 60, step: 1, value: 20 },
    ],
    read: ({ each, steps }) => {
      const p = Math.pow(each / 100, steps);
      return {
        big: pct(p),
        say: `of runs get all ${steps} steps right, if nothing checks the work on the way. A check that catches and fixes a mistake resets the count.`,
        bars: [
          { label: "One step", value: each, show: `${each}%`, tone: "good" },
          { label: `${steps} steps`, value: p * 100, show: pct(p), tone: tone(p < 0.8) },
        ],
      };
    },
  },
  flaky: {
    title: "How often does a good commit fail?",
    knobs: [
      { id: "tests", label: "Tests that can flake", min: 1, max: 500, step: 1, value: 100 },
      { id: "rate", label: "Each one fails for no reason", min: 0.1, max: 5, step: 0.1, value: 0.5, unit: "%" },
    ],
    read: ({ tests, rate }) => {
      const p = 1 - Math.pow(1 - rate / 100, tests);
      return {
        big: pct(p),
        say: `of runs go red with nothing wrong. ${p > 0.3 ? "At this level people press re-run without reading, and real failures get the same treatment." : "Low enough that a red run still means something."}`,
        bars: [
          { label: "One test", value: rate, show: `${rate}%`, tone: "good" },
          { label: "The whole suite", value: p * 100, show: pct(p), tone: tone(p > 0.3) },
        ],
      };
    },
  },
  retries: {
    title: "One click, how many calls?",
    knobs: [
      { id: "layers", label: "Layers that each retry", min: 1, max: 5, step: 1, value: 3 },
      { id: "tries", label: "Attempts per layer", min: 1, max: 5, step: 1, value: 3 },
    ],
    read: ({ layers, tries }) => {
      const calls = Math.pow(tries, layers);
      return {
        big: `${n(calls)} calls`,
        say: calls > 10 ? "reach the bottom service for one user action, at the moment it is already failing. Retry in one layer only." : "for one user action when the bottom service is down.",
        bars: [
          { label: "Retry in one layer", value: tries, show: n(tries), tone: "good" },
          { label: "Retry in every layer", value: calls, show: n(calls), tone: tone(calls > 10) },
        ],
      };
    },
  },
  queue: {
    title: "Why busy systems fall over suddenly",
    knobs: [
      { id: "rate", label: "Jobs arriving a second", min: 1, max: 99, step: 1, value: 60 },
      { id: "ms", label: "Time to do one job", min: 20, max: 200, step: 10, value: 100, unit: " ms" },
      { id: "workers", label: "Workers", min: 1, max: 20, step: 1, value: 10 },
    ],
    read: ({ rate, ms, workers }) => {
      const load = (rate * ms) / 1000;
      const busy = load / workers;
      if (busy >= 1)
        return {
          big: "Never catches up",
          say: `Work arrives faster than ${workers} worker${workers === 1 ? "" : "s"} can do it. The line grows until something breaks or you turn work away.`,
          bars: [
            { label: "Arriving", value: load, show: `${n(load, 1)} workers' worth`, tone: "bad" },
            { label: "Available", value: workers, show: `${workers}` },
          ],
        };
      const wait = (erlangC(workers, load) * ms) / (workers - load);
      return {
        big: `${n(wait, wait < 10 ? 1 : 0)} ms waiting`,
        say: `on average, before a job even starts. Workers are ${pct(busy)} busy. ${busy > 0.85 ? "A small bump in traffic now multiplies the wait." : "There is room for a spike."}`,
        bars: [
          { label: "Doing the job", value: ms, show: `${ms} ms`, tone: "good" },
          { label: "Waiting in line", value: wait, show: `${n(wait, wait < 10 ? 1 : 0)} ms`, tone: tone(wait > ms / 2) },
        ],
      };
    },
  },
  budget: {
    title: "How much failure does your target allow?",
    knobs: [
      { id: "target", label: "Requests that must succeed", min: 0, max: 5, step: 1, value: 2, unit: "%", options: [95, 99, 99.5, 99.9, 99.95, 99.99] },
      { id: "requests", label: "Requests a day", min: 1000, max: 200000, step: 1000, value: 20000 },
    ],
    read: ({ target, requests }) => {
      const miss = 1 - target / 100;
      const minutes = miss * 30 * 24 * 60;
      return {
        big: span(minutes),
        say: `of total outage in 30 days, or ${n(miss * requests * 30)} failed requests. ${minutes < 10 ? "Too short for a person to wake up, look and fix. This target needs automatic recovery." : minutes < 60 ? "One bad deploy can spend all of it." : "Room for a few slow rollbacks."}`,
      };
    },
  },
  canary: {
    title: "How many people meet the bad release?",
    knobs: [
      { id: "users", label: "Requests a minute", min: 10, max: 5000, step: 10, value: 600 },
      { id: "share", label: "Traffic on the new version first", min: 1, max: 50, step: 1, value: 5, unit: "%" },
      { id: "minutes", label: "Minutes until you notice", min: 1, max: 60, step: 1, value: 15 },
    ],
    read: ({ users, share, minutes }) => {
      const all = users * minutes;
      const some = (all * share) / 100;
      return {
        big: `${n(some)} instead of ${n(all)}`,
        say: `requests hit the broken version before you turn it off.`,
        bars: [
          { label: "Everyone at once", value: all, show: n(all), tone: "bad" },
          { label: `${share}% first`, value: some, show: n(some), tone: "good" },
        ],
      };
    },
  },
  cache: {
    title: "What does the hit rate buy you?",
    knobs: [
      { id: "hit", label: "Answered from the cache", min: 0, max: 99, step: 1, value: 80, unit: "%" },
      { id: "slow", label: "A trip to the database", min: 10, max: 1000, step: 10, value: 200, unit: " ms" },
      { id: "rate", label: "Requests a second", min: 1, max: 500, step: 1, value: 100 },
    ],
    read: ({ hit, slow, rate }) => {
      const load = rate * (1 - hit / 100);
      const mean = (hit / 100) * 2 + (1 - hit / 100) * slow;
      return {
        big: `${n(load, 1)} a second`,
        say: `still reach the database. The average answer takes ${n(mean)} ms, counting 2 ms for a cache hit. If the cache empties, all ${rate} arrive at once.`,
        bars: [
          { label: "With the cache", value: load, show: `${n(load, 1)}/s`, tone: "good" },
          { label: "The moment it empties", value: rate, show: `${rate}/s`, tone: "bad" },
        ],
      };
    },
  },
  tokens: {
    title: "What will the AI feature cost?",
    knobs: [
      { id: "calls", label: "Calls a day", min: 100, max: 50000, step: 100, value: 5000 },
      { id: "input", label: "Tokens sent each time", min: 500, max: 50000, step: 500, value: 8000 },
      { id: "output", label: "Tokens written back", min: 50, max: 4000, step: 50, value: 400 },
      { id: "price", label: "Price per million tokens sent", min: 0.5, max: 10, step: 0.5, value: 3, before: "$" },
      { id: "cached", label: "Share of the input that is cached", min: 0, max: 95, step: 5, value: 0, unit: "%" },
    ],
    read: ({ calls, input, output, price, cached }) => {
      const m = (calls * 30) / 1e6;
      const share = cached / 100;
      const inCost = m * input * price * (1 - share + share * 0.1);
      const outCost = m * output * price * 5;
      return {
        big: `$${n(inCost + outCost)} a month`,
        say: "counting output at five times the input price and cached input at a tenth of it. Check both against your provider's price list.",
        bars: [
          { label: "Tokens you send", value: inCost, show: `$${n(inCost)}`, tone: tone(inCost > outCost) },
          { label: "Tokens it writes", value: outCost, show: `$${n(outCost)}`, tone: tone(outCost > inCost) },
        ],
      };
    },
  },
  evals: {
    title: "Is your score real or luck?",
    knobs: [
      { id: "cases", label: "Test cases", min: 5, max: 500, step: 5, value: 20 },
      { id: "pass", label: "Passed", min: 50, max: 100, step: 1, value: 90, unit: "%" },
    ],
    read: ({ cases, pass }) => {
      // Wilson score interval at 95%.
      const z = 1.96;
      const p = pass / 100;
      const d = 1 + (z * z) / cases;
      const mid = (p + (z * z) / (2 * cases)) / d;
      const half = (z * Math.sqrt((p * (1 - p)) / cases + (z * z) / (4 * cases * cases))) / d;
      const lo = Math.max(0, mid - half) * 100;
      const hi = Math.min(1, mid + half) * 100;
      return {
        big: `${n(lo)}% to ${n(hi)}%`,
        say: `is where the true score probably sits. ${hi - lo > 15 ? "A new prompt that scores five points higher tells you nothing yet." : "Tight enough to compare two prompts that differ by a lot."}`,
        bars: [
          { label: "Could be as low as", value: lo, show: `${n(lo)}%`, tone: tone(hi - lo > 15) },
          { label: "Could be as high as", value: hi, show: `${n(hi)}%` },
        ],
      };
    },
  },
};

/** A knob's real value: some knobs step through a list instead of a range. */
export const knobValue = (k: Knob, raw: number): number => (k.options ? k.options[raw] : raw);
export const knobText = (k: Knob, raw: number): string => {
  const v = knobValue(k, raw);
  return `${k.before ?? ""}${k.options ? String(v) : n(v, 2)}${k.unit ?? ""}`;
};
