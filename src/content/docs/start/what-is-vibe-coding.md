---
title: What vibe coding really is
description: An honest look at vibe coding, where it works, where it breaks, and the engineer mindset that makes it work.
sidebar:
  order: 2
---

"Vibe coding" means building software by describing what you want to an AI and letting it write the code. The term was coined by Andrej Karpathy in early 2025 for a relaxed style where you "give in to the vibes" and barely read the code. It caught on because it works surprisingly well, right up until it doesn't.

This page is the honest version: what it is good at, where it falls over, and the small change in mindset that fixes most of the problems.

## What it looks like

You open a tool like Claude Code, Cursor, Codex or Lovable and type something like:

```text
Make me an app where students can make study groups for a module and join sessions.
```

A minute later you have pages, buttons and maybe a database. It runs. That first moment is real, and it is a big deal: things that took a team weeks a few years ago now take an afternoon.

## Where it works well

| Job | Why AI is good at it |
| --- | --- |
| Prototypes and demos | Speed matters more than polish |
| Standard pages: forms, lists, dashboards | Thousands of examples exist, so the AI has seen it all before |
| Boilerplate: config, setup, repetitive code | Boring for you, easy for the AI |
| Explaining code and errors | It reads faster than you and can explain in plain words |
| Small, clear, well-described changes | The less it has to guess, the better it does |

## Where it breaks

The trouble starts when the project gets bigger than one chat. These are the patterns I see again and again:

- **The 70% wall.** The app is mostly done, but every fix breaks something else. Nobody, including the AI, understands the whole thing any more.
- **Drift.** The AI forgets earlier decisions. You get two ways of doing sign-in, three button styles and a database table nobody uses.
- **Overbuilding.** You asked for a study group app and got payments, an admin panel and dark mode. More code means more bugs.
- **Silent security holes.** The code works, so nobody looks. Meanwhile your API key is in the browser, or your database lets anyone read every row. See [the big ten](/howtovibe/security/the-big-ten/).
- **No way back.** Without git, a bad change can wipe out a day of working code with no undo.
- **Surprise bills.** A leaked key or a loop that calls an AI model thousands of times can cost real money overnight.

None of these are coding problems. They are planning, structure and checking problems. That is good news, because those are learnable.

## The engineer mindset

You do not need to become a full-time programmer. You need to borrow a few habits from one. Think of yourself as the **lead engineer** and the AI as a fast, keen junior who never gets tired but also never asks enough questions.

| Vibe coder habit | Engineer habit |
| --- | --- |
| "Build me an app" | Write a short spec: who it is for, which pages, what data, what is out of scope |
| One giant prompt | Many small steps, each one checked |
| Accept whatever comes back | Read the diff (the list of changed lines) before you keep it |
| Save nothing until it works | Commit to git after every small working step |
| Hope it is secure | Keep secrets out of the code and scan before you ship |
| Deploy and forget | Watch for errors, back up data, cap your spending |

The AI does most of the typing. You do the deciding and the checking. That split is what this whole course teaches.

:::note
"Proper" does not mean slow. A spec takes minutes with [specstarter](/howtovibe/plan/write-a-spec/). A git commit takes seconds. These habits save far more time than they cost, usually within the first week.
:::

## What changes when you work this way

- The AI gets clearer instructions, so its first attempt is better.
- You can review each change, because each change is small.
- When something breaks, you can roll back to the last good commit.
- When you come back after a week, the project still makes sense, because the plan is written down.
- When you ship, you are not quietly leaking keys or data.

## Check yourself

- [ ] You can explain vibe coding in one sentence.
- [ ] You can name three ways it goes wrong on bigger projects.
- [ ] You understand the split: the AI types, you decide and check.

## Next

[The path from idea to running app](/howtovibe/start/the-path/)
