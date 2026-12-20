---
title: Costs and limits
description: Subscriptions versus API keys, rate limits, and simple habits that stop you burning money or hitting usage walls.
sidebar:
  order: 6
---

AI coding is not free to run, and the bill depends on how you connect to the model. This page explains the two ways to pay, why you hit limits, and what to do about both. Prices and allowances change often, so this page has no numbers. Always check the official pricing pages (at the time of writing, December 2026).

## Two ways to pay

| | Subscription (plan) | API key (pay as you go) |
| --- | --- | --- |
| How it works | Monthly fee for a usage allowance | You pay for what you use, measured in tokens |
| Sign in with | Your account (for example a Claude or ChatGPT plan) | A secret key from the provider's console |
| Cost shape | Predictable. You hit a limit instead of a bigger bill | Unpredictable. A busy session or a loop can cost a lot |
| Good for | Daily building as a learner | Apps that call AI for their users, automation, CI |

A token is a small chunk of text (roughly a few characters). You pay for tokens going in (your prompt, files read, conversation so far) and tokens coming out. Long sessions are expensive because the whole conversation is re-sent each turn.

For learning, a subscription is usually the safer choice: the worst case is "wait until the limit resets". Tools like [T3 Code](/howtovibe/agents/t3code/) use the plans you already have.

:::danger[API keys can run up real bills]
An API key is a password that spends money. Set a spending limit in the provider's console, never commit the key to git, and never put it in frontend code. See [Secrets](/howtovibe/security/secrets/) and [AI features](/howtovibe/security/ai-features/).
:::

## Rate limits and usage limits

- **Rate limit:** too many requests too fast. You wait a bit and carry on.
- **Usage limit:** your plan's allowance for a time window is used up. You wait for the reset, switch to a cheaper model, or upgrade.
- Heavy use of big models, many parallel agents and huge contexts use the allowance fastest.

Exact numbers differ per plan and change. Look at the provider's pricing and usage pages: [Anthropic](https://claude.com/pricing), [OpenAI](https://openai.com/api/pricing/) and [Google](https://ai.google.dev/pricing).

## How to spend less

1. **Small tasks, fresh sessions.** Clear the session between tasks. A huge old conversation is the number one waste. See [Small steps](/howtovibe/prompting/small-steps/).
2. **Right-size the model.** Big model for planning and review, balanced or small for building and chores. See [Models](/howtovibe/agents/models/).
3. **Point, don't dump.** Name the files instead of letting the agent read the whole repo. Keep `AGENTS.md` short.
4. **Plan before building.** A wrong build is paid for twice. A wrong plan is cheap to fix.
5. **Stop doom loops.** After three failed attempts, revert and restart (see [When it goes wrong](/howtovibe/prompting/when-it-goes-wrong/)).
6. **Fewer add-ons.** Each skill, plugin and MCP server adds context to every turn (see [Skills, MCP and plugins](/howtovibe/agents/skills-mcp-plugins/)).
7. **Limit parallel agents.** Two at once is plenty while you learn (see [Orchestration](/howtovibe/agents/orchestration/)).
8. **Check your usage.** Claude Code has `/usage` and `/cost` style commands; see its [costs docs](https://code.claude.com/docs/en/costs). Other tools have a usage page in their account settings.

## Free and cheap options

Many tools have free tiers, student offers or trial allowances, and open-source agents like OpenCode can run against many providers. These offers come and go, so search the official page for "students" or "free tier" and read the limits before relying on one. Don't enter a card for a "free trial" without checking how to cancel.

## Costs after you launch

Your app has its own bills: hosting, database, and any AI calls your users trigger. That is a separate topic, covered in [After launch: costs](/howtovibe/after-launch/costs/).

## Check yourself

- You know whether each tool you use bills by subscription or by API key.
- You set a spending cap on any API key you created.
- You clear sessions between tasks and pick the model to match the job.

## Next

[Security: the big ten](/howtovibe/security/the-big-ten/)
