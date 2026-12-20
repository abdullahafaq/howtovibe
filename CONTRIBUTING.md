# Contributing to howtovibe

Thanks for wanting to help. Most useful contributions are small: a clearer sentence, a fixed command, a step that changed since the page was written, or a missing term in the glossary. You don't need to be an expert. If something confused you, that's worth an issue on its own.

## House style

- **Plain words.** Write for a smart first-year student. Explain every term the first time, then link the [glossary](https://abdullahafaq.github.io/howtovibe/reference/glossary/).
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

Open the address it prints (usually `http://localhost:4321/howtovibe/`). Pages reload as you save.

## Where things live

| Path | What it is |
|---|---|
| `src/content/docs/<section>/*.md(x)` | The pages. The folder is the sidebar section. |
| `src/content/docs/index.mdx` | The home page. |
| `astro.config.mjs` | Site settings and the sidebar order of sections. |
| `scripts/check.mjs` | The content checker. |

Each page needs `title`, `description` and `sidebar.order` in its frontmatter. Internal links are absolute and include the base: `/howtovibe/security/secrets/`.

## Before you open a pull request

```bash
npm run check
npm run build
```

`check` fails on broken internal links, em dashes, missing frontmatter and anything that looks like a real secret. CI runs both, plus a [vibepatrol](https://github.com/abdullahafaq/vibepatrol) scan.

Keep pull requests to one topic, and say in the description what you changed and why.
