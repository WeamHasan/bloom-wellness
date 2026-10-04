---
tags:
  - programming
  - chat
related:
  - "[[_002 Programming Moc]]"
  - "[[ai moc]]"
date: 2026-09-10T06:37:00
---


# My Developer Profile
*A living document about me as a developer — updated continuously as I learn*

---

## Who I Am

I'm learning to become a job-ready fullstack developer. I have foundational
knowledge across the full stack but consider it not yet solid in any area. My
goal is not just to build working apps but to deeply understand every decision
I make along the way — I want real knowledge, not just the ability to copy-paste
code that works.

---

## My Tech Stack

**Currently comfortable with:**
- HTML, CSS, JavaScript
- TypeScript (learning — using it but not yet deep)
- React (functional components, hooks — fundamentals solid)
- Tailwind CSS (can use it, but design intuition is a gap — see below)
- Node.js, Express.js
- MongoDB (basics)
- PostgreSQL (basics, improving through Prisma)
- Next.js App Router (actively learning — just completed a full project)

**Tools and libraries I've used in real projects:**
- Prisma 7 (PostgreSQL ORM — learned through a full project including all v7 breaking changes)
- Auth.js v5 / NextAuth (authentication — learned through a full project)
- Zustand v5 (client-side state management — cart store with persist middleware)
- bcryptjs (password hashing)
- Neon (cloud PostgreSQL hosting)
- Vercel (deployment — just deployed first project)
- Git / GitHub (atomic commits, branch management)

---

## Completed Projects

### ShopNext — Full-Stack E-Commerce Store
**Live URL:** https://shopnext-five.vercel.app/ *(make public in Vercel settings)*
**Repository:** on GitHub
**Stack:** Next.js 16, TypeScript, Tailwind CSS, PostgreSQL, Prisma 7, Auth.js v5,
Zustand, Neon, Vercel

**What it includes:**
- Products listing and detail pages with dynamic routing
- User authentication (signup, login, logout, JWT sessions)
- Protected routes with role-based access control
- Shopping cart with localStorage persistence via Zustand
- Full checkout flow with order creation in PostgreSQL
- Order history and order confirmation pages
- Admin dashboard with product CRUD, order visibility, and stats
- Deployed to Vercel with Neon PostgreSQL

**Honest self-assessment of this project:**
A significant portion of the styling and some of the code was copied and then
studied rather than written from scratch. The architectural understanding is
genuine — I can explain every decision — but I need more projects to build the
muscle memory to write these patterns independently without a reference.

---

## My Learning Style

**What works well for me:**
- Understanding the *why* before the *how* — I retain concepts much better
  when I understand the reasoning behind a decision, not just the syntax
- Attempting things myself before being given solutions — even failed attempts
  teach me something about my mental model
- Small atomic steps with verifiable outcomes — one task at a time, confirm it
  works, then move on
- Being challenged with thinking questions before writing code
- Having concepts connected to things I already know
- Pushing back when something doesn't make sense — I don't accept explanations
  that feel wrong, and this has saved significant debugging time
- Searching official documentation for rapidly-changing tools rather than
  trusting AI guesses or tutorials (learned this the hard way with Prisma 7)

**What doesn't work well for me:**
- Being given large blocks of code to implement all at once
- Explanations that skip the "why" and go straight to "here's the syntax"
- Tutorials that use outdated versions of tools (Next.js 15 tutorial when using
  Next.js 16, for example)
- Copy-pasting styling without understanding — I've done this and it leaves gaps
- Long periods away from the project (took a 3-week break mid-project and needed
  full re-orientation)

**How I prefer AI assistants to interact with me:**
- Always explain why before how
- Ask me to attempt tasks before giving solutions
- Keep steps small and atomic with clear verifiable outcomes
- Use the six-dimension Tailwind checklist for styling (layout → sizing →
  spacing → typography → visual decoration → interactivity) and ask me to
  attempt first, then review dimension by dimension
- Be honest about uncertainty — search official docs for tools released in the
  last 12 months rather than guessing
- Use TypeScript errors as teaching moments, not just things to silence
- Prefer TypeScript code examples over JavaScript
- Commit frequently with messages following "If applied, this commit will..."
- Connect new concepts to things I already understand
- Challenge me to think through problems before revealing answers

---

## My Strengths

These emerged clearly throughout the ShopNext project:

