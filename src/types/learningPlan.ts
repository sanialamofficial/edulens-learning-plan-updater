export type StepStatus = 'unchanged' | 'new' | 'replaced' | 'adjusted';

export type StepCategory =
  | 'Core Skill'
  | 'Hands-on Project'
  | 'Career Prep'
  | 'Exploration';

export interface StudentProfile {
  name: string;
  program: string;
  year: string;
  careerGoal: string;
  defaultWeeklyHours: number;
  skills: string[];
  interests: string[];
  pastProjects: string[];
}

export interface PlanStep {
  id: string;
  title: string;
  summary: string;
  category: StepCategory;
  estimatedHours: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Focused';
  status: StepStatus;
  changeReason?: string;
  replacedTitle?: string;
}

export interface LifeScenario {
  id: string;
  label: string;
  shortTag: string;
  note: string;
  suggestedHours: number;
  keywords: string[];
}

export interface LifeUpdateInput {
  scenarioId: string | null;
  note: string;
  weeklyHours: number;
}

export interface PlanUpdateResult {
  steps: PlanStep[];
  previousSteps: PlanStep[];
  headline: string;
  explanation: string;
  activeWeeklyHours: number;
  appliedAtLabel: string;
}
