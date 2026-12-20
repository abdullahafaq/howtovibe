---
title: "Step 2: plan it with groundwork"
description: Turn the StudyBuddy spec into a PRD, design, architecture, threat model, infra plan and roadmap with the groundwork plugin, then review what it wrote.
sidebar:
  order: 2
---

You have a spec. A spec says **what**. Before any code you also need **how**: which screens, what data, who may see what, what can go wrong, where it runs, and in what order to build it. In this step you let [groundwork](/howtovibe/toolkit/groundwork/) interview you and write all of that as plain Markdown files in your repo.

## Why bother

Without a plan, every new agent session re-invents the design. Session one stores times in local time, session two in UTC, session three adds a second database "because it was easier". A written plan is the memory the agent does not have. [Why plan](/howtovibe/plan/why-plan/) and [PRD, design and architecture](/howtovibe/plan/prd-design-architecture/) explain each document.

## 1. Install groundwork

groundwork is a [Claude Code](https://code.claude.com/docs) plugin. Start Claude Code inside your `studybuddy` folder:

```bash
cd studybuddy
claude
```

Then, inside Claude Code, run:

```text
/plugin install groundwork --marketplace abdullahafaq/groundwork
```

If that form is not accepted, use the two-step form from the groundwork README:

```text
/plugin marketplace add abdullahafaq/groundwork
/plugin install groundwork@groundwork
```

:::note[Not using Claude Code?]
groundwork is plain Markdown in the open Agent Skills format, so other agents can use it too. See [Works with other agents](https://github.com/abdullahafaq/groundwork#works-with-other-agents). The rest of this step assumes Claude Code.
:::

## 2. Run it

```text
/groundwork
```

Its first question is always the same: *what are you building and who is it for?* Answer from your spec, in your own words:

```text
Uni students book a library study pod (30 minutes to 2 hours) and open the
booking to people on the same course, who can join. One university for now.
Magic link sign-in with a university email. Next.js, Supabase and Vercel.
Not building: payments, chat, admin dashboard, recurring bookings, more
than one university. The full spec is in SPEC.md, please read it first.
```

Then it asks two setup questions. Choose:

| Question | Pick | Why |
|---|---|---|
| Explain level | **Beginner** | Jargon is explained the first time, and documents carry short "why pros do this" notes. |
| Mode | **Express** for your first run | It makes sensible assumptions and writes each one down under "Assumptions to check". Pick **Guided** instead if you want to approve every document as it is written. |

It will also ask things it cannot guess: which university and pods (make something up, like "six pods in the main library"), which licence (MIT is a fine default), and whether it may run the Next.js generator and install packages. Say **no** to the generator for now if it asks before the scaffold phase; step 3 does that on purpose.

:::caution[Say yes only to what you understand]
groundwork asks before it installs packages, runs `git init` or creates GitHub issues, and never pushes. Keep it that way. Read each question before you approve.
:::

## 3. What it writes

It works through seven phases and stops for your approval after each:

| Phase | You get | One-line meaning |
|---|---|---|
| 1 Brief | `docs/product/PRD.md` | Problem, users, user stories, and a "Not in v1" list |
| 2 Design | `docs/design/DESIGN.md` | Screens, flows, the data model, error messages |
| 3 Stack | `docs/architecture/ARCHITECTURE.md` and `adr/` | The stack, with the reason for each choice |
| 4 Security | `docs/security/THREAT-MODEL.md` | What can go wrong, plus the access rules in SQL |
| 5 Infra | `docs/infra/INFRA.md` | Environments, backups, costs, spend caps |
| 6 Scaffold | the app files, `AGENTS.md`, `CLAUDE.md` | Covered in [step 3](/howtovibe/tutorial/03-scaffold/) |
| 7 Roadmap | `docs/roadmap/ROADMAP.md` | Milestones and small tasks with "done when" boxes |

Everything is tracked in `docs/HANDBOOK.md`. If you close the chat halfway, run `/groundwork` again and it resumes from there.

Do phases 1 to 5 now. When it reaches the scaffold phase, you can continue straight on (the next step explains what it does) or stop and come back.

## 4. Read what it wrote

Your wording will differ from every example, and that is fine. Do not read everything. Spend 30 minutes on these:

1. **The "Not in v1" list in the PRD.** Is anything from your spec's "not building" list missing? Add it.
2. **The data model in the design.** You should see tables for profiles, pods (it may call them `rooms`), courses, enrolments and bookings. Whichever name it picked, keep it and use it consistently from now on. This tutorial uses the example's names: `rooms` for pods.
3. **The ADR about double booking.** The plan should say the database prevents overlaps with an *exclusion constraint*, not an "is it free?" check in app code. If it says otherwise, correct it now. See [ADR 0003 in the example](https://github.com/abdullahafaq/groundwork/blob/main/examples/studybuddy/docs/architecture/adr/0003-prevent-double-booking-with-exclusion-constraint.md).
4. **The threat model's access rules.** A table that lists, for each table, who can read, create, update and delete.
5. **"Assumptions to check" in the handbook.** Tick or correct each one. This is where a wrong guess (a wrong region, a wrong email domain) gets caught for free.

:::tip[Use a second opinion]
Run `/groundwork-review` and ask it to check the plan against your spec. A reviewer that did not write the plan finds different gaps. More on this in [Orchestration](/howtovibe/agents/orchestration/).
:::

## What you should have now

```text
studybuddy/
├── SPEC.md
└── docs/
    ├── HANDBOOK.md
    ├── product/PRD.md
    ├── design/DESIGN.md
    ├── architecture/ARCHITECTURE.md
    ├── architecture/adr/
    ├── security/THREAT-MODEL.md
    ├── infra/INFRA.md
    └── roadmap/ROADMAP.md
```

The roadmap's first tasks should look like "deploy a skeleton", "create the Supabase projects", "schema migration", "access rules migration" and "magic link sign-in". Steps 3 to 8 follow that same order.

## Check yourself

- [ ] `docs/HANDBOOK.md` shows phases 1 to 5 as done.
- [ ] The PRD's "Not in v1" list matches your spec.
- [ ] The design has a data model with profiles, pods, courses, enrolments and bookings.
- [ ] The architecture says one Next.js app, one Supabase project, and Vercel for hosting.
- [ ] The threat model has per-table access rules, not just "use RLS".
- [ ] You ticked or corrected every item under "Assumptions to check".

## Next

[Step 3: scaffold the app](/howtovibe/tutorial/03-scaffold/)
