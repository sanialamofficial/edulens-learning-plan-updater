import { LifeScenario, PlanStep, StudentProfile } from '../types/learningPlan';

export const INITIAL_STUDENT_PROFILE: StudentProfile = {
  name: 'Amina Rahman',
  program: 'B.Sc. in Computer Science',
  year: '3rd Year',
  careerGoal: 'Frontend Software Engineer',
  defaultWeeklyHours: 12,
  skills: ['HTML & CSS', 'JavaScript', 'React', 'Git'],
  interests: ['UI Engineering', 'EdTech Products', 'Design Systems'],
  pastProjects: ['Campus Event Board', 'Personal Study Timer'],
};

export const INITIAL_PLAN_STEPS: PlanStep[] = [
  {
    id: 'ts-fundamentals',
    title: 'TypeScript Patterns for React Apps',
    summary: 'Practice strict props, discriminated unions, and typed custom hooks.',
    category: 'Core Skill',
    estimatedHours: 4,
    difficulty: 'Intermediate',
    status: 'unchanged',
  },
  {
    id: 'accessible-ui',
    title: 'Build an Accessible Component Mini-Kit',
    summary: 'Create reusable modal, button, and form controls with keyboard support.',
    category: 'Hands-on Project',
    estimatedHours: 5,
    difficulty: 'Intermediate',
    status: 'unchanged',
  },
  {
    id: 'portfolio-review',
    title: 'Ship Case Study & Resume Bullet Audit',
    summary: 'Turn your Study Timer project into a short, metric-backed portfolio story.',
    category: 'Career Prep',
    estimatedHours: 3,
    difficulty: 'Focused',
    status: 'unchanged',
  },
];

export const SAMPLE_SCENARIOS: LifeScenario[] = [
  {
    id: 'robotics',
    label: 'Discovered Robotics',
    shortTag: 'New interest',
    note: 'I joined the campus robotics club and realized I love combining hardware dashboards with web UIs.',
    suggestedHours: 10,
    keywords: ['robotics', 'hardware', 'arduino', 'embedded', 'sensor', 'iot'],
  },
  {
    id: 'exam-crunch',
    label: 'Busy Exam Week',
    shortTag: 'Less time',
    note: 'Midterms start next week, so I only have about 6 focused hours and need lighter review steps.',
    suggestedHours: 6,
    keywords: ['exam', 'midterm', 'busy', 'less time', 'crunch', 'finals', 'job'],
  },
  {
    id: 'backend-pivot',
    label: 'Full-Stack Internship Goal',
    shortTag: 'Career shift',
    note: 'I got invited to interview for a full-stack internship that expects REST APIs and SQL basics.',
    suggestedHours: 14,
    keywords: ['backend', 'full-stack', 'fullstack', 'api', 'sql', 'database', 'interview'],
  },
];

export const ALTERNATE_BACKUP_STEPS: PlanStep[] = [
  {
    id: 'testing-basics',
    title: 'Write First Vitest Component Tests',
    summary: 'Cover user interactions and empty states on one existing React form.',
    category: 'Core Skill',
    estimatedHours: 3,
    difficulty: 'Intermediate',
    status: 'new',
    changeReason: 'Added as a practical replacement after you skipped a previous step.',
  },
  {
    id: 'web-perf',
    title: 'Lighthouse & Mobile Responsiveness Check',
    summary: 'Audit layout shifts, tap targets, and bundle size on a 375px screen.',
    category: 'Hands-on Project',
    estimatedHours: 2,
    difficulty: 'Beginner',
    status: 'new',
    changeReason: 'Added as a quick, high-impact alternative that fits your weekly pace.',
  },
  {
    id: 'system-walkthrough',
    title: '10-Minute Project Architecture Walkthrough',
    summary: 'Record a brief explanation of state flow and trade-offs for interviews.',
    category: 'Career Prep',
    estimatedHours: 2,
    difficulty: 'Focused',
    status: 'new',
    changeReason: 'Added to keep your interview storytelling sharp after skipping a step.',
  },
];
