---
title: Prompt library
description: Copy-paste prompts for common jobs, each built on the goal, context, constraints and done-when shape.
sidebar:
  order: 6
---

These are prompts you can copy, fill in the `<angle brackets>`, and paste. Every one follows the [prompt shape](/howtovibe/prompting/the-prompt-shape/): goal, context, constraints, done when. Use them with any agent (see [Pick your tools](/howtovibe/agents/pick-your-tools/)).

A habit that helps everywhere: keep the standing rules in `AGENTS.md` (see [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/)) so you don't repeat them in every prompt.

## Plan before building

```md
Before writing any code, read AGENTS.md and the files below, then give me
a short plan.

Goal: <what a user can do after this change>
Read: <paths or docs>

In your plan: which files you'll change or add, in what order, what could
go wrong, and any questions. Do not edit anything. Wait for my OK.
```

## Build one small feature

```md
Goal: <one sentence>

Context:
- Read AGENTS.md first.
- Similar existing code to copy the style from: <path>
- Relevant docs: <PRD / design section>

Constraints:
- Keep the change small, inside <folder>.
- No new packages and no schema changes without asking.
- Never put secrets in code. Use environment variables.

Done when:
- <what I can see or click>
- lint, typecheck and tests pass
- you list the files you changed and anything you're unsure about
```

## Fix a bug (find the cause first)

```md
Goal: fix <bug> so that <correct behaviour>.

Context:
- Steps to reproduce: <1, 2, 3>
- Expected: <...>  Actual: <...>
- Full error and stack trace:
  <paste>

Constraints:
- First explain the cause in one or two sentences. Don't change code yet.
- Then write a test that fails because of the bug, fix the cause (not the
  symptom), and show the test passing.
- Don't delete or weaken existing tests.
```

## Explain code you didn't write

```md
Explain <path or function> to me as if I'm new to programming.
Cover: what it does, what calls it, what it depends on, and anything that
looks risky or odd. Use plain words and a short example. Don't change anything.
```

## Review the agent's own diff

```md
Review the uncommitted changes (git diff) like a strict senior engineer.
Look for: bugs, missing error handling, secrets or keys in code, missing
auth checks, changes outside the task, deleted or weakened tests, new
packages I didn't ask for, and leftover debug code.
List problems by severity with file and line. Don't fix anything yet.
```

## Add tests

```md
Goal: add tests for <function or feature> in <path>.

Context: tests live in <folder> and use <framework>. Copy the style of <existing test>.

Constraints:
- Test behaviour, not implementation details.
- Cover the normal case, an empty input, and at least two failure cases.
- Don't change the code under test. If you think it has a bug, tell me.

Done when: the new tests pass and fail if I break the code on purpose.
```

## Refactor safely

```md
Goal: <move X into src/lib/ / rename Y / split Z>, with NO behaviour change.

Constraints:
- Run lint, typecheck and tests before you start and after you finish.
- Change only what the goal needs. No drive-by clean-ups.
- Do it in small steps and tell me after each one.

Done when: all checks pass exactly as before and git diff shows only the move.
```

## Security check before you ship

```md
Audit this project for common security mistakes in AI-built apps.
Check: secrets in the code or git history, keys exposed to the browser
(NEXT_PUBLIC_ or VITE_ prefixes), database tables without Row Level
Security, API routes that don't check who is calling, and AI-provider
keys used from the frontend.
List findings with file and line, ranked by severity. Don't fix yet.
```

Then run [vibepatrol](/howtovibe/security/scan-with-vibepatrol/) as a second, automatic opinion.

## Fresh-session handoff

```md
Summarise this session for a new agent that has no memory of it:
the goal, what is done, what is half-done, what failed and why, the exact
next step, and which files matter. Keep it under 200 words.
```

Paste the result as the first message of a fresh session. See [When it goes wrong](/howtovibe/prompting/when-it-goes-wrong/).

## Write a commit message and PR description

```md
Look at git diff --staged. Write a commit message: a short summary line
(under 70 characters, imperative mood, like "Add leave group button"),
then a plain explanation of why. No marketing words.
```

## Check yourself

- You can fill in the bug-fix prompt from memory.
- You always ask for review prompts before trusting a big change.
- You keep your own best prompts in a `docs/prompts.md` file and improve them.

## Next

[Pick your tools](/howtovibe/agents/pick-your-tools/)
