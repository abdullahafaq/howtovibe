// The advanced home page: the race player, the problem tabs, the page squares and the copy button.

// ---------- Race ----------
// Each request counts the bookings, decides, then saves. Times are in arbitrary units.
type Step = { kind: "wait" | "count" | "decide" | "save"; from: number; to: number; sees?: number };
type Lane = { steps: Step[]; end: number; saved: boolean };
type Run = { lanes: Lane[]; length: number; still: number; say: [number, string][] };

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
    still: 0.29,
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
    still: 0.42,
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
  const seek = q<HTMLInputElement>("[data-seek]");
  const laneEls = [...root.querySelectorAll<HTMLElement>("[data-lane]")];
  const icon = (name: string) => q<HTMLTemplateElement>(`template[data-icon="${name}"]`).innerHTML;
  let run = runs.free!;
  let bars: { el: HTMLElement; step: Step }[] = [];
  let playing = 0;

  const build = () => {
    bars = [];
    laneEls.forEach((el, i) => {
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      track.replaceChildren(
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
    const p = Number(seek.value) / 1000;
    const t = p * run.length;
    for (const { el, step } of bars) {
      const done = Math.min(1, Math.max(0, (t - step.from) / (step.to - step.from)));
      el.style.setProperty("--done", String(done));
      el.classList.toggle("is-on", done > 0);
    }
    let saved = 0;
    laneEls.forEach((el, i) => {
      const lane = run.lanes[i]!;
      const over = t >= lane.end;
      if (over && lane.saved) saved++;
      el.dataset.state = !over ? "" : lane.saved ? "saved" : "refused";
      el.querySelector("[data-end]")!.textContent = !over ? "" : lane.saved ? "saved" : "refused";
    });
    q("[data-saved]").textContent = String(saved);
    root.toggleAttribute("data-over", saved > LIMIT);
    q("[data-line]").style.setProperty("--at", String(p));
    const line = run.say.filter(([from]) => t >= from).at(-1)![1];
    const say = q("[data-say]");
    if (say.textContent !== line) say.textContent = line;
    seek.setAttribute("aria-valuetext", `${line} ${saved} saved.`);
  };
  const label = (on: boolean) => {
    q("[data-play-icon]").innerHTML = icon(on ? "pause" : "play");
    q("[data-play-text]").textContent = on ? "Pause" : "Play";
  };
  const stop = () => {
    cancelAnimationFrame(playing);
    playing = 0;
    label(false);
  };
  const play = () => {
    if (Number(seek.value) >= 1000) seek.value = "0";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      seek.value = "1000";
      show();
      return;
    }
    const from = Number(seek.value);
    const began = performance.now();
    const total = run.length > 40 ? 9000 : 6000;
    label(true);
    const tick = (now: number) => {
      seek.value = String(Math.min(1000, from + ((now - began) / total) * 1000));
      show();
      if (Number(seek.value) >= 1000) stop();
      else playing = requestAnimationFrame(tick);
    };
    playing = requestAnimationFrame(tick);
  };

  q("[data-play]").addEventListener("click", () => (playing ? stop() : play()));
  seek.addEventListener("input", () => {
    stop();
    show();
  });
  const modes = [...root.querySelectorAll<HTMLButtonElement>("[data-mode]")];
  modes.forEach((b) =>
    b.addEventListener("click", () => {
      stop();
      run = runs[b.dataset.mode!]!;
      modes.forEach((m) => m.setAttribute("aria-pressed", String(m === b)));
      build();
      seek.value = "0";
      show();
      play();
    }),
  );
  build();
  seek.value = String(run.still * 1000);
  show();
}
document.querySelectorAll<HTMLElement>("[data-race]").forEach(setupRace);

// ---------- Problem tabs ----------
document.querySelectorAll<HTMLElement>("[data-ask]").forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>("[role=tab]")];
  const pick = (tab: HTMLButtonElement, focus = false) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")!)!.hidden = !on;
    }
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => pick(tab));
    tab.addEventListener("keydown", (e) => {
      const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      pick(tabs[(to + tabs.length) % tabs.length]!, true);
    });
  });
});

// ---------- Squares: one per page read, drawn at the same size in both pictures ----------
function drawSquares() {
  document.querySelectorAll<HTMLCanvasElement>("canvas[data-squares]").forEach((canvas) => {
    const n = Number(canvas.dataset.squares);
    const width = canvas.clientWidth;
    if (!width) return;
    const cell = 5;
    const cols = Math.floor(width / cell);
    const height = Math.ceil(n / cols) * cell;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = getComputedStyle(canvas).color;
    for (let i = 0; i < n; i++) ctx.fillRect((i % cols) * cell, Math.floor(i / cols) * cell, cell - 1.5, cell - 1.5);
  });
}
drawSquares();
addEventListener("resize", drawSquares);
new MutationObserver(drawSquares).observe(document.documentElement, { attributeFilter: ["data-theme"] });

// ---------- Copy ----------
document.querySelector<HTMLButtonElement>("[data-copy]")?.addEventListener("click", async (e) => {
  const button = e.currentTarget as HTMLButtonElement;
  const code = document.querySelector<HTMLElement>("[data-prompt]")!;
  try {
    await navigator.clipboard.writeText(code.textContent ?? "");
    button.textContent = "Copied";
  } catch {
    getSelection()?.selectAllChildren(code);
    button.textContent = "Selected. Press copy";
  }
  setTimeout(() => (button.textContent = "Copy the prompt"), 2500);
});
