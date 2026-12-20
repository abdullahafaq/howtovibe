---
title: Terminal and git basics
description: The handful of terminal and git commands you actually need, and a simple way to think about how git works.
sidebar:
  order: 5
---

You do not need to be a terminal wizard. About fifteen commands cover nearly everything you will do while building with AI. This page gives you those, plus a mental model of git that makes the rest of the course click.

## The terminal in one minute

The terminal is a text window where you type a command, press Enter, and it runs. It is always "standing" in one folder, called the **current directory**. Commands act on that folder unless you say otherwise.

A few things that confuse everyone at first:

- `~` is your home folder. `.` is "this folder". `..` is "the folder above".
- Paths are separated by `/`, for example `~/code/my-app/src`.
- If a command seems stuck, press `Ctrl + C` to stop it. This is how you stop a dev server too.
- Press the up arrow to bring back your last command. Press `Tab` to finish a file or folder name for you.

## The terminal commands you need

| Command | What it does | Example |
| --- | --- | --- |
| `pwd` | Shows which folder you are in | `pwd` |
| `ls` | Lists files in this folder. `ls -a` also shows hidden ones like `.env` | `ls -a` |
| `cd` | Moves into a folder. `cd ..` goes up one | `cd ~/code/my-app` |
| `mkdir` | Makes a folder | `mkdir notes` |
| `cat` | Prints a file | `cat package.json` |
| `code .` | Opens this folder in VS Code (Cursor uses `cursor .`) | `code .` |
| `npm install` | Installs the packages the project lists | `npm install` |
| `npm run dev` | Starts the app locally (in most web projects) | `npm run dev` |
| `npx <tool>` | Runs a tool without installing it | `npx vibepatrol` |

Be careful with `rm` (delete). There is no bin in the terminal. `rm -rf` deletes a folder and everything in it, instantly. If an AI agent suggests a command with `rm -rf`, read it twice before you let it run.

## The git mental model

git is a save system for your project. Think of it like checkpoints in a game.

- A **repository** (repo) is a project folder that git is watching. It keeps its history in a hidden `.git` folder.
- A **commit** is a checkpoint: a snapshot of your files with a short message saying what changed. You can always go back to any commit.
- The **staging area** is the "ready to save" pile. You choose which changes go into the next commit with `git add`.
- A **branch** is a separate line of work. You try something on a branch, and if it works you merge it back into `main`. If it does not, you throw the branch away and `main` is untouched.
- A **remote** is a copy of the repo somewhere else, usually GitHub. You `push` commits up to it and `pull` other people's down.

```text
  your files  ──git add──▶  staging area  ──git commit──▶  history (local)  ──git push──▶  GitHub
     (edit)                ("ready to save")               (checkpoints)                 (remote)
```

Why this matters for vibe coding: AI agents sometimes make a mess of many files at once. If you committed just before, getting back is one command. If you did not, you are trying to remember what the code looked like an hour ago.

## The git commands you need

| Command | What it does |
| --- | --- |
| `git init` | Turns the current folder into a repo |
| `git status` | Shows what has changed and what is staged. Run it all the time. |
| `git diff` | Shows exactly which lines changed since the last commit |
| `git add .` | Stages every change in this folder (check `git status` first) |
| `git commit -m "message"` | Saves a checkpoint with a message |
| `git log --oneline` | Lists recent commits, one per line |
| `git switch -c name` | Makes a new branch and moves onto it |
| `git switch main` | Moves back to the `main` branch |
| `git push` | Sends your commits to GitHub |
| `git pull` | Gets new commits from GitHub |
| `git restore .` | Throws away all changes since the last commit (no undo) |

## Try it: your first repo

Run these one at a time in a terminal:

```bash
cd ~/code
mkdir hello-git
cd hello-git
git init
echo "# Hello git" > README.md
git status
git add README.md
git commit -m "Add a README"
git log --oneline
```

You made a repo, a file, and your first checkpoint. Now put it on GitHub with the GitHub CLI you set up in [the last page](/howtovibe/start/setup-your-machine/):

```bash
gh repo create hello-git --private --source=. --push
```

That makes a private repo on your GitHub account, links it as the remote, and pushes your commit. Open github.com and you will see it.

## The undo cheat sheet

| Situation | What to run |
| --- | --- |
| The AI changed files and you want all of it gone | `git restore .` (and `git clean -fd` to remove new files it created) |
| You want to see what changed before deciding | `git diff` |
| You want to undo the last commit but keep the changes | `git reset --soft HEAD~1` |
| You want to try something risky | `git switch -c experiment` first, then switch back to `main` if it fails |

:::caution
`git restore .` and `git clean -fd` cannot be undone. That is exactly why you commit often: anything committed is safe, anything not committed can be lost.
:::

There is much more to git, but this is enough to start. The [git workflow](/howtovibe/structure/git-workflow/) page covers branches, pull requests and `.gitignore` properly, and the [cheatsheet](/howtovibe/reference/cheatsheet/) has every command in one place.

## Check yourself

- [ ] You can move between folders with `cd` and see where you are with `pwd`.
- [ ] You know `Ctrl + C` stops a running command.
- [ ] You can explain commit, branch and remote in your own words.
- [ ] You made a repo, committed a file and pushed it to GitHub.
- [ ] You know how to throw away changes you do not want.

## Next

[Why plan before you build](/howtovibe/plan/why-plan/)
