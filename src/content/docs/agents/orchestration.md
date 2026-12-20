---
title: Orchestration
description: How to combine several agents and models, with planner-builder-reviewer, git worktrees, second opinions and subagents.
sidebar:
  order: 4
---

Orchestration means getting more than one agent or model to work on your project in a planned way. It sounds advanced, but the useful patterns are simple. The rule that keeps it safe: **each agent gets its own small task and its own place to work**, and you stay the person who reviews and merges.

## Pattern 1: planner, builder, reviewer

Three jobs, ideally three fresh sessions. Fresh matters: a reviewer who watched the code being written is biased towards it.

```text
planner (big model)  ──▶  plan.md
builder (balanced)   ──▶  reads plan.md, makes ONE small change
reviewer (big, or a different family) ──▶  reads git diff, lists problems
you                  ──▶  read the review, decide, commit
```

1. **Plan.** Ask a big model to read the repo and write `docs/plan.md` for one task. You edit it.
2. **Build.** A new session: "Read AGENTS.md and docs/plan.md. Do step 1 only."
3. **Review.** Another new session (a different model if you can):

```md
Review the uncommitted changes (git diff) against docs/plan.md.
List bugs, missing checks, security problems, anything outside the plan.
Don't edit files.
```

4. **Decide.** You read both, send fixes back to the builder, run the checks, commit.

If you made a roadmap with [groundwork](/howtovibe/plan/plan-with-groundwork/), the plan step already exists: each roadmap task is one build-and-review round.

## Pattern 2: second-opinion review

The cheapest and most useful pattern. When the builder says it's done, paste the diff or ask a different model to review it. Models from different companies have different blind spots, so a second family finds things the first one misses. See [Models](/howtovibe/agents/models/) and the [review prompt](/howtovibe/prompting/prompt-library/).

## Pattern 3: parallel work with git worktrees

If you run two agents in the same folder, they will overwrite each other's edits. A **git worktree** is a second checkout of your repo in another folder, on its own branch, sharing the same history. Each agent gets its own.

```bash
# from your project folder, make a new folder + branch for task A
git worktree add ../myapp-search -b search-page

# and another for task B
git worktree add ../myapp-profile -b profile-page

git worktree list          # see them
```

Open one agent in each folder. When a branch is done, review and merge it as normal (see [Git workflow](/howtovibe/structure/git-workflow/)), then clean up:

```bash
git worktree remove ../myapp-search
```

Claude Code can do this for you: `claude --worktree feature-name` starts a session in its own worktree. T3 Code can give each thread its own worktree too (see [T3 Code](/howtovibe/agents/t3code/)).

**Pick tasks that touch different files.** Two agents editing the same file will cause merge conflicts (git can't combine two edits to the same lines on its own). Two or three parallel tasks is plenty; you are the bottleneck because you have to review each one.

## Pattern 4: subagents

A subagent is a helper the main agent starts for one job, with its own separate context window. It does the reading or searching and sends back a short summary, so your main conversation stays clean. In Claude Code you can just ask:

```text
use a subagent to find every place we check if a user is logged in,
and report back a list of files
```

You can also define your own subagents with their own instructions and tools. See the [subagents docs](https://code.claude.com/docs/en/sub-agents). Good jobs for them: searching a big codebase, reading logs, running a review. Bad jobs: anything you need to steer step by step.

## Keep it under control

- **One owner per file.** Never let two agents edit the same file at once.
- **Small tasks.** Orchestration multiplies mistakes as well as speed. Keep to [small steps](/howtovibe/prompting/small-steps/).
- **Shared rules.** Put project rules in `AGENTS.md` so every agent starts from the same page (see [AGENTS.md and CLAUDE.md](/howtovibe/structure/agents-md/)).
- **Watch the spend.** Three agents burn three times the allowance. See [Costs and limits](/howtovibe/agents/costs-and-limits/).
- **Tests are the referee.** When agents disagree, the test suite decides (see [Tests and checks](/howtovibe/structure/tests-and-checks/)).

:::tip
Start with pattern 2 only. Add worktrees when you have two genuinely independent tasks. Most beginners never need more.
:::

## Check yourself

- You can explain why a reviewer should be a fresh session.
- You made one worktree, ran an agent in it and merged the branch.
- You never have two agents editing the same file.

## Next

[Skills, MCP and plugins](/howtovibe/agents/skills-mcp-plugins/)
