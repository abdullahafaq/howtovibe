---
title: Welcome
description: What howtovibe is, who it is for, how to use it, and the seven stages you will work through.
sidebar:
  order: 1
---

howtovibe is a free course that teaches you to build real apps with AI tools the proper way. Not "type a wish and hope", but the way a working engineer would do it: plan first, keep the code tidy, give the AI clear instructions, check for security holes, ship it, and keep it running. Everything is explained in plain words.

## Why I made this

I kept watching friends build their first app with Lovable, Cursor or Claude Code. The first week felt like magic. Then it went wrong in the same few ways:

- The AI forgot what they had agreed and rewrote half the app in a different style.
- An API key ended up in the browser, and then on GitHub.
- The database was readable by anyone who found the URL.
- The project grew and grew, broke at about 70% done, and nobody could fix it.

None of that is because AI tools are bad. It is because nobody told these people the boring parts that engineers learn on the job. This site is those boring parts, made simple.

## Who it is for

- **Uni students** who want to build a project, a portfolio piece or a startup idea.
- **Complete beginners** who have maybe built one thing with an AI tool and want to do the next one properly.
- **Beginner developers** who can code a bit but have never planned, secured or deployed a real app.

You need to be able to use a computer. You do not need to know what a terminal, a branch, an environment variable or DNS is. Every term is explained the first time it shows up, and the [glossary](/howtovibe/reference/glossary/) has them all in one place.

## The seven stages

The course follows the life of a project from idea to running app. Each stage is one section in the sidebar.

| Stage | What you learn | Why it matters |
| --- | --- | --- |
| 1. Plan | Turn an idea into a spec and a small set of planning docs | Vague ideas make the AI guess, and it guesses big |
| 2. Structure | Folders, `AGENTS.md`, git and tests | A tidy repo keeps the AI on track as the code grows |
| 3. Prompting | How to talk to coding agents and work in small steps | Clear prompts give you code you can actually review |
| 4. Agents and models | Which tools and models to use, and how to combine them | Different jobs suit different tools |
| 5. Security | Secrets, database access rules, sign-in, AI keys | Most beginner disasters are security mistakes |
| 6. Ship it | Hosting, databases, domains and CI | Getting it online without leaking anything |
| 7. After launch | Monitoring, backups, costs, updates | Apps need looking after once people use them |

There is also a full tutorial, [Build one app, start to finish](/howtovibe/tutorial/overview/), where you build a small app called StudyBuddy using everything in the course.

## The three tools

The course is free to read without any tools. Along the way it shows three small, free, open-source tools I built for exactly this:

| Tool | What it does | Where it fits |
| --- | --- | --- |
| [specstarter](/howtovibe/toolkit/specstarter/) | A web page with six questions that writes a clean spec prompt for your AI tool. No AI inside, no account. | Plan, in two minutes |
| [groundwork](/howtovibe/toolkit/groundwork/) | A Claude Code plugin that interviews you and writes the full set of planning docs and a set-up repo | Plan and Structure, properly |
| [vibepatrol](/howtovibe/toolkit/vibepatrol/) | A command (`npx vibepatrol`) that scans your app for leaked keys, open databases and other common holes | Security, before you ship |

You do not have to use them. Every page explains the idea first, so you could do the same by hand. [The toolkit overview](/howtovibe/toolkit/overview/) explains how they fit together.

## How to use this site

- **New to all of it?** Read the Start here section in order, then do the [tutorial](/howtovibe/tutorial/overview/). Come back to the chapters when you want the reasons behind a step.
- **Already building something?** Jump to the stage you are stuck on. Each page stands on its own and links to what it depends on.
- **About to launch?** Go straight to [Security](/howtovibe/security/the-big-ten/) and the [launch checklist](/howtovibe/after-launch/launch-checklist/).

Every page ends with a short "Check yourself" list. If you can tick everything, you are ready for the next page.

:::tip
Keep a project open while you read. Reading about git is fine. Running the commands on your own project is how it sticks.
:::

## Check yourself

- [ ] You know the seven stages and roughly what each one is about.
- [ ] You know where the [glossary](/howtovibe/reference/glossary/) is for when a word is new.
- [ ] You have picked a route: read in order, jump to a stage, or start the tutorial.

## Next

[What vibe coding really is](/howtovibe/start/what-is-vibe-coding/)
