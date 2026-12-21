# Contributing to howtovibe

Thanks for wanting to help. Most useful contributions are small: a clearer sentence, a fixed command, a step that changed since the page was written, or a missing term in the glossary. You don't need to be an expert. If something confused you, that's worth an issue on its own.

## House style

- **Plain words.** Write for a smart first-year student. Explain every term the first time, then link the [glossary](https://howtovibe.iabd.dev/reference/glossary/).
- **British spelling** (colour, organise, behaviour, licence) and **no em dashes**. Use a colon, comma, full stop or brackets.
- **No hype.** No "seamless", "supercharge", "game-changer" and friends.
- **Every page answers three things:** what it is, why it matters (what goes wrong without it) and how to do it, with commands that work when pasted.
- **Facts that change** (prices, free tiers, model names, CLI flags) need a link to the official page and "at the time of writing".
- **Never put a real-looking secret** in a page. Use masked examples like `sk-ant-••••••••3f2a`.

## Set up

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
git clone https://github.com/abdullahafaq/howtovibe.git
cd howtovibe
npm install
npm run dev
```

Open the address it prints (usually `http://localhost:4321/`). Pages reload as you save.

## Where things live

| Path | What it is |
|---|---|
| `src/content/docs/<section>/*.md(x)` | The pages. The folder is the sidebar section. |
| `src/pages/index.astro` | The home page. |
| `astro.config.mjs` | Site settings and the sidebar order of sections. |
| `scripts/check.mjs` | The content checker. |

Each page needs `title`, `description` and `sidebar.order` in its frontmatter. Internal links start at the site root, like `/security/secrets/`.

### Advanced lessons

Lessons in `src/content/docs/advanced/` have limits, and `npm run check` enforces them: a `<Short>` block with three rules at the top, at least one thing to play with (`Replay`, `Quiz`, `Spot`, `Sort` or `Dial`), no paragraph over 50 words and no more than 900 words of prose. The blocks are in `src/components/`, their props are described at the top of each file, and the slider maths is in `src/lib/dials.ts`. Use `<Story>` only for something that really happened, with a link to a source you have read.

## Before you open a pull request

```bash
npm run check
npm run build
```

`check` fails on broken internal links, em dashes, missing frontmatter and anything that looks like a real secret. CI runs both, plus a [vibepatrol](https://github.com/abdullahafaq/vibepatrol) scan.

Keep pull requests to one topic, and say in the description what you changed and why.
