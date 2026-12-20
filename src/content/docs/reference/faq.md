---
title: FAQ
description: Honest answers to the questions beginners ask most about vibe coding, security, hosting and cost.
sidebar:
  order: 3
---

These are the questions that come up most. Each answer is short, and each one links to the page with the detail.

## Do I need to learn to code?

Not to start, but you will need to learn some. You can build a small app by describing what you want to an AI agent. You still need to read what it made, run it, and understand enough to know when it is wrong. The [what is vibe coding](/howtovibe/start/what-is-vibe-coding/) page explains where this works well and where it breaks.

## Which tool should I start with?

Pick one agent and stick with it for your first project. Claude Code, Codex and Cursor are all good choices, and each works in a different way. [Pick your tools](/howtovibe/agents/pick-your-tools/) compares them. If you want several models working together later, look at [T3 Code](/howtovibe/agents/t3code/) once you are comfortable.

## Do I need to plan before I build?

Yes, a little. An AI agent builds what you describe, so a vague idea gets you a vague app. Write a short spec first. [Why plan](/howtovibe/plan/why-plan/) explains the reason, and [write a spec](/howtovibe/plan/write-a-spec/) walks you through it.

## Is my app safe?

Not by default. AI tools write code that works, not code that is safe. The most common problems are keys in browser code, databases with no Row Level Security, and features with no checks on the server. Start with [the big ten](/howtovibe/security/the-big-ten/), then run [vibepatrol](/howtovibe/security/scan-with-vibepatrol/) before every deploy. A clean scan is not a full security review, so treat it as a first check, not a guarantee.

## I think I pushed a secret to GitHub. What do I do?

Rotate the secret first. That means creating a new key and turning the old one off, because anyone may already have copied it. Deleting the file is not enough. Then read [I leaked a key](/howtovibe/security/i-leaked-a-key/) for the rest of the steps.

## How much will this cost?

It depends on your hosting, your database and how much AI you use. Many hosts and tools have free tiers, but their limits and prices change often. Check the current pricing pages before you commit, and set spending limits on anything that charges by usage. The [costs](/howtovibe/after-launch/costs/) page and [costs and limits](/howtovibe/agents/costs-and-limits/) cover the traps.

## Should I use an API key or a subscription for my AI tool?

A subscription is usually simpler for personal use. An API key is billed by usage, which can be cheaper for small jobs but can also grow quickly if a loop runs for hours. Whichever you choose, keep the key on a server and never in browser code. See [costs and limits](/howtovibe/agents/costs-and-limits/) and [secrets](/howtovibe/security/secrets/).

## Which model should I use?

Use a stronger model for planning and review, and a cheaper one for simple edits. Models change often, so check the [models](/howtovibe/agents/models/) page for the current advice rather than relying on names you saw last year.

## Why does the agent keep making things worse?

Long chats fill up. When the context window is full of old attempts, the agent starts to drift and guess. Make small changes, review each diff, commit often, and start a fresh session when things go round in circles. [When it goes wrong](/howtovibe/prompting/when-it-goes-wrong/) has the full debugging loop.

## Do I need Git and GitHub?

Yes, for any project you care about. Git lets you undo mistakes and see what the agent changed. GitHub keeps a copy online and is where most hosts connect to. [Terminal and git basics](/howtovibe/start/terminal-and-git-basics/) covers the commands you need.

## Can I host on Vercel, Cloudflare or Supabase?

Yes. All three are common choices, and many people use more than one, such as Vercel for the website and Supabase for the database. [Where to host](/howtovibe/ship/where-to-host/) compares them. The [StudyBuddy tutorial](/howtovibe/tutorial/overview/) deploys to Vercel with a note on Cloudflare as the alternative.

## Can I use a skill or plugin I found online?

Only from sources you trust. A skill or MCP server can run commands or read files on your machine, so a malicious one can do real harm. Read the code or the source page first, and prefer ones from people or companies you already know. See [skills, MCP and plugins](/howtovibe/agents/skills-mcp-plugins/).

## Where do I find a term I don't understand?

Use the [glossary](/howtovibe/reference/glossary/). It lists every term the course uses, from agent to worktree. For commands, the [cheatsheet](/howtovibe/reference/cheatsheet/) has the ones you will type most often.

## Where can I learn more?

The [further reading](/howtovibe/reference/further-reading/) page lists official docs for each tool, plus the three tools in the toolkit.
