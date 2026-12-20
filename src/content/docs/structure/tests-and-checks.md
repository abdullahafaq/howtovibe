---
title: Tests and checks
description: Lint, typecheck and tests are the guard rails that tell you and your AI agent when something is broken, plus how to run them all in one go.
sidebar:
  order: 5
---

AI agents write code that looks right. Looking right and being right are different. **Checks** are small automatic programs that tell you, in seconds, whether the code is broken. They are the guard rails that let you move fast without driving off the road.

## Why it matters

Imagine you ask the agent to change how sessions are sorted. It also quietly breaks the join button. You do not notice, because you only looked at the sorting. Three changes later you find it, and now nobody knows which change caused it. A test for the join button would have failed straight away, and the agent could have fixed it in the same step.

## The three checks

| Check | What it catches | Typical command |
| --- | --- | --- |
| **Lint** | Style problems and likely mistakes (unused variables, unsafe patterns) | `npm run lint` |
| **Typecheck** | Wrong types, like passing text where a number is needed (TypeScript projects) | `npm run typecheck` |
| **Tests** | Behaviour that stopped working | `npm test` |

A **linter** reads your code and flags suspicious bits (ESLint is the common one for JavaScript). A **typechecker** checks that values are used the way they were declared (`tsc --noEmit` for TypeScript). A **test** is a small program that runs part of your app and checks the result. Vitest is a popular test tool for JavaScript and TypeScript.

Some projects add a **formatter** such as Prettier, which fixes spacing and layout automatically so nobody argues about style. Run the build too (`npm run build`): it catches problems the others miss.

## What a test looks like

```ts
import { describe, it, expect } from 'vitest';
import { canJoin } from './sessions';

describe('canJoin', () => {
  it('lets a student join a session with free places', () => {
    expect(canJoin({ places: 5, joined: 2 })).toBe(true);
  });

  it('stops a student joining a full session', () => {
    expect(canJoin({ places: 5, joined: 5 })).toBe(false);
  });
});
```

You do not need to write these by hand. Ask the agent to write the tests, then read them, because a test that checks the wrong thing passes happily.

## Make the agent use them

1. **Write the commands into [`AGENTS.md`](/howtovibe/structure/agents-md/).** Only list commands that work.
2. **Add a rule:** "Run test, lint and typecheck before saying a task is finished. If any fail, fix them or say clearly that they fail."
3. **Add a second rule:** "Do not weaken or skip a check or test to make something pass. Stop and explain instead." Agents sometimes delete a failing test or switch off a lint rule. This line stops that.
4. **Ask for tests with each change.** "Add or update tests for the behaviour you changed" belongs in your task prompts. See [the prompt shape](/howtovibe/prompting/the-prompt-shape/).
5. **Write the test first for bugs.** "Write a failing test that shows the bug, then fix it" proves the fix worked and stops the bug coming back.

## Run everything in one go

Put one command in `package.json` so the whole check is a single line:

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "check": "npm run lint && npm run typecheck && npm test && npm run build"
  }
}
```

Now `npm run check` is the question "is it all still working?". Run it before every commit. Your exact commands depend on your stack, and groundwork's scaffold step sets this up for you.

## Add the safety scan

Lint, types and tests find bugs. They do not find a leaked key or an open database. [vibepatrol](/howtovibe/toolkit/vibepatrol/) does:

```bash
npx vibepatrol
```

It runs on your machine, needs no account, and scans for mistakes like secret keys in code, keys exposed to the browser, `.env` files that could reach GitHub, and Supabase tables without Row Level Security. A clean result is not a full security review, but it catches the costly basics. Add it to your check script or CI.

## Run them automatically

You will forget to run checks, and the agent will forget too. So make the machine remember:

- **A pre-commit hook** runs a check before every commit and stops the commit if it fails.
- **CI** (continuous integration) runs the checks on GitHub on every push and pull request. A red cross means do not merge. [Ship: CI](/howtovibe/ship/ci/) covers how to set it up. groundwork's scaffold step writes a `ci.yml` that runs install, lint, typecheck, test, build and vibepatrol.

## How much testing is enough

Do not chase 100 percent. Test what would hurt most if it broke: the money, the sign-in, the rules about who can see what, and the one flow your app exists for. Start with a single passing example test so the setup is proven, and add one with each feature.

## Check yourself

- [ ] You have lint, typecheck and test commands, and they pass right now.
- [ ] One command (`npm run check` or similar) runs them all.
- [ ] `AGENTS.md` says to run them before finishing, and never to skip a failing one.
- [ ] You have run `npx vibepatrol` at least once.
- [ ] CI runs the same checks on every push (or you have a plan to add it).

## Next

[How agents read](/howtovibe/prompting/how-agents-read/)
