// The advanced home page: dot fields, the race player, the problem tabs, the page dots and the copy button.
import { dotField } from "./dots";

const PALETTE = ["#38bdf8", "#6c8cff", "#a78bfa", "#f472b6"];
document.querySelectorAll<HTMLCanvasElement>("canvas[data-dots]").forEach((c) =>
  dotField(
    c,
    c.dataset.dots === "word"
      ? { gap: 9, mode: "word", text: "advanced", palette: PALETTE }
      : c.dataset.dots === "field"
        ? { gap: 14, mode: "field", palette: PALETTE }
        : { gap: 7, mode: "dither", palette: PALETTE },
  ),
);

// ---------- Race ----------
// Each request counts the bookings, decides, then saves. Times are in arbitrary units.
type Step = { kind: "wait" | "count" | "decide" | "save"; from: number; to: number; sees?: number };
type Lane = { steps: Step[]; end: number; saved: boolean };
type Run = { lanes: Lane[]; length: number; say: [number, string][] };

const COUNT = 5;
const DECIDE = 3;
const SAVE = 6;
const LIMIT = 2;

function free(): Run {
  const starts = [0, 1, 1.5, 2, 3, 3.5, 4.5, 15];
  const commits: number[] = [];
  const lanes = starts.map((s): Lane => {
    const seen = commits.filter((c) => c <= s).length;
    const steps: Step[] = [
      { kind: "count", from: s, to: s + COUNT, sees: seen },
      { kind: "decide", from: s + COUNT, to: s + COUNT + DECIDE },
    ];
    let end = s + COUNT + DECIDE;
    const saved = seen < LIMIT;
    if (saved) {
      steps.push({ kind: "save", from: end, to: end + SAVE });
      end += SAVE;
      commits.push(end);
    }
    return { steps, end, saved };
  });
  return {
    lanes,
    length: 25,
    say: [
      [0, "Eight requests arrive. Each one counts the bookings first."],
      [6, "Every one of them counts 0. Nothing is saved yet."],
      [9, "0 is under the limit, so each one starts to save."],
      [14, "They all save. Each was right when it looked."],
      [23, "Seven saved, and the limit was two. No error anywhere."],
    ],
  };
}

function locked(): Run {
  let clock = 0;
  let count = 0;
  const starts = [0, 1, 1.5, 2, 3, 3.5, 4.5, 15];
  const lanes = starts.map((s): Lane => {
    const go = Math.max(s, clock);
    const steps: Step[] = [];
    if (go > s) steps.push({ kind: "wait", from: s, to: go });
    steps.push({ kind: "count", from: go, to: go + COUNT, sees: count });
    steps.push({ kind: "decide", from: go + COUNT, to: go + COUNT + DECIDE });
    let end = go + COUNT + DECIDE;
    const saved = count < LIMIT;
    if (saved) {
      steps.push({ kind: "save", from: end, to: end + SAVE });
      end += SAVE;
      count++;
    }
    clock = end;
    return { steps, end, saved };
  });
  return {
    lanes,
    length: clock + 2,
    say: [
      [0, "The first request locks this person's row. The others wait."],
      [8, "It counts 0, so it saves."],
      [14, "Now the second one looks. It counts 1, and saves."],
      [28, "From here on each one counts 2, and is refused."],
      [76, "Two saved, six refused. The queue costs time, but only for this person."],
    ],
  };
}