**Good instincts for database design.** I independently reasoned through entity
relationships, identified the need for the OrderItem junction table, and
understood why prices should be snapshotted at purchase time — all before being
told.

**Asking the right questions.** I consistently push back when something doesn't
make sense and ask for the reasoning behind decisions. This is one of the most
valuable developer habits and it comes naturally to me.

**Forward thinking.** I suggested creating a reusable Tailwind teaching skill
file before being prompted. I thought about context portability (how to switch
AI assistants mid-project) proactively. I noticed the SDLC gap and asked about
it. These show that I think beyond the immediate task.

**Growing independence.** By the end of the project I was building components
independently (login page, logout button) before being asked, which shows the
patterns are internalizing.

**Security mindset.** I naturally thought about edge cases like protecting
routes, validating user ownership of orders, and the risk of trusting client-
side cart prices.

---

## My Gaps

These are the areas that need deliberate practice — listed in order of how much
they currently limit my work:

### Gap 1 — Design and Styling Intuition (Most Urgent)
This is my biggest current gap. I understand Tailwind's syntax and the
six-dimension checklist intellectually, but I frequently copy-paste styling
rather than designing from first principles. The root cause is that I have
two separate deficits compounding each other:

1. I don't yet have strong design intuition — I'm not always sure what "good"
   looks like before I try to build it
2. I don't have enough Tailwind muscle memory — deciding which specific classes
   to use for a given design goal still requires conscious effort

**What this looks like in practice:** I can read and understand a styled
component. I can modify existing styling. But sitting in front of a blank
component and making confident design decisions from scratch is still difficult.

**How to close this gap:** UI cloning exercises (replicate real pages from
scratch), consistent application of the six-dimension checklist, studying
Refactoring UI by Adam Wathan and Steve Schoger.

### Gap 2 — Building Patterns Without a Reference
I've learned the patterns of fullstack Next.js development, but I learned them
with ShopNext as a scaffold. I need to prove to myself (and to interviewers) that
I can reproduce these patterns independently from memory and understanding. This
is a normal stage — you learn with a reference, then you practice without one.

**How to close this gap:** Build a second fullstack project from scratch using
the same stack but a different domain, without looking at ShopNext code.

### Gap 3 — TypeScript Type System Depth
I used TypeScript throughout ShopNext, but mostly reactively — adding types to
satisfy the compiler rather than designing types proactively. I know the basic
syntax well. What I'm missing is the deeper type system: generics, conditional
types, mapped types, utility types beyond `Omit` and `Partial`.

**What this looks like in practice:** I use `as string` casts more than I
should. I sometimes struggle to type complex function return values. I can read
advanced TypeScript but not always write it instinctively.

**How to close this gap:** TypeScript Deep Dive (free online), Programming
TypeScript by Boris Cherny, Matt Pocock's YouTube channel.

### Gap 4 — React State Management Depth
I've used `useState` and Zustand, but I haven't yet deeply understood the
React rendering model — when and why components re-render, what causes
unnecessary re-renders, and how to prevent them. This becomes more important
as applications grow.

**How to close this gap:** Build projects that are purely about client-side
interactivity (no database) to force deep engagement with state management.
Jack Herrington's YouTube channel is excellent for this.

### Gap 5 — CSS Fundamentals Depth
Because I've been using Tailwind since the start, I sometimes miss *why* a
layout works — I know the Tailwind class but not always the underlying CSS
property and behavior. This matters when Tailwind doesn't have a utility for
what I need.

**How to close this gap:** Kevin Powell's YouTube channel. Deliberately ask
"what CSS property does this Tailwind class map to?" for every new class I use.

---

## Knowledge Won the Hard Way

These are lessons learned through actual debugging pain — they stick better
than anything read in a tutorial:

**Prisma 7 breaking changes (November 2025):**
`new PrismaClient()` requires a driver adapter. Import from generated client
path, not `@prisma/client`. Seed config goes in `prisma.config.ts` migrations
object. `prisma generate` must be run explicitly. Most tutorials are for v5/v6
and will not work.

**Auth.js v5 breaking changes:**
Environment variable is `AUTH_SECRET` not `NEXTAUTH_SECRET`. Server-side
`signOut` comes from your own auth config, not `next-auth/react`. `redirect()`
throws internally — any `try/catch` must only catch `AuthError` and rethrow
everything else or the redirect gets swallowed silently.

