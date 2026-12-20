---
title: Pick your tools
description: The main AI coding tools in plain words, how to install them, and which one to start with.
sidebar:
  order: 1
---

There are lots of AI coding tools and they change every few months. You don't need all of them. You need one you understand well, and a rough idea of what the others are for. Everything here is as of December 2026, so check each official page before you install.

## Two kinds of tool

| Kind | What you do | Examples |
| --- | --- | --- |
| **App builders** | Describe an app in a chat box. It builds and hosts a first version in the browser. | Lovable, Bolt, v0 |
| **Coding agents** | Work on a real project folder on your computer. They read files, edit them, run commands. | Claude Code, Codex, Cursor, GitHub Copilot, OpenCode |

App builders are great for a first prototype. Coding agents are what you want for a real app, because the code lives in your own git repository (see [Git workflow](/howtovibe/structure/git-workflow/)) and you can use all the habits in this course: specs, tests, small steps, reviews.

## The coding agents

You need [Node, git and a terminal](/howtovibe/start/setup-your-machine/) first. Install commands are copied from each tool's official docs.

| Tool | What it is | Install | Sign in with |
| --- | --- | --- | --- |
| **Claude Code** (Anthropic) | Terminal agent, also in VS Code, JetBrains, a desktop app and the web. | macOS, Linux, WSL: `curl -fsSL https://claude.ai/install.sh \| bash`. Windows PowerShell: `irm https://claude.ai/install.ps1 \| iex`. Or `brew install --cask claude-code`. | A Claude subscription or an Anthropic Console account. Run `claude`. |
| **Codex CLI** (OpenAI) | Terminal agent. | `npm install -g @openai/codex` or `brew install --cask codex`. | "Sign in with ChatGPT" when you run `codex`. |
| **GitHub Copilot CLI** | Copilot in your terminal. | `npm install -g @github/copilot` (needs Node 22+), or `brew install --cask copilot-cli`, or `winget install GitHub.Copilot`. | `/login` inside it. |
| **OpenCode** | Open-source terminal agent that can use many model providers. | `curl -fsSL https://opencode.ai/v2/install \| bash`. | `opencode auth login`. |
| **Cursor** | An editor (a fork of VS Code) with an agent built in. | Download from [cursor.com](https://cursor.com). | A Cursor account. |

GitHub Copilot also comes as an extension inside VS Code and other editors. Details on the [Copilot docs](https://docs.github.com/en/copilot).

Check the version after installing:

```bash
claude --version
codex --version
```

:::note
Installers change. If a command fails, open the tool's official page (linked in [Further reading](/howtovibe/reference/further-reading/)) and copy the current one. Never run an install command from a random blog or a stranger's message.
:::

## The app builders

- **Lovable** ([lovable.dev](https://lovable.dev)), **Bolt** ([bolt.new](https://bolt.new)) and **v0** ([v0.app](https://v0.app)) all run in the browser. Nothing to install: sign up, describe your app, get a working first version.
- They can connect to GitHub, so you can pull the code into a coding agent later. Do this early, before the generated code gets large.
- They are quick but easy to outgrow: you hit a wall when you need exact control, tests, or to fix a bug the builder keeps looping on.

## Which should I start with?

| You are... | Start with |
| --- | --- |
| Brand new, want something on screen today | An app builder, then export to GitHub |
| Ready to build a real app and learn properly | Claude Code or Codex in the terminal, or Cursor if you prefer an editor |
| Already paying for GitHub Copilot (many students get it free) | Copilot, and add a terminal agent later |
| Want to try many models without switching tools | OpenCode, or [T3 Code](/howtovibe/agents/t3code/) on top of several agents |

A sensible default: **one terminal agent and one editor**. Learn that pair well before collecting more. Most of what you learn transfers, because they all read `AGENTS.md` or something like it (see [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/)).

## What they have in common

Every agent does the same loop: read your prompt, look at files, make changes, run commands, report back. The quality you get depends far more on your [prompt](/howtovibe/prompting/the-prompt-shape/), your [small steps](/howtovibe/prompting/small-steps/) and your tests than on which logo is on the box. See [Models](/howtovibe/agents/models/) for the engine underneath and [Costs and limits](/howtovibe/agents/costs-and-limits/) before you start paying for anything.

## Check yourself

- You installed one terminal agent and it prints a version number.
- You signed in and ran it inside a project folder.
- You know why an app builder's code should be moved to git early.

## Next

[Models](/howtovibe/agents/models/)
