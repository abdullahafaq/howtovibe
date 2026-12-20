---
title: CI with GitHub Actions
description: Run lint, tests, a build and vibepatrol automatically on every push using one GitHub Actions workflow.
sidebar:
  order: 7
---

**CI** (continuous integration) means a robot runs your checks every time you push code. **GitHub Actions** is GitHub's built-in robot. You describe the steps in a file, and GitHub runs them on its own computers.

## Why it matters

You forget to run the checks. An AI agent forgets too. CI does not. It catches the broken build or the leaked key before it reaches your live site, and it works with the guard rails from [Tests and checks](/howtovibe/structure/tests-and-checks/).

## The workflow

Create `.github/workflows/ci.yml`:

```yaml
name: ci
on:
  push:
    branches: [main]
  pull_request:

permissions:
  contents: read

jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint --if-present
      - run: npm run typecheck --if-present
      - run: npm test --if-present
      - run: npm run build

  vibepatrol:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      security-events: write # upload results to code scanning
      actions: read          # needed by the SARIF upload on private repos
    steps:
      - uses: actions/checkout@v4
      - uses: abdullahafaq/vibepatrol@v0
        with:
          fail-on: high
```

What each part does:

| Part | Meaning |
|---|---|
| `on` | Run on every pull request and every push to `main` |
| `jobs` | Separate robots. Here, one for checks and one for the security scan |
| `npm ci` | Install exactly what `package-lock.json` says |
| `--if-present` | Skip the step if your project has no such script |
| `abdullahafaq/vibepatrol@v0` | The vibepatrol action. Fails the job on high or worse by default |

The vibepatrol action has inputs `path` (folder to scan, default `.`), `fail-on` (`critical`, `high`, `medium`, `low` or `none`) and `sarif` (`true` or `false`). Findings appear in your repo's Security tab. Uploading works on public repos and on private repos with GitHub Code Security turned on, and is skipped with a warning elsewhere. Set `sarif: false` to skip it. More in [Scan with vibepatrol](/howtovibe/security/scan-with-vibepatrol/), or run `npx vibepatrol init` to generate the security workflow.

:::caution[Never put secrets in the workflow file]
If a step needs a secret, add it under repo **Settings, Secrets and variables, Actions** and read it as `${{ secrets.NAME }}`. The file itself is committed and public in a public repo. Your build also should not need real production keys. See [Env vars in production](/howtovibe/ship/env-vars-in-production/).
:::

## Make it a gate

CI only protects you if a red check stops the merge:

1. On GitHub, open **Settings, Branches** (or Rules) and add a rule for `main`.
2. Require a pull request and require the `checks` and `vibepatrol` jobs to pass.

Now the flow in [Git workflow](/howtovibe/structure/git-workflow/) has teeth.

## When it fails

1. Open the failed run in the repo's **Actions** tab and read the red step.
2. Reproduce it locally with the same command, such as `npm run build`.
3. Give your agent the exact error text and ask for a minimal fix.
4. Push, and watch it go green.

Official docs: [GitHub Actions](https://docs.github.com/en/actions).

## Done when

- A pull request shows green checks for the build and vibepatrol.
- A deliberately broken change turns the check red.
- `main` requires those checks to merge.

New words are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Monitoring](/howtovibe/after-launch/monitoring/)
