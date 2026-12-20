# Changelog

All notable changes to howtovibe are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 0.4.0 (2026-12-21)

- New lesson, "Learn with your agent": hand the course to your AI agent and let it teach you.
- The course is readable by agents: `/llms.txt` (index), `/llms-full.txt` (everything) and every lesson as Markdown at its address plus `.md`.
- Each lesson has a "Markdown" link next to its reading time.

## 0.3.1 (2026-12-20)

- Soft glowing edges on cards and a faint aurora background across the site.
- New footer, and a light/dark switch on the home page and in the docs.
- Spotlight-style search, centred.
- Arrow keys move between lessons (and between home page sections); `/` opens search.
- Step flows now wrap into a grid, so long names no longer overflow.
- The course's own tools get coloured cards and an "early days" note.
- NVIDIA SkillSpector added to "Install safely".
- New favicon file name so browsers pick up the new icon.

## 0.3.0 (2026-12-20)

- New landing page: an animated agent session, a scrolling tool strip, a bento grid of the course stages, and an agent switcher with install commands.
- New chapter, "Extend your agent": rules files, skills, plugins, MCP servers, subagents and hooks, with setup for each major agent and a safety page.
- New lesson: how engineers actually work with agents, drawn from primary sources.
- Every lesson revised: agent-neutral steps, official links next to commands, product logos that link to the real site, and current facts (Cursor's docs now point to Grok Build, Gemini CLI free users moved to Antigravity CLI).
- Glossary, cheatsheet, FAQ and further reading updated.

## 0.2.0 (2026-12-20)

- New design: Figtree type, ink-on-paper colours with one orange accent, a colour and icon for each chapter, light and dark mode.
- New home page with a sample of the app you build, the course path, a prompt comparison, tool logos, real vibepatrol output and the tutorial steps.
- Every lesson now opens with a chapter header (lesson number, reading time) and a "By the end" summary.
- New lesson components: copyable prompt boxes, weak-vs-strong comparisons, tickable checklists that remember your progress, tool grids with real logos, and step flows.
- All 63 lessons restructured and trimmed, so they're quicker to read and easier to follow.

## [0.1.0] - 2026-12-20

### Added

- The first version of the course: Start here, Plan, Structure, Prompting, Agents and models, Security, Ship it and After launch.
- A hands-on tutorial that builds StudyBuddy (Next.js, Supabase, Vercel) from idea to live site.
- Toolkit pages for specstarter, groundwork and vibepatrol, a glossary, a cheatsheet, an FAQ and further reading.
- A content checker (`npm run check`) for broken links, em dashes and secret-shaped strings, run in CI with a vibepatrol scan.
- Deployment to GitHub Pages.