function setupRace(root: HTMLElement) {
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const runs: Record<string, Run> = { free: free(), lock: locked() };
  const laneEls = [...root.querySelectorAll<HTMLElement>("[data-lane]")];
  const modes = [...root.querySelectorAll<HTMLButtonElement>("[data-mode]")];
  const icon = (name: string) => q<HTMLTemplateElement>(`template[data-icon="${name}"]`).innerHTML;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mode = "free";
  let run = runs[mode]!;
  let bars: { el: HTMLElement; step: Step }[] = [];
  let at = 0; // 0 to 1 is the run, anything above is a pause on the result
  let paused = still;
  let seen = false;
  let last = 0;

  const build = () => {
    bars = [];
    laneEls.forEach((el, i) => {
      el.querySelector<HTMLElement>("[data-track]")!.replaceChildren(
        ...run.lanes[i]!.steps.map((step) => {
          const bar = document.createElement("i");
          bar.className = `race__bar is-${step.kind}`;
          bar.style.left = `${(step.from / run.length) * 100}%`;
          bar.style.width = `${((step.to - step.from) / run.length) * 100}%`;
          bar.innerHTML = `<b></b>${step.sees === undefined ? "" : `<span><em>sees </em>${step.sees}</span>`}`;
          bars.push({ el: bar, step });
          return bar;
        }),
      );
    });
  };
  const show = () => {
    const p = Math.min(1, at);
    const t = p * run.length;
    for (const { el, step } of bars) {
      const done = Math.min(1, Math.max(0, (t - step.from) / (step.to - step.from)));
      el.style.setProperty("--done", String(done));
      el.classList.toggle("is-on", done > 0);
    }
    let saved = 0;
    laneEls.forEach((el, i) => {
      const lane = run.lanes[i]!;
      const state = t < lane.end ? "" : lane.saved ? "saved" : "refused";
      if (state === "saved") saved++;
      if (el.dataset.state !== state) {
        el.dataset.state = state;
        el.querySelector("[data-end]")!.textContent = state;
      }
    });
    q("[data-saved]").textContent = String(saved);
    root.toggleAttribute("data-over", saved > LIMIT);
    q("[data-line]").style.setProperty("--at", String(p));
    const line = run.say.filter(([from]) => t >= from).at(-1)![1];
    if (q("[data-say]").textContent !== line) q("[data-say]").textContent = line;
  };
  const pick = (next: string) => {
    mode = next;
    run = runs[mode]!;
    modes.forEach((m) => m.setAttribute("aria-pressed", String(m.dataset.mode === mode)));
    build();
    at = still ? 1 : 0;
    show();
  };
  const setPaused = (on: boolean) => {
    paused = on;
    q("[data-play-icon]").innerHTML = icon(on ? "play" : "pause");
    q("[data-play]").setAttribute("aria-label", on ? "Play" : "Pause");
  };
  const tick = (now: number) => {
    const dt = Math.min(64, now - last);
    last = now;
    if (seen && !paused) {
      const seconds = mode === "free" ? 7 : 9;
      at += dt / 1000 / seconds;
      // Hold the result for three seconds, then show the other way of doing it.
      if (at > 1 + 3 / seconds) pick(mode === "free" ? "lock" : "free");
      show();
    }
    requestAnimationFrame(tick);
  };

  modes.forEach((b) =>
    b.addEventListener("click", () => {
      pick(b.dataset.mode!);
      if (!still) setPaused(false);
    }),
  );
  q("[data-play]").addEventListener("click", () => {
    if (still) pick(mode === "free" ? "lock" : "free");
    else setPaused(!paused);
  });
  new IntersectionObserver(([e]) => (seen = e!.isIntersecting), { threshold: 0.2 }).observe(root);
  pick("free");
  // Open with the race under way, not on an empty track.
  if (!still) at = 0.3;
  show();
  setPaused(paused);
  requestAnimationFrame(tick);
}
document.querySelectorAll<HTMLElement>("[data-race]").forEach(setupRace);

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Problem tabs: move on by themselves until someone picks one ----------
document.querySelectorAll<HTMLElement>("[data-ask]").forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[role=tab]")];
  let current = 0;
  let auto = !calm;
  let seen = false;
  const pick = (i: number, focus = false) => {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach((t, n) => {
      const on = n === current;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls")!)!;
      panel.hidden = !on;
      panel.classList.toggle("is-in", on && !calm);
    });
    if (focus) tabs[current]!.focus();
  };
  const stop = () => (auto = false);
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => (stop(), pick(i)));
    tab.addEventListener("keydown", (e) => {
      const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      stop();
      pick(to, true);
    });
  });
  root.addEventListener("focusin", stop);
  root.addEventListener("pointerenter", stop);
  new IntersectionObserver(
    ([e]) => {
      if (e!.isIntersecting && !seen) pick(current);
      seen = e!.isIntersecting;
    },
    { threshold: 0.35 },
  ).observe(root);
  setInterval(() => seen && auto && !document.hidden && pick(current + 1), 5500);
});

