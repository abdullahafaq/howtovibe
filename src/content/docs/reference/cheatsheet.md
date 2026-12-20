---
title: Command cheatsheet
description: The commands used across howtovibe, grouped by tool, with what each one does.
sidebar:
  order: 2
---

Keep this page open in a tab while you work. Every command here appears in the course, and each table says what it does. Type commands in your terminal from the folder you mean. On macOS, open Terminal. On Windows, open the WSL terminal (see [setup your machine](/howtovibe/start/setup-your-machine/)).

Replace anything in angle brackets, such as `<name>`, with your own value. Don't type the brackets.

## Terminal

| Command | What it does |
|---|---|
| `pwd` | Shows the folder you are in. |
| `ls` | Lists the files and folders in the current folder. On Windows PowerShell, use `ls` too. |
| `cd <folder>` | Moves into a folder. `cd ..` moves up one level. |
| `mkdir <folder>` | Creates a new folder. |

More in [terminal and git basics](/howtovibe/start/terminal-and-git-basics/).

## Git

| Command | What it does |
|---|---|
| `git clone <url>` | Downloads a repo from GitHub to your machine. |
| `git status` | Shows which files changed and which are staged. Run it often. |
| `git add <file>` | Stages a file, so it goes into the next commit. Use `git add .` to stage everything in the folder. |
| `git commit -m "<message>"` | Saves the staged changes as a commit with a short message. |
| `git push` | Uploads your commits to GitHub. |
| `git pull` | Downloads and merges the latest commits from GitHub. |
| `git switch -c <branch>` | Creates a new branch and moves onto it. |
| `git log` | Shows the commit history. Press `q` to leave. |

Git terms are explained in the [glossary](/howtovibe/reference/glossary/).

## npm

| Command | What it does |
|---|---|
| `npm install` | Installs everything listed in `package.json`. Run it after you clone a project. |
| `npm run dev` | Starts the app on your machine, usually at `http://localhost:3000`. |
| `npm run build` | Builds the production version. A failed build means something needs fixing before you deploy. |
| `npx <package>` | Runs a package's command without installing it first, such as `npx wrangler` or `npx vercel`. |

## Supabase CLI

Run these inside your project folder. The first time you use the CLI, you need a Supabase account and a project.

| Command | What it does |
|---|---|
| `supabase init` | Creates the `supabase` folder in your project. |
| `supabase login` | Opens a browser so the CLI can sign in to your Supabase account. |
| `supabase link --project-ref <project-ref>` | Connects this folder to one of your Supabase projects. The project ref is in the project's settings. |
| `supabase migration new <name>` | Creates an empty migration file for a database change, such as `supabase migration new add_notes_table`. |
| `supabase db push` | Applies your migration files to the linked project's database. |

See [Supabase](/howtovibe/ship/supabase/) for project setup and what to put inside a migration, and [Supabase RLS](/howtovibe/security/supabase-rls/) for the table security rules.

## Cloudflare (Wrangler)

Wrangler is Cloudflare's command line tool. Use `npx` so you always run the current version.

| Command | What it does |
|---|---|
| `npx wrangler login` | Opens a browser to link the CLI to your Cloudflare account. |
| `npx wrangler deploy` | Uploads your Worker or app to Cloudflare. |
| `npx wrangler secret put <NAME>` | Asks you for a value and stores it as a secret for your Worker. The value is not kept in your code. |

See [Cloudflare](/howtovibe/ship/cloudflare/) for Pages and Workers.

## Vercel

| Command | What it does |
|---|---|
| `npx vercel` | Links the folder to a Vercel project and makes a preview deployment. |
| `npx vercel --prod` | Deploys to production, the live site. |
| `npx vercel env pull` | Downloads your project's environment variables into a local file, so your machine can use them. Keep that file out of git. |

See [Vercel](/howtovibe/ship/vercel/) for importing a project from GitHub.

## vibepatrol

vibepatrol scans an AI-built project for leaked keys, open databases and similar mistakes. It runs on your machine and needs no account. The commands and flags below come from the vibepatrol README.

| Command | What it does |
|---|---|
| `npx vibepatrol` | Scans the current folder. |
| `npx vibepatrol ./path/to/app` | Scans another folder. |
| `npx vibepatrol scan [path]` | Same as the commands above, written out. |
| `npx vibepatrol explain <RULE_ID>` | Explains one rule, such as `npx vibepatrol explain VP005`. |
| `npx vibepatrol rules` | Lists all rules with their IDs and severity. |
| `npx vibepatrol init [path]` | Adds a GitHub Actions workflow at `.github/workflows/vibepatrol.yml`. It never overwrites existing files. |

Useful flags:

| Flag | What it does |
|---|---|
| `-f, --format <text\|json\|sarif\|markdown>` | Chooses the output format. The default is `text`. |
| `-o, --output <file>` | Writes the report to a file instead of the terminal. |
| `--fail-on <critical\|high\|medium\|low\|none>` | Exits with code 1 if anything is at or above this severity. The default is `high`. |
| `--ignore <VP001,VP008>` | Skips the listed rules. |
| `--no-color` | Prints plain text with no colour. |
| `-q, --quiet` | Prints only the findings and the summary line. |

Exit codes: `0` means nothing at or above `--fail-on`, `1` means findings at or above it, and `2` means a usage or runtime error.

Read [scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/) for how to act on the results.
