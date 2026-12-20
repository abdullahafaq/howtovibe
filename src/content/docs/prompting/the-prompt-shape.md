---
title: "The prompt shape: goal, context, constraints, done when"
description: A four-part shape for every coding prompt, with templates you can copy and before-and-after examples.
sidebar:
  order: 2
---

Most bad results from coding agents come from prompts that leave the agent guessing. You don't need clever tricks or magic words. You need to answer four questions every time: what do you want, what should the agent look at, what must it not do, and how will you both know it's finished.

## The four parts

| Part | The question it answers | Example |
| --- | --- | --- |
| **Goal** | What should be true when this is done? One outcome, in plain words. | "Students can leave a study group they joined." |
| **Context** | What does the agent need to read or know? Files, docs, the error, the screenshot. | "The join flow is in `src/features/groups/`. The data model is in `docs/design/DESIGN.md`." |
| **Constraints** | What must it not do, or do in a certain way? | "Don't change the database schema. Use the existing `Button` component. No new packages." |
| **Done when** | How do we check it worked? Something you can run or see. | "`npm test` passes, a new test covers leaving, and the Leave button disappears after clicking." |

That's it. You can write it as four headed sections or as one short paragraph. The order matters less than making sure all four are there.

## Before and after

**Before:**

```text
add a leave group button
```

The agent now has to guess: where, what it looks like, what happens to the data, whether the owner can leave, whether to add tests. It will guess something. You may not like it.

**After:**

```md
Goal: a member can leave a study group from the group page.

Context:
- Group page: src/features/groups/GroupPage.tsx
- Membership is the `group_members` table (see docs/design/DESIGN.md).
- Rules for this repo are in AGENTS.md.

Constraints:
- The group owner cannot leave (show "Transfer ownership first" instead).
- Don't change the database schema or RLS policies.
- Reuse the existing Button and ConfirmDialog components. No new packages.
- Keep the change small: only files in src/features/groups/.

Done when:
- Clicking Leave asks for confirmation, removes my row, and sends me to /groups.
- `npm run lint`, `npm run typecheck` and `npm test` all pass.
- There is a test for "member leaves" and "owner can't leave".
- Tell me which files you changed and why.
```

It takes one extra minute to write. It saves you three rounds of "no, not like that".

## Why each part matters

**Goal stops scope creep.** If the goal is one outcome, the agent has a reason not to "also tidy up" five other files. If you can't write the goal in one sentence, the task is too big. Split it (see [Small steps](/howtovibe/prompting/small-steps/)).

**Context stops wrong guesses.** The agent can search your repo, but pointing at the right file is faster, cheaper and more accurate. Paste the real error message, not "it's broken". Attach a screenshot for anything visual. Point at your docs: if you used [groundwork](/howtovibe/plan/plan-with-groundwork/), your PRD, design and roadmap already hold most of the context, so you can just say "do task M1.3 from docs/roadmap/ROADMAP.md".

**Constraints protect what already works.** Beginners often skip this part, and it's the one that hurts most. Common constraints worth reusing:

- "Don't add new dependencies without asking."
- "Don't change files outside `src/features/x/`."
- "Don't touch the database schema, migrations or auth."
- "Never put secrets in the code. Use environment variables." (An environment variable is a setting stored outside your code, see [Secrets](/howtovibe/security/secrets/).)
- "If something is unclear, ask me before you start."

**Done when gives the agent a way to check itself.** Agents do much better work when they can run something and see whether it passed. "Tests pass" or "the page loads with no console errors" is a check. "Make it nice" is not. If your project has lint, typecheck and tests (see [Tests and checks](/howtovibe/structure/tests-and-checks/)), always put them in the done-when list.

## Templates

Copy one of these and fill in the gaps. There are many more in the [prompt library](/howtovibe/prompting/prompt-library/).

**New feature:**

```md
Goal: <one sentence: what a user can do after this change>

Context:
- Read AGENTS.md first.
- Relevant files: <paths>
- Relevant docs: <PRD / design section>

Constraints:
- Keep the change small and inside <folder>.
- No new packages, no schema changes, unless you ask first.
- Follow the patterns already used in <similar file>.

Done when:
- <what I can see or click>
- lint, typecheck and tests pass
- you list the files you changed and anything you weren't sure about
```

**Bug fix:**

```md
Goal: fix <bug> so that <correct behaviour>.

Context:
- Steps to reproduce: <1, 2, 3>
- What I expected: <...>
- What happened instead: <...>
- Full error:
  <paste the exact error and stack trace>

Constraints:
- Find the cause before changing code. Tell me the cause in one or two sentences.
- Fix the cause, not the symptom. Don't silence errors or delete tests.

Done when:
- A test reproduces the bug and now passes.
- All other tests still pass.
```

## Plan first for anything bigger

For a change that touches more than a couple of files, ask for a plan before any code:

```md
Before writing any code, read the relevant files and give me a short plan:
which files you'll change, what you'll add, and any risks or questions.
Wait for my OK.
```

Most agents also have a planning mode built in. In Claude Code, press `Shift+Tab` to cycle permission modes until plan mode is on, or start with `claude --permission-mode plan`. The agent then reads and proposes, but doesn't edit. Read the plan, fix anything wrong, then let it build.

:::note
Politeness, capital letters and "you are a world-class engineer" don't make much difference. Clear facts do. Spend your effort on context and done when.
:::

## Check yourself

- Your last prompt had a goal you could say in one sentence.
- It named the files or docs to look at.
- It said what not to touch.
- It ended with something you can run or see to prove it worked.

Words like lint, typecheck and environment variable are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Small steps: the build loop](/howtovibe/prompting/small-steps/)
