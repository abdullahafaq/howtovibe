---
title: Models
description: Which kind of AI model to use for planning, building and reviewing, explained in tiers so it stays true as names change.
sidebar:
  order: 2
---

A coding agent is two things: the tool (Claude Code, Codex, Cursor) and the model underneath, the AI brain that reads your code and writes the answers. You can often pick the model. This page helps you pick without memorising names that go out of date in months.

## Think in tiers, not names

Every big AI company sells a ladder of models. The names change, the ladder doesn't:

| Tier | Good at | Downsides | Use it for |
| --- | --- | --- | --- |
| **Big reasoning model** | Hard thinking, planning, tricky bugs, reviewing for mistakes | Slower, uses more of your allowance, costs more | Planning, architecture, hard bugs, security review |
| **Balanced model** | Most everyday coding | Sometimes misses subtle problems | The default for building features |
| **Small, fast, cheap model** | Quick simple jobs | Easily confused by big tasks | Renaming, formatting, boilerplate, searching, summaries |

At the time of writing (December 2026) the three families you will meet most are:

- **Anthropic Claude** (the model behind Claude Code): [official model list](https://docs.claude.com/en/docs/about-claude/models)
- **OpenAI GPT** (behind Codex and ChatGPT): [official model list](https://platform.openai.com/docs/models)
- **Google Gemini**: [official model list](https://ai.google.dev/gemini-api/docs/models)

Each page lists the current names and what each is for. Prices change often, so check those pages instead of trusting a blog post (or this one).

:::note
Benchmarks and leaderboards tell you who wins on a test. Your project is not that test. Try two models on one real task from your own app and see which gives diffs you like.
:::

## Match the model to the job

```text
plan  ──▶  build  ──▶  review
big        balanced     big (or a different model)
```

1. **Plan with a big model.** A bad plan wastes everything after it. Ask for the plan, read it, fix it. See [Plan first](/howtovibe/prompting/the-prompt-shape/).
2. **Build with a balanced model.** With a clear plan and small steps, you rarely need the biggest model for each edit.
3. **Review with a big model, ideally a different one.** A reviewer from a different family catches different mistakes than the one that wrote the code. See [Orchestration](/howtovibe/agents/orchestration/).
4. **Use the small model for chores.** Find-and-replace style jobs, test boilerplate, commit messages.

## Context size and why it matters

Each model has a context window: how much text it can hold in its head at once (your prompt, the files it read, the conversation so far). Bigger windows help, but a stuffed window makes any model slower and more distracted. Start fresh sessions often (see [How agents read your project](/howtovibe/prompting/how-agents-read/)).

## How to switch

- **Claude Code:** type `/model` to pick, or start with `claude --model <name>` using a name from the official page. Details in the [model config docs](https://code.claude.com/docs/en/model-config).
- **Codex CLI:** use its model setting or `/model` command. See the [Codex repo](https://github.com/openai/codex).
- **Cursor, OpenCode, T3 Code:** pick a model from the dropdown. T3 Code can change model in the middle of a thread (see [T3 Code](/howtovibe/agents/t3code/)).

## Rules of thumb

- Don't pay for the biggest model on every message. Escalate when the cheaper one is stuck, not before.
- If a model fails the same thing twice, switching model is often better than rewording the prompt a fifth time. Also try a [fresh session](/howtovibe/prompting/when-it-goes-wrong/).
- Never assume a newer name means better for your task. Test.
- A model can sound sure and be wrong. Tests and [reviews](/howtovibe/prompting/reviewing-ai-code/) are how you find out.

## Check yourself

- You can say which tier you would use to plan, build and review.
- You know where to look up current model names and you didn't rely on this page for them.
- You have tried a second model on a real task.

## Next

[T3 Code](/howtovibe/agents/t3code/)
