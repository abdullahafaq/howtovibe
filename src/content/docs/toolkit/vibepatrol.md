---
title: vibepatrol
description: A zero-dependency safety scanner for AI-built apps. One command finds leaked keys, open databases and other costly mistakes, and explains each fix in plain English.
sidebar:
  order: 4
---

vibepatrol is a safety check for apps you built with AI. It reads your project, finds the mistakes that leak keys, data and money, and tells you in plain English what is wrong, why it matters and how to fix it.

- **Source:** [github.com/abdullahafaq/vibepatrol](https://github.com/abdullahafaq/vibepatrol) (MIT licence).
- **npm package:** `vibepatrol`. **GitHub Action:** `abdullahafaq/vibepatrol@v0`.
- **Needs:** [Node.js](https://nodejs.org) 20 or newer. No install, no config, no account.

## Why it exists

You asked an AI for an app, and now you have one. It works. But is your OpenAI key sitting in the browser code? Can anyone with the URL read your Supabase table? Did `.env` just go to GitHub? These mistakes are common in AI-built apps and expensive when they go wrong. vibepatrol checks a short list of them in one command.

## Run it

From the root of your project:

```bash
npx vibepatrol
```

Scan a different folder:

```bash
npx vibepatrol ./path/to/app
```

Read the full story on one finding:

```bash
npx vibepatrol explain VP005
```

It runs fully offline. It makes no network requests, collects no telemetry and never prints a whole secret: you see the known prefix and the last four characters, like `sk-ant-••••••••3f2a`. It has zero runtime dependencies.

## Read the result

Each finding shows a severity, a rule ID, the file and line, and three plain lines.

```text
  ✖ CRITICAL  VP002  Secret exposed through a public env variable
    src/lib/summarise.ts:4   VITE_OPENAI_API_KEY is used here and is shipped to the browser
    Why  Prefixes like NEXT_PUBLIC_, VITE_, EXPO_PUBLIC_ and REACT_APP_ mean "copy this value
         into the JavaScript bundle".
    Fix  Drop the public prefix, use the variable only in server code, and rotate the key.
```

| Severity | What it means |
| --- | --- |
| critical | Someone can take your money or your data today. Fix before you deploy anything. |
| high | A real hole one small step from being abused. Fix this week. |
| medium | Risky. Often fine in development, but should not reach production as it is. |
| low | Hygiene. Not a hole on its own, but it makes the bad ones more likely. |

Fix the critical ones first. If a real key was ever committed or shipped, **rotate it** (make a new one and kill the old one) before anything else. Deleting the file does not help. See [I leaked a key](/howtovibe/security/i-leaked-a-key/).

## The 14 rules

Rule IDs `VP001` to `VP014` are stable, so you can use them in scripts and CI config. List them any time with `npx vibepatrol rules`.

| ID | Severity | What it looks for |
| --- | --- | --- |
| VP001 | critical | Secret key hardcoded in code (Anthropic, OpenAI, Stripe, AWS, GitHub, Slack, private keys, Supabase service role) |
| VP002 | critical | Secret exposed through a public env variable (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_` and friends) |
| VP003 | critical | `.env` file committed, or not covered by `.gitignore` |
| VP004 | high | AI SDK called straight from the browser (`dangerouslyAllowBrowser: true`) |
| VP005 | high | Supabase table without Row Level Security |
| VP006 | critical | Supabase service role key used in browser code |
| VP007 | critical | Firebase rules let anyone read or write |
| VP008 | medium | CORS open to every website |
| VP009 | high | SQL built by gluing strings together (SQL injection) |
| VP010 | medium | Code that runs or renders untrusted input (`eval`, `dangerouslySetInnerHTML`, `innerHTML`, `v-html`) |
| VP011 | low | Missing or thin `.gitignore` |
| VP012 | high | Weak or hardcoded auth secret (JWT, sessions, NextAuth) |
| VP013 | medium | Debug mode left on (Django, Flask, Express) |
| VP014 | critical | Private key or credentials file in the project (`.pem`, `id_rsa`, service account JSON) |

Some rules change severity based on what they find. VP008 rises to high when cookies are allowed too, and VP003 and VP014 drop to high when the file is not committed yet. The security chapter explains the ideas behind these rules: [the big ten](/howtovibe/security/the-big-ten/), [secrets](/howtovibe/security/secrets/) and [Supabase RLS](/howtovibe/security/supabase-rls/).

## Commands and options

```text
vibepatrol [path]               scan path (default .)
vibepatrol scan [path]          same
vibepatrol explain <RULE_ID>    print a rule's title, severity, why, fix, docs link
vibepatrol rules                list all rules
vibepatrol init [path]          add a GitHub Actions workflow and print how to add a pre-commit hook
```

| Option | What it does |
| --- | --- |
| `-f, --format <text\|json\|sarif\|markdown>` | Output format. Default `text`. |
| `-o, --output <file>` | Write the report to a file instead of the terminal. |
| `--fail-on <critical\|high\|medium\|low\|none>` | Exit with code 1 if anything is at or above this level. Default `high`. |
| `--ignore <VP001,VP008>` | Skip these rules. |
| `--no-color` | Plain output. |
| `-q, --quiet` | Only findings and the summary line. |

Exit code `0` means nothing at or above `--fail-on`. `1` means there were findings. `2` means a usage or runtime error. To skip files or folders on every run, list them in a `.vibepatrolignore` file in your project root (gitignore-style patterns).

:::caution
Silencing a real secret does not make it safe. If a key was ever committed, rotate it.
:::

## Run it in CI

The quickest way is:

```bash
npx vibepatrol init
```

It writes `.github/workflows/vibepatrol.yml` and never overwrites an existing file. Or write it yourself:

```yaml
name: vibepatrol
on: [push, pull_request]

permissions:
  contents: read
  security-events: write
  actions: read

jobs:
  scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: abdullahafaq/vibepatrol@v0
        with:
          fail-on: high
```

The action fails the job on anything high or worse and uploads a SARIF report, so findings show in your repo's **Security** tab and inline on pull requests. That upload works on public repos, and on private repos that have GitHub Code Security turned on. Elsewhere it is skipped with a warning and the check still runs. Set `sarif: false` to turn it off. For a local pre-commit hook, `npx vibepatrol init` prints how. The full set of inputs and options is in vibepatrol's [CI guide](https://github.com/abdullahafaq/vibepatrol/blob/main/docs/CI.md), and the course's [CI chapter](/howtovibe/ship/ci/) shows it alongside your other checks.

## Honest limits

:::caution[A clean scan is not a security audit]
vibepatrol catches a specific list of common, costly mistakes. It does not prove your app is secure.
:::

- It reads your code. It does not run your app, so it cannot see logic bugs like a missing "is this user allowed to do that?" check.
- It does not check your dependencies for known vulnerabilities. Use `npm audit` or Dependabot for that.
- It does not see your live config. If you turned RLS off in the Supabase dashboard, or set a secret in your host's dashboard, it cannot know.
- It looks at your files as they are now, not your git history. A key you deleted last week may still be in an old commit.
- It guesses what is "client-side" (shipped to the browser) from file paths. That is right for common layouts and can be wrong for unusual ones.
- Pattern matching has false positives and false negatives. If it flags something that is fine, report it on the [vibepatrol issues page](https://github.com/abdullahafaq/vibepatrol/issues).

If you handle payments, health data or anything sensitive, get a real review from someone who does this for a living.

## Where it fits

- **Check:** run it before every deploy. See [scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/) for a walkthrough of fixing findings.
- **Structure:** put `npx vibepatrol` in your [`AGENTS.md`](/howtovibe/structure/agents-md/) commands and your [checks](/howtovibe/structure/tests-and-checks/).
- **Plan:** [groundwork](/howtovibe/toolkit/groundwork/) adds it to the CI file it writes, as `npx --yes vibepatrol@latest --fail-on high`.
