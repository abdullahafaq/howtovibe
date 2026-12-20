---
title: The toolkit
description: specstarter, groundwork and vibepatrol as one pipeline from idea to launch, which to use when, and where they overlap.
sidebar:
  order: 1
---

howtovibe teaches the method. Three small, free, open-source tools by the same author do the boring parts of it for you. Each one covers a different stage, and each one works on its own. None of them is required: everything they do, this course also shows you how to do by hand.

| Tool | What it is | Stage | Needs AI? |
|---|---|---|---|
| [specstarter](/howtovibe/toolkit/specstarter/) | A web page: six clicks turn your idea into a clean spec prompt. | Spec | No. It's all templates. |
| [groundwork](/howtovibe/toolkit/groundwork/) | A Claude Code plugin with 10 skills that interviews you and writes the professional kickoff docs and repo setup. | Plan and set up | Yes, it runs inside your agent. |
| [vibepatrol](/howtovibe/toolkit/vibepatrol/) | A command (`npx vibepatrol`) and GitHub Action that scans your code for leaked keys, open databases and similar mistakes. | Check | No. It runs offline. |

## One pipeline

```text
  idea
   │
   ▼
 specstarter ──► spec prompt (2 minutes, in the browser)
   │
   ▼
 groundwork ───► PRD, design, architecture, threat model, infra,
   │             roadmap, AGENTS.md, a set-up repo with CI
   ▼
 build ────────► you and your agent, one small task at a time
   │
   ▼
 vibepatrol ───► scan before every deploy, and on every push in CI
   │
   ▼
 ship ─────────► deploy, monitor, back up, keep it updated
```

The course sections line up with it: [Plan](/howtovibe/plan/why-plan/) and [Structure](/howtovibe/structure/folder-structure/) cover what specstarter and groundwork help with, [Prompting](/howtovibe/prompting/how-agents-read/) and [Agents](/howtovibe/agents/pick-your-tools/) cover the build, [Security](/howtovibe/security/the-big-ten/) covers what vibepatrol checks (and much it can't), and [Ship](/howtovibe/ship/where-to-host/) and [After launch](/howtovibe/after-launch/monitoring/) cover the rest. [The path](/howtovibe/start/the-path/) walks through the whole thing.

## Which should I use?

| Your situation | Use |
|---|---|
| You have an idea and want to start building in Lovable, Bolt, Cursor or Claude Code today. | specstarter, then build. Run vibepatrol before you share it. |
| It's a project you care about: a uni project, something with real users, a portfolio piece. | specstarter for the first draft, then groundwork for the full plan, then build, with vibepatrol in CI. |
| You use Claude Code (or Codex) and want the proper professional setup. | groundwork. specstarter is optional. |
| You already built something and want to know if it's safe. | vibepatrol now. Then `/groundwork-review` or `/groundwork-security` if you want a deeper look. |
| You're teaching a class. | All three. They're MIT licensed and you can fork and customise them. |

## Where they overlap (honestly)

The tools were built to fit together, but there are two places where they touch the same ground. Here's how to think about each.

### specstarter vs `/groundwork-brief`

Both help you pin down what you're building before you write code.

| | specstarter | `/groundwork-brief` |
|---|---|---|
| How | A form. You click through six steps with sensible defaults. | An interview. Your agent asks you questions one at a time and pushes back on scope. |
| Time | About two minutes. | Longer, depending on mode (Guided or Express). |
| AI | None. Runs in your browser, nothing leaves it. | Runs inside your agent and uses your normal usage. |
| Output | One spec prompt (plus an optional `AGENTS.md`) to paste into any AI tool. | `docs/product/PRD.md`: problem, personas, user stories with priorities, MVP and "not in v1", success metrics, risks. |
| Then | You start building. | groundwork carries on to design, stack, security, infra, scaffold and roadmap. |

They're not competitors. **Use specstarter's output as the input to groundwork.** Make the spec in two minutes, start groundwork, and when it asks what you're building, paste the spec (or save it as `SPEC.md` in the folder first and say so). groundwork's interview skips questions that earlier answers already settle, so a good spec means fewer questions and better defaults. You get the speed of the form and the depth of the interview.

If you'll never run groundwork (say you live in Lovable), specstarter on its own is still far better than a one-line prompt.

### `/groundwork-security` vs vibepatrol

Both are about security, at different times and in different ways.

| | `/groundwork-security` | vibepatrol |
|---|---|---|
| When | Before you build (day zero). | While and after you build. Every push. |
| What it looks at | Your plan: what data you store, who can do what, where money is at risk. | Your code: the actual files in your repo. |
| Output | `docs/security/THREAT-MODEL.md`: threats with fixes, who can read and write what, a secrets plan, spend caps, a baseline checklist. | A list of findings (VP001 to VP014) with what's wrong, why it matters and how to fix it. |
| Catches | Design mistakes, such as "any signed-in user can see every booking". | Implementation mistakes, such as a service role key in a browser file or a table with RLS off. |

One **plans** security, the other **checks** the code. A good plan doesn't stop your agent pasting a key into a component, and a clean scan doesn't mean your design is safe. You want both. groundwork's threat model recommends vibepatrol, and its scaffold phase adds vibepatrol to your CI for you.

Neither is a full security audit. If you handle payments, health data or anything sensitive, get a human expert to look.

## What they don't do

- None of them writes your app's features. That's you and your agent, following the plan. See [Small steps](/howtovibe/prompting/small-steps/).
- None of them deploys for you. See [Ship it](/howtovibe/ship/where-to-host/).
- vibepatrol doesn't check dependencies for known vulnerabilities. Use Dependabot and `npm audit`. See [Keep it updated](/howtovibe/after-launch/keep-it-updated/).

## See them used together

The tutorial builds one app, StudyBuddy, using all three in order: [specstarter](/howtovibe/tutorial/01-spec/), then [groundwork](/howtovibe/tutorial/02-plan/), then building, then [vibepatrol](/howtovibe/tutorial/07-secure/).

## Next

[specstarter](/howtovibe/toolkit/specstarter/)
