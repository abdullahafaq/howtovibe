---
title: When it goes wrong
description: A calm debugging loop for when the agent breaks things, goes round in circles, or ruins your project, including how to revert and start fresh.
sidebar:
  order: 5
---

Sooner or later the agent will break something, fix it wrongly three times in a row, or confidently tell you a thing works when it doesn't. This is normal. What separates a calm session from a lost evening is knowing what to do next. This page is that plan.

## First: stop and look

Don't send another "still broken, fix it". Do three things:

1. Read the actual error. The exact words, in the terminal or the browser console (the panel in your browser where a page prints its errors).
2. Run `git status` and `git diff`. See what changed since the last good commit.
3. Ask yourself: did it work before the last change? If yes, the cause is in that diff.

## The debugging loop

```text
reproduce ──▶ read the error ──▶ ask for the cause (not a fix)
     ▲                                      │
     └──── still broken? ◀── small fix ◀────┘
```

1. **Reproduce it.** Write down the steps that trigger the problem. If you can't trigger it, nobody can fix it.
2. **Give the agent the evidence.** The full error, the steps, what you expected, what happened. Not "it's broken".
3. **Ask for the cause first.** "Explain why this happens in one or two sentences. Don't change any code yet." If the explanation sounds like a guess, ask what evidence supports it.
4. **Make one small fix**, then run it again. One change per attempt, so you know which change did what.

Better still, ask the agent to prove the bug first with a failing test, then fix it. A test that fails before and passes after is real evidence. "Done!" from the agent is not.

## Undoing damage with git

Git is your undo button, which is why you commit after every working step (see [Small steps](/howtovibe/prompting/small-steps/)).

```bash
git status                 # what changed?
git diff                   # exactly which lines?
git restore src/app.ts     # throw away changes to ONE file
git restore .              # throw away changes to ALL tracked files
git clean -fd              # delete new untracked files (check git status first)
```

If you already committed something bad:

```bash
git log --oneline          # find the last good commit
git revert <bad-commit>    # add a new commit that undoes it (safe, keeps history)
```

:::caution[Restore and clean cannot be undone]
`git restore` and `git clean` delete your uncommitted work for good. Run `git status` first. If there is anything you want to keep, commit it to a throwaway branch (`git switch -c rescue`, then `git add -A && git commit -m "rescue"`) before you restore.
:::

## The doom loop

The doom loop is when the agent tries a fix, it fails, it tries a slightly different fix, it fails, and round it goes. Each failed attempt stays in the conversation, so the agent drowns in its own wrong ideas (see [How agents read your project](/howtovibe/prompting/how-agents-read/)).

Signs you are in one:

- The same error has survived three attempts.
- The agent keeps undoing and redoing the same change.
- It starts adding workarounds, `try/catch` blocks that hide the error, or deleting tests.
- Each reply gets longer and less certain.

The fix is to stop, not push harder:

1. Revert to the last good commit (`git restore .`).
2. Start a **fresh session** (`/clear` in Claude Code, or open a new thread). The fresh agent doesn't carry the failed ideas.
3. Write a new prompt with what you learned: the exact error, what you already tried and why it failed, and a smaller goal.

```md
Fresh start. Read AGENTS.md first.

Goal: make <the thing> work. Right now it fails.

What I know:
- Steps: <1, 2, 3>
- Exact error: <paste>
- Already tried and failed: <approach A, approach B>

Don't change code yet. Give me your top two theories of the cause and
how we could test each one. Wait for my OK.
```

## Other ways to get unstuck

- **Shrink the problem.** Remove things until the bug disappears. The last thing you removed is the cause.
- **Second opinion.** Paste the error and the relevant code into a different model (see [Orchestration](/howtovibe/agents/orchestration/)). Different models fail in different ways.
- **Read the docs.** Agents often use an old version of a library's API. Paste the current docs page into the prompt.
- **Ask for a smaller step.** If the task is too big, the agent flails. Split it.
- **Walk away.** Seriously. Ten minutes away helps more than a tenth attempt.

## What not to do

- Don't let the agent "fix" a failing test by deleting or weakening the test.
- Don't accept a fix you don't understand at all. Ask "explain this change like I'm new".
- Don't keep going on top of broken code. A clean base beats a heap of patches.
- Never paste real secrets into a prompt to "help debug". Mask them first.

## Check yourself

- You can name the last commit where things worked.
- You know the difference between `git restore` (undo uncommitted work) and `git revert` (undo a commit).
- After three failed attempts, you revert and start a fresh session.

More prompts for this are in the [prompt library](/howtovibe/prompting/prompt-library/). Terms like revert, branch and diff are in the [glossary](/howtovibe/reference/glossary/).

## Next

[Prompt library](/howtovibe/prompting/prompt-library/)