**Next.js 16 breaking changes:**
`middleware.ts` renamed to `proxy.ts`. Old filename silently ignored. Export
must be named `export async function proxy(req)`. Do not import `auth()` in
proxy.ts — it loads Prisma + bcrypt on every request and causes 2+ GB RAM usage.
Use lightweight cookie existence check instead.

**General principle:** For any tool released in the last 12 months, go straight
to the official documentation. AI assistants, Stack Overflow, and blog posts
will give you outdated information. This lesson saved hours of debugging once
learned.

---

## Books I'm Studying

**Refactoring UI** by Adam Wathan and Steve Schoger — design intuition for
developers. Most directly relevant to my current biggest gap. The author created
Tailwind CSS, so every concept maps directly to classes I already know.

**Grokking Relational Database Design** by Qiang Hao and Michail Tsikerdekis —
formal database theory to match the practical experience from ShopNext. Includes
an e-commerce database design as the running example.

**Grokking Algorithms** by Aditya Bhargava — CS fundamentals. Big O notation,
data structures, sorting and searching algorithms. Foundational knowledge for
job interviews and performance discussions.

**Planned reading (in order):**
1. TypeScript Deep Dive (Basarat Ali Syed) — free online, fills TypeScript gap
2. Clean Code (Robert C. Martin) — fundamental shift in how to write code
3. Programming TypeScript (Boris Cherny) — deep TypeScript type system
4. Full Stack JavaScript Strategies (Milecia McGregor) — professional context,
   SDLC, team dynamics
5. The Pragmatic Programmer (Hunt and Thomas) — career and engineering mindset

---

## YouTube Channels Worth Watching

**For Next.js and TypeScript ecosystem:**
- Theo (t3.gg) — opinionated, modern TypeScript-first fullstack decisions
- Jack Herrington — advanced TypeScript, React patterns, state management
- Matt Pocock — TypeScript specialist, best TypeScript content on YouTube

**For building confidence and fundamentals:**
- Web Dev Simplified (Kyle Cook) — clearest explanations of core concepts
- The Net Ninja (Shaun Pelling) — patient step-by-step, good Next.js series

**For design and CSS:**
- Kevin Powell — best CSS educator on YouTube, essential for my CSS gap

**For ecosystem awareness:**
- Fireship — short, dense, entertaining. "100 seconds" series excellent for
  quickly understanding what a technology is and why it exists

**For project-building patterns:**
- JavaScript Mastery — polished complete projects, good for portfolio ideas

---

## Next Steps (Current Plan)

### Immediate — UI Cloning Sprint (1 week)
**Goal:** Close the design and styling gap through deliberate practice.
**Method:** Pick three real webpages from well-designed sites and replicate
them pixel-perfectly using only Next.js and Tailwind. No backend, no database,
no authentication. Pure structure and styling.
**Constraint:** Must use the six-dimension checklist for every component.
Must not copy CSS — must derive every class from understanding what the design
needs.
**Good targets:** Stripe homepage, Linear landing page, Vercel dashboard.

### After Cloning Sprint — Second Fullstack Project
**Goal:** Prove the ShopNext patterns are internalized, not just memorized.
**Method:** Build a complete fullstack app using the same stack (Next.js,
Prisma, Auth.js, Zustand) but a different domain, without looking at ShopNext.
**Constraint:** Write everything from understanding. If you can't remember how
to do something, reason through it before looking it up.
**Domain:** TBD — should be something personally interesting to push through
hard parts.

### Ongoing
- Update this document after every project and every significant learning moment
- Use this document as the starting context for every new AI chat
- Add new gaps as they're discovered, and mark gaps as closed when resolved

---

## How to Use This Document

Paste the contents of this file at the start of any new AI chat before asking
your first question. Include a brief description of what you want to work on.
For example:

*"Here's my developer profile. I want to do a Tailwind cloning exercise. Please
follow the teaching approach described in the document."*

Or:

*"Here's my developer profile. I'm starting a new fullstack project. Same stack
as ShopNext but a different domain. Please help me plan it."*

The AI assistant will have everything it needs to help you effectively without
you having to re-explain your background, your gaps, your learning style, or
your preferences.

Update this document regularly. Add projects as you complete them. Mark gaps as
closed when you feel genuinely confident in an area. Add new gaps as you
discover them. This document should reflect where you actually are, not where
you want to be.
