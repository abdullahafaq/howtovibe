---
title: "Small steps: the build loop"
description: The five-step loop you repeat for every task (plan, small change, run, review the diff, commit) and why small beats big.
sidebar:
  order: 3
---

The biggest difference between people who ship working apps with AI and people who end up with a broken mess is not the tool or the model. It's the size of each step. Professionals build in small, checked pieces. This page is the loop you will repeat hundreds of times.

## The loop

```text
     ┌─────────────────────────────────────────┐
     ▼                                         │
 1. plan ──▶ 2. small change ──▶ 3. run it ──▶ 4. review the diff ──▶ 5. commit
                                    │                 │
                                    └── broken? ──────┴──▶ fix, or revert and retry
```

1. **Plan.** Pick one task. Write it with the [prompt shape](/howtovibe/prompting/the-prompt-shape/). For anything non-trivial, ask the agent for a plan first and read it.
2. **Small change.** Let the agent make the change. One feature, one bug, one refactor. Not three.
3. **Run it.** Start the app and try the thing. Run the checks (lint, typecheck, tests). Don't trust "Done!" from the agent; trust what you see.
4. **Review the diff.** A diff is the list of lines that changed, red for removed and green for added. Read it. See [Reviewing AI code](/howtovibe/prompting/reviewing-ai-code/) for what to look for.
5. **Commit.** Save a checkpoint in git with a short message. Now you have a safe point to come back to.

Then clear the session and start the next task.

## How small is small?

A good rule of thumb: **a change you can review in five minutes**. In practice that usually means:

- one user-visible behaviour ("a member can leave a group"), or
- one fix ("the date shows in the wrong timezone"), or
- one tidy-up ("move the Supabase client into `src/lib/`"),
- touching a handful of files, not twenty.

If your goal sentence has an "and" in it, it's probably two tasks. "Add login and a profile page and email reminders" is three tasks, and at least three commits.

| Too big | Split into |
| --- | --- |
| "Build the study groups feature" | 1. Groups table and migration. 2. List groups page. 3. Create group form. 4. Join a group. 5. Leave a group. |
| "Add authentication" | 1. Sign in with email link. 2. Sign out. 3. Protect the dashboard route. 4. Show the user's name in the header. |
| "Make the app look professional" | 1. Pick colours and fonts as tokens. 2. Restyle the header. 3. Restyle forms. 4. Fix mobile layout on the group page. |

If you made a roadmap with [groundwork](/howtovibe/plan/plan-with-groundwork/), this is already done for you: each task in `docs/roadmap/ROADMAP.md` is sized to be one loop, with acceptance criteria you can paste into "done when".

## Why small wins

- **You can actually review it.** Nobody reads a 1,500-line diff properly. You will skim it and miss the line that deletes your RLS policy.
- **When it breaks, you know where.** If the last commit worked and this one doesn't, the bug is in this small change.
- **Undo is cheap.** A bad small change costs you one `git restore`. A bad big change costs you an evening.
- **The agent does better work.** Fewer decisions per prompt means fewer wrong guesses and less drift (see [How agents read your project](/howtovibe/prompting/how-agents-read/)).

## The commands you need

You only need a few git commands for the loop. (Git is the tool that tracks every version of your files. See [Terminal and git basics](/howtovibe/start/terminal-and-git-basics/) if this is new.)

```bash
# 3. run it (names depend on your project's package.json)
npm run dev
npm run lint
npm run typecheck
npm test

# 4. review the diff
git status          # which files changed
git diff            # the exact lines that changed

# 5. commit
git add -A
git commit -m "Let members leave a study group"
```

If the change is wrong and you want to throw it away completely:

```bash
git restore .       # undo changes to tracked files since the last commit
git clean -fd       # delete new untracked files (check `git status` first!)
```

:::caution[Commit before you start, not only after]
Always start a task from a clean state (`git status` says "nothing to commit"). If you start an agent on top of half-finished work, you can't tell its changes from yours, and you can't cleanly undo them.
:::

## Use a branch for anything risky

A branch is a separate line of work, so experiments don't touch your main code. For a bigger or riskier task:

```bash
git switch -c leave-group      # make and switch to a new branch
# ...run the loop a few times...
git switch main
git merge leave-group
```

The full workflow, including pull requests, is in [Git workflow](/howtovibe/structure/git-workflow/).

## A real session, start to finish

```text
you:   [prompt with goal, context, constraints, done when for "leave a group"]
agent: here's my plan: change GroupPage.tsx, add leaveGroup() in actions.ts, add 2 tests
you:   owner can't leave, remember. otherwise ok
agent: [makes the change, runs tests, says done]
you:   npm run dev → click Leave → it works. Try as owner → correct message
you:   git diff → read 3 files, ~80 lines. Spot a console.log left in. Ask agent to remove it
you:   git add -A && git commit -m "Let members leave a study group"
you:   /clear  (fresh session for the next task)
```

That took maybe fifteen minutes, and you know exactly what changed and that it works.

## Check yourself

- Your current task fits in one sentence without "and".
- You ran the app and the checks yourself before saying it works.
- You read the diff, not just the agent's summary.
- You committed before starting the next task, and started a fresh session.

Branch, commit and diff are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Reviewing AI code](/howtovibe/prompting/reviewing-ai-code/)
