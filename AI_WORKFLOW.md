# AI Workflow Reflection

> **Note before submitting:** The EduLens assessment asks you to write this file in **your own honest words** (do not paste an AI-written essay). Replace the bracketed prompts below with your real thoughts, actual prompts you typed, and what you personally changed or decided.

## 1. Why did you use AI?
Which parts of this task did you ask AI to help with, and which parts did you choose to design or decide on your own? Tell us why.

- **What I asked AI to help with:** [e.g., scaffolding the React/TypeScript types, drafting the rule-based mock planner logic, and checking Tailwind responsive spacing.]
- **What I decided / designed myself:** [e.g., choosing the 4-step flow, deciding that a side-by-side Before & After toggle is clearer than replacing cards silently, and writing the pin/skip rules.]
- **Why I split it this way:** [Write 2–3 sentences in your own words.]

## 2. How did you use AI to think through the problem?
Share 2–3 real examples (including actual prompts you typed) showing how you used AI to brainstorm UI ideas, plan your React state, or solve tricky bugs. Also share at least one AI suggestion you disagreed with or rewrote, and explain why.

### Example 1: [Topic, e.g., State shape or UX layout]
- **Prompt I typed:** `[Paste your actual prompt here]`
- **What AI suggested:** [Brief summary]
- **How it helped / what I kept:** [Brief note]

### Example 2: [Topic, e.g., Edge case or bug]
- **Prompt I typed:** `[Paste your actual prompt here]`
- **What AI suggested:** [Brief summary]
- **How it helped / what I kept:** [Brief note]

### Something I disagreed with or rewrote
- **What AI suggested:** [e.g., adding extra tabs, a heavy animation library, or letting a pinned step get overwritten during updates]
- **Why I changed it:** [Explain the practical reason in your own words.]

## 3. How will you go forward from here?
Imagine you join EduLens next week and we connect your page to a real backend for thousands of students. What would break or feel slow first, and what 2–3 improvements would you build next?

- **What would break or feel slow first:**
  1. [e.g., `planEngine.ts` uses keyword matching in the browser — real free-text student updates need an API endpoint with caching, rate limiting, and fallback error handling.]
  2. [e.g., refreshing the page loses pinned/skipped state because everything lives in React state instead of a database or URL/local persistence.]
- **2–3 realistic next improvements I would build:**
  1. [e.g., Persist plans and user choices via a backend API with optimistic UI and proper retry/error states.]
  2. [e.g., Store plan update history (versioned snapshots) so students can undo a route change or compare older weeks.]
  3. [e.g., Add unit tests for the plan diff logic and edge cases (all steps pinned, empty backups, slow network responses).]
