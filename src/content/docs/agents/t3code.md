---
title: T3 Code
description: Set up T3 Code to run Claude Code, Codex, OpenCode and other agents from one app, with a step-by-step install and sign-in guide.
sidebar:
  order: 3
---

T3 Code ([github.com/pingdotgg/t3code](https://github.com/pingdotgg/t3code)) is a free app that sits on top of the coding agents you already have. Instead of juggling a different terminal for each one, you get one window with threads (conversations), and you can switch models and agents inside it. It does not replace Claude Code or Codex. It drives them.

## What it gives you

- One place for all your agents, on desktop, in a browser, and on your phone.
- Switch model mid-thread, or hand a task from one agent to another.
- Each thread can use its own git worktree (a separate copy of your project on its own branch, see [Orchestration](/howtovibe/agents/orchestration/)), so parallel tasks don't collide.
- Review the diff, then commit, push and open a pull request with buttons.
- It uses your existing plans and sign-ins, so there's no extra model bill from T3 Code itself.

## Which agents it supports

At the time of writing (December 2026), the README lists: Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code and fx, plus any agent that speaks ACP (a standard way for editors to talk to coding agents). The list changes, so check the [README](https://github.com/pingdotgg/t3code).

## Step 1: install and sign in to at least one agent

T3 Code needs at least one agent installed and signed in on your computer. Pick from [Pick your tools](/howtovibe/agents/pick-your-tools/). For example:

```bash
claude auth login     # Claude Code
codex login           # Codex CLI
opencode auth login   # OpenCode
```

You must have installed that agent first (the install commands are on the previous page). T3 Code's welcome page can also offer a "Set up" button for Claude and Codex that installs and signs in for you.

## Step 2: install T3 Code

Pick one. The first line in each row is the easiest.

| Platform | Command |
| --- | --- |
| macOS | `brew install --cask t3-code` |
| Windows | `winget install T3Tools.T3Code` (or `scoop install extras/t3code` after `scoop bucket add extras`) |
| Arch Linux | `yay -S t3code-bin` |
| Debian, Ubuntu | `.deb` file from the [GitHub releases](https://github.com/pingdotgg/t3code/releases) |
| Any, desktop app | Download from [t3.codes/download](https://t3.codes/download) |

Or use the command line version, which starts a local server and opens the web app:

```bash
# try it once, nothing installed (needs Node.js)
npx t3@latest

# install the t3 command: macOS and Linux
curl -fsSL https://t3.codes/install.sh | sh

# install the t3 command: Windows PowerShell
irm https://t3.codes/install.ps1 | iex
```

After installing the command, run `t3`.

:::tip
On Windows with WSL, install your agents inside the WSL distro and pick that distro in T3 Code's settings (Sharing & access). The [install doc](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md) has the details.
:::

## Step 3: open it and turn on providers

1. Open T3 Code (the app, or run `t3`).
2. Go to Settings, then Providers, and enable the agents you signed in to.
3. If an agent shows as not ready, it's usually not on your PATH (the list of places your computer looks for commands). Set its **Binary path** in the provider settings, or reopen your terminal and check `claude --version` or `codex --version` works first.

## Step 4: your first thread

1. Add a project: choose your project folder (a git repository, ideally with a clean `git status`).
2. Start a new thread and pick an agent and model.
3. Write your prompt with the [prompt shape](/howtovibe/prompting/the-prompt-shape/). Start in a plan or approval mode so the agent asks before it edits. See the [permission modes doc](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md).
4. Read the diff, run your checks, then commit.

## Using several accounts and agents

The README says T3 Code supports more than one account for Codex and Claude, so you can keep, say, a personal and a work plan. Check the [docs](https://github.com/pingdotgg/t3code/blob/main/docs/README.md) for how to add a second one. Only sign in with accounts you own, and respect each plan's terms.

## Remote access

You can reach your computer's T3 Code from your phone over your local network, Tailscale or T3 Connect. This means a server is listening on your machine, so follow the [remote access guide](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md) carefully and don't expose it to the open internet without protection.

## Check yourself

- At least one agent runs from the terminal and is signed in.
- T3 Code shows that agent as ready.
- You ran one small task in its own thread and reviewed the diff.

## Next

[Orchestration](/howtovibe/agents/orchestration/)
