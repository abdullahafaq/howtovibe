---
title: Keep it updated
description: Dependencies go stale and grow security holes. Set up Dependabot, update safely in small steps, and keep a changelog.
sidebar:
  order: 4
---

Your app is built on top of hundreds of packages written by other people. These are your **dependencies**: someone else's code your project uses, listed in `package.json`. They get bug fixes and security patches all the time. If you never update, your app slowly fills up with known holes that anyone can look up.

## Why it matters

A real pattern: you ship in March and stop touching the app. In August, a security advisory is published for the version of a library you use. Bots scan the internet for apps with that version. Yours is one of them.

The opposite failure is just as common: you leave everything for a year, then run one big "update everything" command, and forty things break at once. You can't tell which update caused which error.

The fix for both: **small, regular, automatic updates**, each one checked by CI before you merge.

## 1. Turn on Dependabot

[Dependabot](https://docs.github.com/en/code-security/dependabot) is a free GitHub feature that does two jobs:

| Feature | What it does |
|---|---|
| **Dependabot alerts** and **security updates** | Warns you when a dependency has a known vulnerability, and opens a pull request (PR) that fixes it. |
| **Version updates** | Opens PRs on a schedule to bump outdated dependencies, even when there's no known hole. |

Turn on alerts and security updates:

1. On GitHub, open your repo, then **Settings**.
2. Find the **Code security** section (on some accounts it's called **Advanced Security**).
3. Enable **Dependabot alerts** and **Dependabot security updates**.

Turn on version updates by adding this file to your repo at `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5
    groups:
      minor-and-patch:
        update-types:
          - "minor"
          - "patch"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

What this does: once a week, Dependabot checks your npm packages and your GitHub Actions. Small updates (minor and patch) come in one grouped PR so you don't drown in them. Big updates (major versions, which may break things) come as separate PRs.

If you ran groundwork's [scaffold phase](/howtovibe/toolkit/groundwork/), you already have a `dependabot.yml`. Full options are in the [Dependabot options reference](https://docs.github.com/en/code-security/dependabot/working-with-dependabot/dependabot-options-reference).

## 2. How to handle a Dependabot PR

Version numbers usually look like `MAJOR.MINOR.PATCH`, for example `15.2.4`. This is called semantic versioning (semver).

| Update type | Example | Risk | What to do |
|---|---|---|---|
| Patch | 15.2.3 to 15.2.4 | Low: bug fixes | If CI is green, merge. |
| Minor | 15.2.4 to 15.3.0 | Low to medium: new features | If CI is green, click through the preview deploy, then merge. |
| Major | 15.3.0 to 16.0.0 | High: things may break | Read the release notes or migration guide first. Do it on its own branch, one at a time. |

The steps for every PR:

1. Wait for CI to finish (lint, typecheck, tests, build, vibepatrol). See [CI](/howtovibe/ship/ci/). This is why CI matters: it's what lets you merge updates without fear.
2. If there's a preview deploy, open it and click through the main flows.
3. Merge. Then check your [error tracking](/howtovibe/after-launch/monitoring/) the next day.
4. If something breaks, revert the PR on GitHub. That's the whole point of small updates: one PR, one revert.

:::tip[Using an agent for major updates]
Major updates are a good job for your coding agent. Try: "Upgrade `next` from 15 to 16 on a new branch. Read the official upgrade guide first, list the breaking changes that affect this repo, then make the changes in small commits. Run lint, typecheck, tests and build after each step." See [the prompt shape](/howtovibe/prompting/the-prompt-shape/).
:::

## 3. Check for vulnerabilities yourself

Any time, from your project folder:

```bash
npm audit
```

It lists known vulnerabilities in your installed packages. Some are serious, many are in development-only tools that never reach users. Read the severity and the path before panicking.

```bash
npm audit fix
```

This applies safe (non-breaking) fixes. Avoid `npm audit fix --force` unless you understand it: it can install major versions and break your app.

To see what's out of date without changing anything:

```bash
npm outdated
```

:::note
vibepatrol does not check dependencies for known vulnerabilities. It looks for mistakes in your own code. Use Dependabot and `npm audit` alongside it. See [Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/).
:::

## 4. Commit your lockfile

The **lockfile** (`package-lock.json`, `pnpm-lock.yaml` or `bun.lock`) records the exact version of every package. Always commit it. Without it, your laptop, CI and production can each install slightly different code, and "it works on my machine" becomes a daily problem.

## 5. Keep a changelog

A **changelog** is a file, usually `CHANGELOG.md`, listing what changed in each release in plain words. It helps you remember what you shipped, helps users see what's new, and makes bugs easier to trace ("it broke after 0.4.0, what changed?").

A simple format, based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/):

```md
# Changelog

## [0.4.0] - 2026-12-20
### Added
- Students can leave a study group.
### Fixed
- Session times now show in the user's time zone.
### Security
- Updated next to 15.3.2 (security fix).

## [0.3.0] - 2026-12-06
### Added
- Search groups by module code.
```

You can ask your agent to draft each entry from the merged PRs, then edit it so it's true and readable.

## A monthly ten-minute routine

1. Merge or close any open Dependabot PRs.
2. Run `npm audit` and read the result.
3. Check your [costs](/howtovibe/after-launch/costs/) pages and your [monitoring](/howtovibe/after-launch/monitoring/) dashboards.
4. Run `npx vibepatrol` once more.
5. Add a line to the changelog if anything shipped.

## Check yourself

- [ ] Dependabot alerts and security updates are on.
- [ ] `.github/dependabot.yml` exists and Dependabot has opened at least one PR.
- [ ] You know the difference between patch, minor and major updates.
- [ ] Your lockfile is committed.
- [ ] You have a `CHANGELOG.md` and a monthly reminder.

## Next

[Launch checklist](/howtovibe/after-launch/launch-checklist/)
