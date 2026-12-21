# Changelog

All notable changes to howtovibe are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## 0.7.1 (2026-12-21)

- Live migrations: the sync trigger now keeps `total_cents` right when old code changes a total after the backfill.
- Model the states: the invoice check refuses sent or paid rows that are also void, and unknown statuses.
- Verification loops: the stop gate blocks five times instead of once, then lets go with a visible warning.
- Decision records: the timestamp guard catches `add column` and capitals. Parallel agents: rerunning the setup script keeps the port.
- Corrected numbers and wording in rollouts, timeouts, cost, transactions, flaky tests and review at scale.

## 0.7.0 (2026-12-21)

- A second course, howtovibe advanced, at /advanced/: its own home page, sidebar and look, with standalone lessons on design, agent harnesses, data under pressure, failure, testing, AI engineering, security and running systems.
- Advanced lessons are built to be played with: step-by-step replays with a broken and a fixed version, click-the-buggy-line games, sorting games, guess-first questions, sliders and sourced true stories. Each one opens with a three-line short version.
- `npm run check` fails when an advanced lesson has long paragraphs, too many words, no short version or nothing to play with.
- The "On this page" panel no longer runs off the right edge of the screen.
- The advanced course has its own index for agents at /advanced/llms.txt.
- The tutorial's booking limit locks the student's row before counting, so parallel requests can't get past it.
- The tutorial's sign-in step uses `config.jsonc`, which the current Supabase CLI creates, and still explains `config.toml` for older projects.
- Six new glossary terms.

## 0.6.4 (2026-12-21)

- Tutorial step 6 installs `server-only`, which its prompt imports, so the build no longer fails.
- The allowed sign-in domain is the `ALLOWED_EMAIL_DOMAIN` environment variable, so you can test the live site in step 8 with your own email and switch back before real students arrive.
- The monitoring health check prompt no longer pushes a locked-down Supabase app towards a secret key or looser table rules.
- The backup restore step explains installing `psql` and uses the Session pooler string, since the direct address needs IPv6.
- Diffs are reviewed after staging (`git diff --staged`), so new files the agent made are not missed, and `git revert` uses `--no-edit`.
- The review lesson's `leaveGroup` example now points out its unchecked Supabase error.
- Windows readers are told to run the Linux install line inside Ubuntu (WSL).
- The RLS lesson describes what VP017 actually flags.
- Smaller fixes: edit the existing `[auth]` section in `config.toml`, a link-based fallback when `gh` is missing, a link from setup to the agent install commands, and the AI route example rejects a missing prompt.

## 0.6.3 (2026-12-21)

- Breadcrumb structured data points the chapter at its first lesson instead of repeating the lesson URL.
- The theme switch keeps working where browser storage is blocked.
- The README lists all eight stages, including Extend your agent, and CONTRIBUTING matches the root-domain setup.
- vibepatrol pins move to 0.2.4.

## 0.6.2 (2026-12-21)

- The home page header no longer overflows on phones. A small menu holds the links that were hidden on narrow screens, and nothing scrolls sideways from 320 pixels up.
- The Figtree font is a file (`/fonts/figtree.woff2`, preloaded) instead of being copied into every page.
- Glossary links no longer fire on "threat model" or "data model", or inside file names such as `AGENTS.md`.
- Checklists keep working where browser storage is blocked or holds bad data.
- Arrow-key lesson navigation leaves code blocks, form fields and scrollable areas alone.
- The home page and Welcome now count eight stages, including Extend your agent. The path table lists Build before Check, and the FAQ has one answer for which agent to start with.
- The tutorial and setup pages cover Docker Desktop for local Supabase (with a hosted alternative) and the Homebrew step on Apple Silicon Macs. The scaffold step no longer says there is only one `AGENTS.md`.
- The spec lessons use the file name specstarter now saves, `SPEC.md`.
- vibepatrol pins move to 0.2.3. The course's workflows use `actions/checkout` and `actions/setup-node` v7.
- The README describes groundwork as Agent Skills and names Grok Build.
- Supabase commands for the live database use `--remote` (`db push --remote`, `db dump --remote`, `test db --remote`). Supabase CLI 3 targets the local database by default.

## 0.6.1 (2026-12-21)

- Tool cards with links inside them (groundwork, setup, Dependabot, Sentry) no longer break apart. The card is now a box whose name link covers it, so links in the text work too.

## 0.6.0 (2026-12-21)

- The course moves to its own domain, https://howtovibe.iabd.dev. Old github.io links redirect there.
- A social card for every lesson, coloured by chapter, and a home card with an agent session and the three tools.
- A full icon set (SVG, ICO, Apple touch icon, maskable app icons) and a web app manifest.
- SEO: canonical URLs, Open Graph and Twitter tags, a sitemap, robots.txt, and structured data (Course, LearningResource, BreadcrumbList).
- `npm run brand` rebuilds the icons and the GitHub social preview from the mark.

## 0.5.4 (2026-12-21)

- The tutorial's spec rename uses the lowercase file name specstarter saves (`studybuddy*.md`), so it works on Linux.
- The spec lesson matches specstarter 0.2.1 (the T1 wording, and separate steps for Lovable and Bolt).
- vibepatrol pins move to 0.2.2, in the lessons and in the course's own CI.
- Clearer wording for the Cursor team's planning guide.

## 0.5.3 (2026-12-21)

- The vibepatrol lessons match vibepatrol 0.2.0: rules VP001 to VP018, honest results for skipped files, JSON and SARIF fingerprints, pinned versions, use from AI agents, and where it fits next to other tools.
- The course's own CI scans with vibepatrol 0.2.0 and fails on skipped files.
- Review fixes: the Grok Build rename note and link text, groundwork wording, and a duplicate tutorial row.

## 0.5.2 (2026-12-21)

- The groundwork lessons match groundwork 0.2.0: install tabs for each agent, Quick, Standard and Full depths, Guided and Express modes, the specstarter import, prompt-shaped roadmap tasks and the new start prompt.
- groundwork is no longer described as Claude Code only.

## 0.5.1 (2026-12-21)

- The specstarter lessons match specstarter 0.2.0: the new steps, add-your-own, the Build plan and the "Do T1" workflow, with real excerpts.
- Removed the last research-note hedges and linked Karpathy's original vibe coding post.
- One name everywhere: Grok Build (formerly Cursor).
- Glossary adds ADR, Grant and Threat model.
- Side-by-side code cards always stack, so no line is cut off.
- llms-full.txt turns note boxes into plain labels and includes the "You'll install" lines.

## 0.5.0 (2026-12-21)

- Fixes from a full review: git undo advice, the seven-stage diagrams, AGENTS.md length, and several tutorial steps (folders, WSL paths, push and merge in round 1, groundwork modes).
- Cursor's rename to Grok Build is now stated with the official announcement, and Grok Build and Antigravity have real install commands.
- Research-note hedges replaced with links to official sources. Karpathy links go to his own blog and talk; pstack links its own repo.
- "Which agent should I start with?" on Pick your tools.
- Glossary terms are linked the first time they appear in a lesson, with the definition on hover. Thirteen new glossary terms.
- Each lesson's Next link appears once (the card under the page), and the footer shows when the course was last updated.
- A "This stage" line on each chapter's first lesson, and a "You'll install" line where a lesson installs something.
- The launch checklist can be printed.
- Side-by-side code cards stack sooner and never break code mid-word. CI examples use checkout and setup-node v7 and Node 26.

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
