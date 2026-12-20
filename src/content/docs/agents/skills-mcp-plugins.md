---
title: Skills, MCP and plugins
description: What skills, MCP servers and plugins are, how to install them in Claude Code, and how to stay safe with code from other people.
sidebar:
  order: 5
---

Out of the box an agent can read files and run commands. Three kinds of add-on teach it more. They are easy to mix up, so here they are side by side.

| Add-on | What it is | Think of it as |
| --- | --- | --- |
| **Skill** | A folder with a `SKILL.md` file of instructions the agent loads when relevant | A recipe card |
| **MCP server** | A program that gives the agent new tools, like reading your database or your issue tracker | A new tool in the toolbox |
| **Plugin** | A bundle that can include skills, subagents, hooks and MCP servers, installed in one step | A starter pack |

## Skills

A skill is just a Markdown file with a short header. The `description` tells the agent when to use it.

```md
---
name: write-release-notes
description: Writes release notes from recent commits. Use when the user asks for a changelog or release notes.
---

1. Run `git log --oneline` since the last tag.
2. Group changes into Added, Changed, Fixed.
3. Write in plain words, one line each.
```

Claude Code looks for skills in two places:

- `~/.claude/skills/<skill-name>/SKILL.md` for every project on your machine
- `.claude/skills/<skill-name>/SKILL.md` for one project (commit it to share it)

Skills follow the open [Agent Skills](https://agentskills.io) format, so other agents can use the same files. Docs: [Claude Code skills](https://code.claude.com/docs/en/skills).

## MCP servers

MCP (Model Context Protocol) is an open standard for connecting agents to outside tools and data. An MCP server might let the agent query your Supabase database, read tickets, or drive a browser.

In Claude Code:

```bash
# a remote server over HTTP
claude mcp add --transport http <name> <url>

# a local server that runs on your machine
claude mcp add --transport stdio <name> -- npx -y <package-name>

claude mcp list      # see what's connected
claude mcp remove <name>
```

Inside a session, `/mcp` shows the status of each server. Other agents have their own settings for it. See the [MCP docs](https://code.claude.com/docs/en/mcp).

## Plugins

A plugin bundles several of the above. groundwork, one of this course's tools, is a Claude Code plugin. To install it:

```text
/plugin install groundwork --marketplace abdullahafaq/groundwork
```

or, in two steps:

```text
/plugin marketplace add abdullahafaq/groundwork
/plugin install groundwork@groundwork
```

(A marketplace is just a catalogue of plugins. Adding one lets you install from it.) Other useful commands:

```text
/plugin                      # browse and manage
/reload-plugins              # apply changes without restarting
```

```bash
claude plugin list           # from your normal terminal
```

You will choose a scope when you install: just you, everyone on this repo, or you in this repo only. Docs: [install and manage plugins](https://code.claude.com/docs/en/discover-plugins). More about groundwork in [Plan with groundwork](/howtovibe/plan/plan-with-groundwork/).

## Safety: only install what you trust

Skills, MCP servers and plugins can run commands, read files and send data out. A malicious one can steal your keys or wreck your project. Treat them like installing software, because that is what it is.

:::caution[Before you install anything]
- Use official or well-known sources. Check who wrote it and how many people use it.
- **Read it.** A skill is a text file; read the whole thing. For a plugin, look at what it will add (the install screen lists skills, hooks and MCP servers).
- Never paste a "just run this" command from a chat message, video comment or stranger.
- Give MCP servers the smallest access that works: a read-only database user, not your admin key. See [Secrets](/howtovibe/security/secrets/).
- MCP servers that fetch outside content (web pages, emails, issues) can carry hidden instructions aimed at your agent. This is called prompt injection. Don't give such a server write power over anything important.
- Keep the number small. Every add-on costs context and attention.
:::

## Check yourself

- You can tell a skill, an MCP server and a plugin apart in one sentence each.
- You installed one plugin and found its commands by typing `/`.
- You read an add-on's contents before trusting it.

## Next

[Costs and limits](/howtovibe/agents/costs-and-limits/)
