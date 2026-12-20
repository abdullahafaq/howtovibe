---
title: "Step 1: write the spec"
description: Turn the StudyBuddy idea into a clean build spec in six clicks with specstarter, and save it into a new project folder.
sidebar:
  order: 1
---

Every project in this course starts the same way: before any code, you write down what you are building, for whom, and what you are **not** building. In this step you do that for StudyBuddy with [specstarter](/howtovibe/toolkit/specstarter/), a free web app that asks six questions and writes the spec for you.

## Why bother

If you open an agent and type "build me a study room booking app", it has to guess everything: the pages, the data, the stack, how big v1 is. It guesses big. You get payments, an admin panel and a chat feature nobody asked for, and a project that falls over before it works. A spec is a short document that removes the guessing. [Why plan](/howtovibe/plan/why-plan/) has the longer version.

specstarter has no AI inside and sends nothing anywhere. It is templates running in your browser, so it costs nothing and you can use it as often as you like.

## 1. Make the project folder

Open a terminal and make an empty folder for the project. Everything in this tutorial lives here.

```bash
mkdir studybuddy
cd studybuddy
```

## 2. Click through the six steps

Open [abdullahafaq.github.io/specstarter](https://abdullahafaq.github.io/specstarter/). The spec preview on the right updates as you go. Make these choices:

| Step | Choose | Why |
|---|---|---|
| 1. What | **Marketplace or booking**. Description: "Uni students book a library study pod and open the booking to people on the same course, who can join them." | The booking type pre-fills sensible pages and data, and adds rules like "prevent double booking in the database". |
| 2. Who | Audience **Students**. Accounts: **One kind of user** (change it from "Several roles"). | Every student has the same powers. There are no sellers, admins or buyers in v1. |
| 3. Pages | Keep Home, Sign up and sign in, Browse listings, Booking flow, My bookings, Settings and Not found. Tick **Onboarding**. Untick Listing page, Create and edit form, Seller dashboard and Profile. | Fewer pages means a smaller v1 you can actually finish. |
| 4. Data | Keep User profile and Booking. Untick Category, Listing, Availability slot and Review. Add your own: **Pod** (a bookable study room: name, building, capacity), **Course** (code like CS201, title), **Enrolment** (which courses a student takes). | Naming the real things now means the agent designs the database once, not five times. |
| 5. Stack | **Next.js + Supabase** (it is already the suggestion for this type). | Boring, well known, and what the rest of this tutorial uses. |
| 6. Not building | Keep everything pre-ticked (payments, real-time chat, notifications, admin dashboard, social login, maps, native mobile app, AI features). Add your own: **Recurring bookings** and **More than one university**. Project name: **StudyBuddy**. | This list is the most useful part of the spec. It is what stops the agent overbuilding. |

The exact labels can shift a little as specstarter improves. If a label above is missing, pick the closest one.

## 3. Pick the target and download

Above the preview, set the target to **Claude Code** (or the tool you use). Then:

1. Click **Download .md**.
2. Move the file into your `studybuddy` folder and rename it `SPEC.md`.

```bash
mv ~/Downloads/StudyBuddy*.md ./SPEC.md
ls
```

You should see `SPEC.md`. The download name may differ slightly; use whatever the file is called.

:::tip[Do not paste it into an agent yet]
Normally you would paste the spec into your agent as the first message. In this tutorial you feed it to groundwork instead (step 2), which turns it into a full plan. If you ever want a quick project without groundwork, specstarter's **Download AGENTS.md** button gives you a ready rules file for the repo.
:::

## 4. Read what you got

Open `SPEC.md` and read it top to bottom. It takes five minutes. Look for these parts:

| Section | What to check |
|---|---|
| What we are building | One paragraph you would happily say out loud. |
| Pages | Only the pages you kept. |
| Data | Pod, Course, Enrolment, Booking and Profile, with fields and who owns each row. |
| Out of scope for v1 | Your full "Not building" list. |
| How to work | Asks the agent to plan first and build a walking skeleton before features. |
| Non-negotiables | Includes "prevent double booking in the database" and keeping secrets on the server. |

If something is wrong, go back to the site and change it. Your answers are saved in the browser, so nothing is lost.

## What you should have now

```text
studybuddy/
└── SPEC.md
```

That is all. One file. It already puts you ahead of most first projects, because it says what "done" means and what is off limits.

## Check yourself

- [ ] `SPEC.md` is in your `studybuddy` folder.
- [ ] It names five kinds of data: profile, pod, course, enrolment and booking.
- [ ] The "out of scope" list includes payments, chat, admin dashboard, recurring bookings and more than one university.
- [ ] It says double booking must be prevented in the database, not only in the page.
- [ ] You could explain to a friend what StudyBuddy v1 does and does not do.

## Next

[Step 2: plan it with groundwork](/howtovibe/tutorial/02-plan/)
