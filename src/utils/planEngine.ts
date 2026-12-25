import {
  ALTERNATE_BACKUP_STEPS,
  INITIAL_PLAN_STEPS,
  SAMPLE_SCENARIOS,
} from '../data/mockData';
import {
  LifeUpdateInput,
  PlanStep,
  PlanUpdateResult,
} from '../types/learningPlan';

function formatTimestamp(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function scaleHours(baseHours: number, weeklyHours: number): number {
  const ratio = weeklyHours / 12;
  const scaled = Math.round(baseHours * ratio);
  return Math.max(1, Math.min(8, scaled));
}

function detectIntent(input: LifeUpdateInput): 'robotics' | 'exam-crunch' | 'backend-pivot' | 'custom' {
  if (
    input.scenarioId === 'robotics' ||
    input.scenarioId === 'exam-crunch' ||
    input.scenarioId === 'backend-pivot'
  ) {
    return input.scenarioId;
  }

  const normalized = input.note.toLowerCase();
  for (const scenario of SAMPLE_SCENARIOS) {
    if (scenario.keywords.some((kw) => normalized.includes(kw))) {
      return scenario.id as 'robotics' | 'exam-crunch' | 'backend-pivot';
    }
  }

  return 'custom';
}

export function buildUpdatedPlan(
  previousSteps: PlanStep[],
  input: LifeUpdateInput,
  pinnedIds: Set<string>
): PlanUpdateResult {
  const intent = detectIntent(input);
  const hours = input.weeklyHours;

  let candidateSteps: PlanStep[] = [];
  let headline = 'Route recalculated for your update';
  let explanation = `Steps are balanced around ${hours} hrs/week and your latest note.`;

  if (intent === 'robotics') {
    headline = 'Shifted toward Robotics & Real-Time UIs';
    explanation = `Replaced generic UI exercises with telemetry and hardware-web steps tailored to ${hours} hrs/week.`;
    candidateSteps = [
      {
        id: 'ts-fundamentals',
        title: 'TypeScript Patterns for React Apps',
        summary: 'Practice strict props and typed payloads for live sensor data.',
        category: 'Core Skill',
        estimatedHours: scaleHours(4, hours),
        difficulty: 'Intermediate',
        status: 'adjusted',
        changeReason: 'Kept as your foundation, now focused on typing live sensor feeds.',
      },
      {
        id: 'robotics-dashboard',
        title: 'Build a Mock Robot Telemetry Dashboard',
        summary: 'Display battery, speed, and obstacle alerts from simulated JSON streams.',
        category: 'Hands-on Project',
        estimatedHours: scaleHours(5, hours),
        difficulty: 'Intermediate',
        status: 'replaced',
        replacedTitle: INITIAL_PLAN_STEPS[1].title,
        changeReason: 'Connects your React strengths directly to your new robotics club interest.',
      },
      {
        id: 'serial-web-explore',
        title: 'Intro to WebSocket & Hardware Bridge Basics',
        summary: 'Read a 30-min guide and diagram how a microcontroller talks to a browser.',
        category: 'Exploration',
        estimatedHours: scaleHours(3, hours),
        difficulty: 'Beginner',
        status: 'new',
        changeReason: 'Gives you a low-pressure bridge from frontend code to real robotics.',
      },
    ];
  } else if (intent === 'exam-crunch') {
    headline = 'Switched to a Light Exam-Week Pace';
    explanation = `Trimmed heavy builds so you stay on track in ${hours} hrs/week without burning out.`;
    candidateSteps = [
      {
        id: 'ts-flash-review',
        title: 'Short TypeScript Quick-Check Drills',
        summary: 'Review 30-minute bite-sized exercises on interfaces and generics.',
        category: 'Core Skill',
        estimatedHours: Math.max(1, Math.round(hours * 0.35)),
        difficulty: 'Beginner',
        status: 'adjusted',
        changeReason: 'Shortened into light review blocks to protect your midterm study time.',
      },
      {
        id: 'accessible-checklist',
        title: 'Accessibility Audit on One Existing Page',
        summary: 'Fix contrast, alt text, and tab order instead of building a new kit.',
        category: 'Hands-on Project',
        estimatedHours: Math.max(1, Math.round(hours * 0.4)),
        difficulty: 'Beginner',
        status: 'replaced',
        replacedTitle: INITIAL_PLAN_STEPS[1].title,
        changeReason: 'Swapped the full mini-kit build for a quick win you can finish in one sitting.',
      },
      {
        id: 'portfolio-review',
        title: '15-Minute Readme & Demo Link Polish',
        summary: 'Write a crisp 2-sentence summary so your momentum stays alive this week.',
        category: 'Career Prep',
        estimatedHours: Math.max(1, hours - Math.round(hours * 0.35) - Math.round(hours * 0.4)),
        difficulty: 'Focused',
        status: 'adjusted',
        changeReason: 'Scaled down to a quick polish task until exams wrap up.',
      },
    ];
  } else if (intent === 'backend-pivot') {
    headline = 'Adjusted for Full-Stack Interview Readiness';
    explanation = `Added practical API and SQL fundamentals aligned with your ${hours} hrs/week schedule.`;
    candidateSteps = [
      {
        id: 'ts-fundamentals',
        title: 'TypeScript for Shared Frontend/API Types',
        summary: 'Model API request/response contracts cleanly with strict typing.',
        category: 'Core Skill',
        estimatedHours: scaleHours(4, hours),
        difficulty: 'Intermediate',
        status: 'adjusted',
        changeReason: 'Refocused on API contracts so both sides of your interview feel familiar.',
      },
      {
        id: 'rest-api-crud',
        title: 'Connect a React UI to a REST CRUD API',
        summary: 'Handle loading, error states, and optimistic updates with clean fetch logic.',
        category: 'Hands-on Project',
        estimatedHours: scaleHours(5, hours),
        difficulty: 'Intermediate',
        status: 'replaced',
        replacedTitle: INITIAL_PLAN_STEPS[1].title,
        changeReason: 'Targets the full-stack interview requirement for real API integration.',
      },
      {
        id: 'sql-joins-sprint',
        title: 'SQL Queries & Joins Practice Sprint',
        summary: 'Solve 8 realistic student-data queries covering GROUP BY and JOINs.',
        category: 'Core Skill',
        estimatedHours: scaleHours(4, hours),
        difficulty: 'Focused',
        status: 'new',
        changeReason: 'Covers the database fundamentals requested by the internship team.',
      },
    ];
  } else {
    const trimmed = input.note.trim();
    const shortSnippet = trimmed.length > 52 ? `${trimmed.slice(0, 52)}...` : trimmed;
    headline = 'Plan adjusted to your custom update';
    explanation = `Re-paced your 3 steps around ${hours} hrs/week while factoring in "${shortSnippet}".`;
    candidateSteps = INITIAL_PLAN_STEPS.map((step, index) => {
      const nextHours = scaleHours(step.estimatedHours, hours);
      if (index === 1) {
        return {
          ...step,
          id: 'custom-focus-step',
          title: `Applied Focus: ${shortSnippet}`,
          summary: 'Turn your latest note into one small, testable mini-project this week.',
          estimatedHours: nextHours,
          status: 'replaced',
          replacedTitle: step.title,
          changeReason: 'Replaced this slot so your new priority gets hands-on practice right away.',
        };
      }
      const hoursChanged = nextHours !== step.estimatedHours;
      return {
        ...step,
        estimatedHours: nextHours,
        status: hoursChanged ? 'adjusted' : 'unchanged',
        changeReason: hoursChanged
          ? `Resized from ${step.estimatedHours}h to ${nextHours}h to match your ${hours} hrs/week pace.`
          : 'Kept as-is because it still strongly supports your career goal.',
      };
    });
  }

  // Respect any steps the student explicitly pinned.
  const mergedSteps = candidateSteps.map((nextStep, idx) => {
    const oldStep = previousSteps[idx];
    if (oldStep && pinnedIds.has(oldStep.id)) {
      return {
        ...oldStep,
        status: 'unchanged' as const,
        changeReason: 'Kept locked because you pinned this step.',
      };
    }
    return nextStep;
  });

  // Also ensure any pinned step from another slot stays present if it was displaced.
  for (const oldStep of previousSteps) {
    if (pinnedIds.has(oldStep.id) && !mergedSteps.some((s) => s.id === oldStep.id)) {
      const replaceableIndex = mergedSteps.findIndex((s) => !pinnedIds.has(s.id));
      if (replaceableIndex !== -1) {
        mergedSteps[replaceableIndex] = {
          ...oldStep,
          status: 'unchanged',
          changeReason: 'Kept locked because you pinned this step.',
        };
      }
    }
  }

  return {
    steps: mergedSteps,
    previousSteps,
    headline,
    explanation,
    activeWeeklyHours: hours,
    appliedAtLabel: formatTimestamp(),
  };
}

export function pickReplacementStep(currentIds: Set<string>, skippedIds: Set<string>): PlanStep | null {
  const match = ALTERNATE_BACKUP_STEPS.find(
    (candidate) => !currentIds.has(candidate.id) && !skippedIds.has(candidate.id)
  );
  return match ?? null;
}