// ---------- The road: a line through every stop, with a light driving along it ----------
document.querySelectorAll<HTMLElement>("[data-road]").forEach((road) => {
  const svg = road.querySelector("svg")!;
  const stops = [...road.querySelectorAll<HTMLElement>(".stop")];
  const dots = stops.map((s) => s.querySelector<HTMLElement>("[data-dot]")!);
  const make = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string>) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };
  let whole: SVGPathElement;
  let light: SVGGElement;
  let reach: number[] = []; // how far along the line each stop is
  let total = 0;
  let gone = 0;
  let next = 0;
  let seen = false;
  let last = 0;

  const draw = () => {
    const box = road.getBoundingClientRect();
    const at = dots.map((d) => {
      const r = d.parentElement!.getBoundingClientRect();
      // offset, not the dot's own box, so a hovered (scaled) dot doesn't bend the line
      return { x: r.left - box.left + d.offsetLeft - d.parentElement!.offsetLeft + d.offsetWidth / 2, y: r.top - box.top + d.offsetTop - d.parentElement!.offsetTop + d.offsetHeight / 2 };
    });
    svg.replaceChildren();
    whole = make("path", { fill: "none" });
    let all = `M${at[0]!.x} ${at[0]!.y}`;
    reach = [0];
    for (let i = 1; i < at.length; i++) {
      const a = at[i - 1]!;
      const b = at[i]!;
      const turn = Math.abs(a.y - b.y) > 4 && Math.abs(a.x - b.x) < 4 && at[0]!.x !== at[1]!.x;
      // Swing just past the edge, so the bend clears the title under the last stop. A curve like
      // this reaches three quarters of the way to its control points.
      const right = a.x > box.width / 2;
      const swing = (((right ? box.width - a.x : a.x) + 5) / 0.75) * (right ? 1 : -1);
      const d = turn
        ? `C${a.x + swing} ${a.y} ${b.x + swing} ${b.y} ${b.x} ${b.y}`
        : `L${b.x} ${b.y}`;
      const color = stops[i - 1]!.dataset.color!;
      const start = `M${a.x} ${a.y}`;
      svg.append(make("path", { d: start + d, fill: "none", stroke: color, "stroke-width": "14", "stroke-linecap": "round", opacity: "0.16" }));
      svg.append(make("path", { d: start + d, fill: "none", stroke: color, "stroke-width": "4", "stroke-linecap": "round" }));
      all += d;
      whole.setAttribute("d", all);
      reach.push(whole.getTotalLength());
    }
    total = reach.at(-1)!;
    light = make("g", {});
    light.append(make("circle", { r: "15", fill: "currentColor", opacity: "0.16" }), make("circle", { r: "8", fill: "currentColor", opacity: "0.35" }), make("circle", { r: "4.5", fill: "currentColor" }));
    if (!calm) svg.append(light);
    next = reach.findIndex((r) => r >= gone);
  };
  const drive = (now: number) => {
    const dt = Math.min(64, now - last);
    last = now;
    if (seen && total) {
      gone += (dt / 1000) * 210;
      if (gone > total) {
        gone = 0;
        next = 0;
      }
      const p = whole.getPointAtLength(gone);
      light.setAttribute("transform", `translate(${p.x} ${p.y})`);
      if (next < reach.length && gone >= reach[next]!) {
        const dot = dots[next]!;
        dot.classList.remove("is-hot");
        void dot.offsetWidth;
        dot.classList.add("is-hot");
        next++;
      }
    }
    requestAnimationFrame(drive);
  };
  draw();
  document.fonts?.ready.then(draw);
  new ResizeObserver(draw).observe(road);
  new IntersectionObserver(([e]) => (seen = e!.isIntersecting)).observe(road);
  if (!calm) requestAnimationFrame(drive);
});

// ---------- Sample agent session: one line at a time, then again ----------
document.querySelectorAll<HTMLElement>("[data-session]").forEach((body) => {
  if (calm) return;
  const lines = [...body.children] as HTMLElement[];
  const play = () => {
    lines.forEach((l) => l.classList.remove("is-in"));
    lines.forEach((l, i) => setTimeout(() => l.classList.add("is-in"), 300 + i * 850));
    setTimeout(play, 300 + lines.length * 850 + 6000);
  };
  body.classList.add("is-animated");
  play();
});

// ---------- One dot per page read, drawn at the same size in both pictures ----------
function drawSquares() {
  document.querySelectorAll<HTMLCanvasElement>("canvas[data-squares]").forEach((canvas) => {
    const n = Number(canvas.dataset.squares);
    const width = canvas.clientWidth;
    if (!width) return;
    const cell = 2.5;
    const cols = Math.floor(width / cell);
    const height = Math.ceil(n / cols) * cell;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = getComputedStyle(canvas).color;
    for (let i = 0; i < n; i++) ctx.fillRect((i % cols) * cell, Math.floor(i / cols) * cell, cell - 0.8, cell - 0.8);
  });
}
drawSquares();
addEventListener("resize", drawSquares);
new MutationObserver(drawSquares).observe(document.documentElement, { attributeFilter: ["data-theme"] });

// ---------- Copy ----------
document.querySelector<HTMLButtonElement>("[data-copy]")?.addEventListener("click", async (e) => {
  const button = e.currentTarget as HTMLButtonElement;
  const label = button.querySelector("span")!;
  const code = document.querySelector<HTMLElement>("[data-prompt]")!;
  try {
    await navigator.clipboard.writeText(code.textContent ?? "");
    label.textContent = "Copied";
  } catch {
    getSelection()?.selectAllChildren(code);
    label.textContent = "Selected. Press copy";
  }
  setTimeout(() => (label.textContent = "Copy the prompt"), 2500);
});
