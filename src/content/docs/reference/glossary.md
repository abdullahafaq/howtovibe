---
title: Glossary
description: Every beginner term used on howtovibe, A to Z, in one or two plain sentences each.
sidebar:
  order: 1
---

Every term below comes up somewhere in the course. If a word in a page doesn't make sense, look it up here first. Where a term has its own page, the last column in the table points you to it.

| Term | What it means |
|---|---|
| Agent | An AI tool that can read your files, run commands and make changes, not just answer questions. Claude Code and Codex are agents. See [pick your tools](/howtovibe/agents/pick-your-tools/). |
| AGENTS.md | A plain text file in your project that tells AI agents how the project works, what to run and what not to touch. See [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/). |
| Anon key | The public key Supabase gives your browser code. It is meant to be public, so the real protection comes from Row Level Security. See [Supabase](/howtovibe/ship/supabase/). |
| API | An agreed way for two programs to talk to each other, usually over the internet. Your app calls an API to save data or ask an AI model for an answer. |
| API key | A long secret string that proves to a service that a request is yours. Anyone with your key can spend your money or read your data, so keep it secret. See [secrets](/howtovibe/security/secrets/). |
| Auth (authentication) | Checking who a person is, usually with an email and password, a magic link or a login with Google. See [auth](/howtovibe/security/auth/). |
| Authorisation | Checking what a signed-in person is allowed to do, such as reading only their own notes. Auth says who you are, authorisation says what you may touch. |
| Branch | A separate line of work in git. You make changes on a branch, then merge them into the main line when they are ready. See [git workflow](/howtovibe/structure/git-workflow/). |
| Build | Turning your source code into the final files that run in a browser or on a server. You run it with `npm run build`, and a failed build usually means a broken change. |
| CI (continuous integration) | A robot that runs your checks, such as tests, lint and vibepatrol, every time you push code. GitHub Actions is the most common CI for small projects. See [CI](/howtovibe/ship/ci/). |
| CLI (command line interface) | A program you run by typing commands in the terminal, such as `git`, `npm` or `vercel`. |
| Commit | A saved snapshot of your changes, with a short message saying what changed. Small commits make it easy to undo a mistake. See [terminal and git basics](/howtovibe/start/terminal-and-git-basics/). |
| Context window | The amount of text an AI model can hold in mind at once. When a chat gets very long, the model starts to forget early details. See [how agents read](/howtovibe/prompting/how-agents-read/). |
| CORS (Cross-Origin Resource Sharing) | A browser rule that stops a web page on one site from calling another site's API unless that API allows it. Setting it to "allow everyone" is a common security mistake. |
| Database | A place where your app stores data in an organised way, such as users, posts or orders. Supabase gives you a Postgres database. See [Supabase](/howtovibe/ship/supabase/). |
| Deploy | Putting a built version of your app on a server so other people can use it. See [where to host](/howtovibe/ship/where-to-host/). |
| DNS (Domain Name System) | The internet's phone book. It turns a name like `example.com` into the address of the server that should answer. See [domains](/howtovibe/ship/domains/). |
| Domain | The name people type to reach your app, such as `myapp.com`. You rent it from a registrar and point it at your host with DNS. |
| Env var (environment variable) | A named setting stored outside your code, such as `DATABASE_URL`. You use them so that secrets and settings can change without editing code. See [secrets](/howtovibe/security/secrets/). |
| Framework | A ready-made structure for building apps, such as Next.js, Astro or React. It decides how your files are laid out and how pages are made. |
| Git | A tool that records the history of your files. It lets you save snapshots, go back in time and try ideas on a branch. See [terminal and git basics](/howtovibe/start/terminal-and-git-basics/). |
| GitHub | A website that stores git repositories online and adds pull requests, issues and automated checks. It is where you share your code and where hosts usually pull it from. |
| Lint | An automatic check that finds messy or risky code patterns, such as unused variables, before you run the app. |
| LLM (large language model) | The kind of AI model that writes and reads text, such as Claude, GPT or Gemini. Coding agents are built on top of one. |
| MCP (Model Context Protocol) | A standard way for an AI tool to connect to outside tools and data, such as a database or a design tool. Only connect MCP servers you trust. See [skills, MCP and plugins](/howtovibe/agents/skills-mcp-plugins/). |
| Merge | Joining the changes from one branch into another, usually main. A merge is the moment a change becomes part of the real project. |
| Migration | A saved file of database changes, such as "add a table" or "add a column". Migrations let you change your database the same way every time, on your machine and in production. See [Supabase](/howtovibe/ship/supabase/). |
| Model | The AI brain that answers your prompts, such as Claude Sonnet or GPT. Bigger models are usually better at hard work and cost more. See [models](/howtovibe/agents/models/). |
| npm | The package manager that comes with Node.js. You use it to install libraries and run your project's scripts, such as `npm run dev`. |
| Package | A piece of reusable code that someone else wrote and published, such as a date library. You install it with npm or another package manager. |
| PR (pull request) | A request on GitHub to merge one branch into another. It shows the diff so someone can review it before it goes in. |
| Production | The live version of your app that real users see. Anything you break in production affects them, so test first. See [ship](/howtovibe/ship/where-to-host/). |
| Prompt | The message you type to an AI tool. A clear prompt has a goal, the context, the rules and a "done when" line. See [the prompt shape](/howtovibe/prompting/the-prompt-shape/). |
| Repo (repository) | A project folder that git tracks, along with its full history. Most projects live in one repo on GitHub. |
| RLS (Row Level Security) | A Postgres feature that decides which rows each user can read or change. Without it, anyone with your public key can read the whole table. See [Supabase RLS](/howtovibe/security/supabase-rls/). |
| Secret | Any value that gives access to something, such as an API key, a database password or a signing key. Secrets never go in code or in git. See [secrets](/howtovibe/security/secrets/). |
| Server | A computer that runs your code and answers requests. Your hosting provider runs servers for you, so you don't have to buy hardware. |
| Service role key | A powerful Supabase key that skips all Row Level Security. It must only ever run on a server, never in browser code. |
| SQL | The language most databases use to read and change data, such as `select * from notes`. Supabase lets you write it in the dashboard or in migration files. |
| Token | A small piece of text that an AI model reads and writes. Models are usually billed by the number of tokens they read and write. A token also means a login or access string, so check which one a page means. |
| Worktree | A second folder that shares the same git repo, so you can work on two branches at once without switching. Agents use them to run tasks in parallel. See [orchestration](/howtovibe/agents/orchestration/). |
