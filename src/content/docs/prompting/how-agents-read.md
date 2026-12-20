---
title: How agents read your project
description: What a coding agent actually sees, what a context window is, and why long sessions drift off course.
sidebar:
  order: 1
---

A coding agent is not a person who has been on your project for three months. Every time you start a session, it knows nothing about your app until it reads something. Once you understand what it reads and what it forgets, most "the AI went mad" moments stop being mysterious.

## Model, agent and session

Three words get mixed up a lot, so here they are in plain terms:

| Word | What it means |
| --- | --- |
| **Model** | The AI itself, for example Claude Opus or GPT. It turns text in into text out. It has no memory between requests. |
| **Agent** | A program wrapped around a model that can use tools: read files, run commands, edit code. Claude Code, Codex and Cursor are agents. |
| **Session** | One conversation with an agent. When you close it or clear it, the conversation is gone. Only the files on disk remain. |

The key point: **the model only knows what is in the current conversation**. Your files, your earlier chats and your plans only matter if the agent reads them into this session.

## The context window

The context window is the agent's working memory: everything the model can "see" at once. It is measured in tokens (chunks of text, roughly three quarters of a word each). Everything goes into it:

```text
┌──────────────────── context window ────────────────────┐
│ system instructions from the agent itself              │
│ AGENTS.md / CLAUDE.md (your project rules)             │
│ descriptions of installed skills and tools             │
│ your messages                                          │
│ every file the agent opened                            │
│ every command it ran, and the output                   │
│ every reply it wrote                                   │
└────────────────────────────────────────────────────────┘
```

At the time of writing (December 2026), the big models have very large windows (Anthropic lists 1 million tokens for its current models). So you rarely run out completely. The real problem is quality, not size. A window full of old error messages, three abandoned approaches and a 2,000-line log is a noisy room. The model still has to read all of it on every turn, and the important bits get drowned out.

Agents handle a full window by **compacting**: they replace the old conversation with a summary. Summaries lose detail. That is often when the agent "forgets" a rule you agreed an hour ago.

## What the agent reads without being asked

When a session starts, most agents load a few things on their own:

- **The rules file.** `AGENTS.md` at the root of your repo is read by Codex, Cursor, GitHub Copilot's coding agent, OpenCode and many others. Claude Code reads `CLAUDE.md`, which can simply point at `AGENTS.md`. This is your one chance to say "this is how we do things here" on every task. See [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/).
- **Short descriptions of skills and tools.** Only the name and one-line description, not the full instructions. More on that in [Skills, MCP and plugins](/howtovibe/agents/skills-mcp-plugins/).

Everything else it has to go and find: it searches for files, opens them and runs commands. That costs tokens and time, and it can open the wrong files. A clear folder structure and a map (see [Give your repo a map](/howtovibe/structure/repo-map/)) mean it finds the right files first time.

## Why agents drift

"Drift" is when the agent slowly stops doing what you asked: it changes the style, invents a new folder, or rewrites something that worked. The usual causes:

1. **The rule was never written down.** You said "use Supabase for auth" in a chat last Tuesday. Today's session never saw that chat. If it matters, it belongs in `AGENTS.md` or a doc in the repo.
2. **The window is full of noise.** Long sessions with lots of failed attempts make the model re-read its own mistakes. It starts copying them.
3. **Compaction dropped the detail.** The summary kept "we're building a booking page" and lost "never touch the payments folder".
4. **The request was vague.** "Make it better" invites the model to guess. A guess on a big codebase means big changes.
5. **The task was too big.** "Build the whole dashboard" needs hundreds of decisions. The model makes them all at once, and you can't review them all.

## What to do about it

| Problem | Fix | Where it's covered |
| --- | --- | --- |
| Agent doesn't know your rules | Put them in `AGENTS.md`, keep it short | [AGENTS.md](/howtovibe/structure/agents-md/) |
| Agent can't find the right files | Clear folders, a repo map | [Folder structure](/howtovibe/structure/folder-structure/) |
| Vague request | Goal, context, constraints, done when | [The prompt shape](/howtovibe/prompting/the-prompt-shape/) |
| Task too big | One small change at a time | [Small steps](/howtovibe/prompting/small-steps/) |
| Noisy, long session | Start a fresh session per task | [When it goes wrong](/howtovibe/prompting/when-it-goes-wrong/) |

A good habit from day one: **one task, one session**. When a task is done and committed, clear the conversation (in Claude Code that's `/clear`; in other tools, start a new chat or thread) and begin the next task fresh. The agent re-reads `AGENTS.md` and the files it needs, with nothing stale in the way.

:::tip
Write things down in the repo, not in the chat. A decision in a chat lasts one session. A decision in `docs/` or `AGENTS.md` lasts as long as the project.
:::

## Check yourself

- You can explain the difference between a model, an agent and a session.
- You know that the agent only knows what is in its context window right now.
- You know which file your agent reads automatically at the start (`AGENTS.md`, or `CLAUDE.md` for Claude Code).
- You can name two causes of drift and the fix for each.

New words on this page (context window, token, compacting) are in the [glossary](/howtovibe/reference/glossary/).

## Next

[The prompt shape: goal, context, constraints, done when](/howtovibe/prompting/the-prompt-shape/)
