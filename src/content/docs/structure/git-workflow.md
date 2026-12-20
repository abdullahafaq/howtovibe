---
title: Git workflow
description: Branches, small commits, pull requests and a good .gitignore, so every AI change is reviewable and undoable, and no secret ever reaches GitHub.
sidebar:
  order: 4
---

Git is the undo button for your whole project. With an AI agent changing dozens of files, it is also your safety net: it lets you see exactly what changed, and go back when a change goes wrong. If you are new to the commands, read [terminal and git basics](/howtovibe/start/terminal-and-git-basics/) first.

## Why it matters

Without a habit of small commits, this happens. You ask the agent for a feature, it works for ten minutes and changes 40 files. Something is now broken, and you cannot tell which change did it. You have nothing to go back to. With a commit after each small step, you go back one step and try again.

## The loop

```text
branch  →  small change  →  run checks  →  commit  →  (repeat)  →  pull request  →  merge
```

## 1. Work on a branch

A **branch** is a separate line of work. The default branch (usually `main`) is the version that works. You make changes on a branch, and only bring them into `main` when they are checked.

```bash
git switch -c feat/session-card
```

Name branches for what they do: `feat/session-card`, `fix/login-redirect`. One task per branch. Do not let the agent work straight on `main`.

## 2. Make small commits

A **commit** is a saved snapshot with a message. Commit after every small step that works, not at the end of the day.

```bash
git status          # what changed?
git diff            # read the actual changes
git add -A
git commit -m "feat: show session time on the card"
```

Always run `git diff` and read it before you commit. Reviewing what the agent did is your main job. [Reviewing AI code](/howtovibe/prompting/reviewing-ai-code/) shows what to look for.

A common message style is **Conventional Commits**: start with `feat:`, `fix:`, `docs:` or `chore:`, then a short description. It keeps the history readable. Rules of thumb:

- One idea per commit. If your message needs "and", it is probably two commits.
- Commit only when it runs. Broken in-between states make going back painful.
- Ask the agent to suggest the message, but read it before you accept.

## 3. Open a pull request

A **pull request** (PR) is a request to merge your branch into `main`. It is where checks run and where you review the whole change in one place.

```bash
git push -u origin feat/session-card
gh pr create --fill
```

(`gh` is GitHub's command-line tool. You can also click the button GitHub shows after you push.) Keep PRs small enough to review in about 15 minutes. If your project has [CI](/howtovibe/ship/ci/) (checks that run on every push), wait for green before merging. Even on a solo project, PRs give you a clear record and a place for those checks to run.

## 4. Undo things safely

| You want to | Command |
| --- | --- |
| Throw away changes you have not committed to one file | `git restore path/to/file` |
| Undo your last commit but keep the changes | `git reset --soft HEAD~1` |
| Undo a commit that is already pushed, safely | `git revert <commit>` |
| Go back to a clean state, losing uncommitted work | `git restore .` |

`git restore .` and anything with `--hard` delete work you have not committed. Read the command twice before you press Enter. More on this in [when it goes wrong](/howtovibe/prompting/when-it-goes-wrong/).

## The .gitignore file

A file called `.gitignore` lists what git must never track. A good one for a typical web project includes:

```text
node_modules/
.env
.env.*
!.env.example
.next/
dist/
build/
.DS_Store
*.pem
*.key
```

The `!.env.example` line keeps the example file tracked while the real ones are ignored. Frameworks usually create a decent `.gitignore` for you, and groundwork's scaffold step merges a stronger one in. Check that `.env` is in it before your first commit.

## Never commit secrets

A **secret** is anything that proves you are you: API keys, database passwords, tokens, private key files. If one reaches GitHub, treat it as leaked. Bots scan public repos and find keys within minutes.

- Keep secrets in a `.env` file that is ignored by git. See [secrets](/howtovibe/security/secrets/).
- Commit a `.env.example` with the variable names and fake values, so others know what to set.
- Tell your agent, in `AGENTS.md`, never to hardcode or commit secrets.
- Deleting the file in a later commit does **not** remove it. It stays in the history, so rotate the key (make a new one and kill the old one).
- Scan for mistakes before you push. [vibepatrol](/howtovibe/toolkit/vibepatrol/) checks that `.env` is ignored and looks for keys in your code.

## Check yourself

- [ ] You work on a branch, not directly on `main`.
- [ ] You commit small, working steps and read `git diff` first.
- [ ] `.env` is in `.gitignore`, and `.env.example` is committed.
- [ ] You know how to undo your last commit.
- [ ] Nothing that looks like a key is in any committed file.

## Next

[Tests and checks](/howtovibe/structure/tests-and-checks/)
