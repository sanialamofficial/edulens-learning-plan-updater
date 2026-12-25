# EduLens — Adaptive Student Learning Plan

A simple, single-page React + TypeScript + Tailwind CSS app built for the **EduLens Founding Internship Program** assessment. Just like Google Maps recalculates a route when a road closes, this page lets a student report a life change and clearly see what changed in their 3-step learning plan and why.

## Live Demo

- **Live Link:** `[Add your Vercel or Cloudflare Pages URL here]`

## What It Does

1. **Starting Plan:** Displays a fictional student profile (`Amina Rahman`), skills, interests, past projects, and 3 starting next steps.
2. **Life Update:** Choose one of 3 sample scenarios (*Discovered Robotics*, *Busy Exam Week*, *Full-Stack Internship Goal*) or type a custom note and adjust weekly study hours (4–20 hrs/week).
3. **Clear Before & After View:** Shows a side-by-side comparison after recalculation, tagging each step (`Adjusted`, `Replaced`, `New Step`, or `Kept`) with a short 1-line **Why** explanation.
4. **Student Control:** Let students **Keep / Pin** a step so future updates lock it in place, or **Skip** a step to swap in a backup suggestion. Handles empty input validation, loading states, and mobile screens.

## Run Locally (3 Commands)

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
│   ├── LifeUpdateForm.tsx       # Scenario buttons, note input, hours slider
│   ├── PlanComparison.tsx       # Before & After / single-plan toggle + skeleton loader
│   ├── StepCard.tsx             # Status badge, 1-line reason, Pin/Skip actions
│   ├── StepTracker.tsx          # 4-step progress strip
│   └── StudentProfileCard.tsx   # Student skills, interests, projects, goal
├── data/
│   └── mockData.ts              # Mock profile, starting steps, scenarios, backups
├── types/
│   └── learningPlan.ts          # Strict TypeScript types (no `any`)
├── utils/
│   └── planEngine.ts            # Deterministic plan updater & pin/skip logic
├── App.tsx
└── main.tsx
```

## AI Workflow

See [`AI_WORKFLOW.md`](./AI_WORKFLOW.md) for how AI tools were used while designing and building this project.

## Tech Stack

- React 18 + Vite
- TypeScript (strict mode)
- Tailwind CSS
- Lucide React icons
