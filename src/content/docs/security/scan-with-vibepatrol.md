---
title: Scan with vibepatrol
description: Run vibepatrol on your project, read the results, fix findings, and add it to GitHub Actions so it runs on every push.
sidebar:
  order: 6
---

vibepatrol is a free command-line tool that checks an AI-built app for the mistakes that leak keys, data and money. It runs on your computer, needs no account and sends nothing anywhere. This page shows how to run it, read the report and make it automatic.

## Why it matters

AI tools write code that works, so nobody looks twice at it. A key in the browser bundle or a database table with no [RLS](/howtovibe/security/supabase-rls/) works fine until someone finds it. A scan takes a few seconds and catches the common cases before you ship. There is more about the tool itself in the [toolkit page](/howtovibe/toolkit/vibepatrol/).

## Run it

You need Node.js 20 or newer. From the root of your project:

```bash
npx vibepatrol
```

To scan a different folder:

```bash
npx vibepatrol ./path/to/app
```

## Read the report

Each finding has a rule ID, a severity, the file and line, and a plain-English **Why** and **Fix**. Secrets are always masked, so you see something like `sk-ant-••••••••3f2a`, never the whole key.

| Severity | Meaning | What to do |
|---|---|---|
| critical | Someone can take your money or data today | Fix before you deploy anything |
| high | A real hole, one step from being abused | Fix this week |
| medium | Often fine in development, not in production | Fix before launch |
| low | Hygiene | Fix when you can |

To learn more about one finding:

```bash
npx vibepatrol explain VP005
```

To see every rule:

```bash
npx vibepatrol rules
```

The rules are VP001 to VP014. A few you will meet often:

| Rule | What it means | Learn more |
|---|---|---|
| VP001, VP002 | A secret in code, or behind a public prefix like `NEXT_PUBLIC_` | [Secrets](/howtovibe/security/secrets/) |
| VP003, VP011 | `.env` not ignored, or a thin `.gitignore` | [Secrets](/howtovibe/security/secrets/) |
| VP004 | An AI SDK called from the browser | [AI features](/howtovibe/security/ai-features/) |
| VP005, VP006 | Supabase table without RLS, or the service role key in browser code | [Supabase RLS](/howtovibe/security/supabase-rls/) |

## Fix a finding

1. If it is a secret (VP001, VP002, VP003, VP006, VP014), treat it as leaked. Go to [I leaked a key](/howtovibe/security/i-leaked-a-key/) and rotate it first.
2. Read the **Fix** line, or ask your agent: "Fix VP005 in supabase/migrations. Show me the diff before you change anything."
3. Run `npx vibepatrol` again until it is clean.
4. Commit the fix. See [Git workflow](/howtovibe/structure/git-workflow/).

:::caution[A clean scan is not a security audit]
vibepatrol reads your files. It does not run your app, check your dependencies for known problems, see settings you changed in a dashboard, or look at old git history. If you handle payments or sensitive data, get a real review from a person.
:::

## Useful options

| Option | What it does |
|---|---|
| `--fail-on <critical\|high\|medium\|low\|none>` | Exit with code 1 if anything is at or above this severity. Default `high`. |
| `--ignore VP001,VP008` | Skip these rules for this run |
| `-f, --format <text\|json\|sarif\|markdown>` | Output format. Default `text`. |
| `-o, --output <file>` | Write the report to a file |
| `-q, --quiet` | Only findings and the summary line |

To skip files or folders on every run, such as test fixtures, list them in a `.vibepatrolignore` file in the project root. It uses `.gitignore`-style patterns.

Silencing a real secret does not make it safe. If a key was ever committed, rotate it.

## Make it automatic

The quickest way is one command:

```bash
npx vibepatrol init
```

It writes `.github/workflows/vibepatrol.yml` and prints how to add a pre-commit hook. It never overwrites a file that already exists. Commit the new file and you are done.

Or write the workflow yourself. This is the same job you will see again on the [CI page](/howtovibe/ship/ci/):

```yaml
name: vibepatrol
on: [push, pull_request]

permissions:
  contents: read
  security-events: write # upload results to code scanning
  actions: read          # needed by the SARIF upload on private repos

jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: abdullahafaq/vibepatrol@v0
        with:
          fail-on: high
```

The action has three inputs:

| Input | Default | What it does |
|---|---|---|
| `path` | `.` | Folder to scan, relative to the repo root |
| `fail-on` | `high` | Fail the job at this severity or worse |
| `sarif` | `true` | Upload results to GitHub code scanning (set `false` to skip) |

Results show up in your repo's **Security** tab and on pull requests. The upload works on public repos, and on private repos that have GitHub Code Security turned on. Elsewhere it is skipped with a warning and the check still runs.

## Done when

- `npx vibepatrol` reports no critical or high findings.
- The GitHub Action runs on every push and pull request.
- You know where to look when it fails: the job log has the readable report.

Read more: the [vibepatrol rules](https://github.com/abdullahafaq/vibepatrol/blob/main/docs/RULES.md) and [CI guide](https://github.com/abdullahafaq/vibepatrol/blob/main/docs/CI.md). New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[I leaked a key](/howtovibe/security/i-leaked-a-key/)
