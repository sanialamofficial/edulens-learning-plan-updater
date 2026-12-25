import { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import {
  INITIAL_PLAN_STEPS,
  INITIAL_STUDENT_PROFILE,
  SAMPLE_SCENARIOS,
} from './data/mockData';
import { LifeScenario, PlanStep, PlanUpdateResult } from './types/learningPlan';
import { buildUpdatedPlan, pickReplacementStep } from './utils/planEngine';
import { StepTracker } from './components/StepTracker';
import { StudentProfileCard } from './components/StudentProfileCard';
import { LifeUpdateForm } from './components/LifeUpdateForm';
import { PlanComparison } from './components/PlanComparison';

export function App() {
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [weeklyHours, setWeeklyHours] = useState(INITIAL_STUDENT_PROFILE.defaultWeeklyHours);
  const [error, setError] = useState<string | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const [currentSteps, setCurrentSteps] = useState<PlanStep[]>(INITIAL_PLAN_STEPS);
  const [updateResult, setUpdateResult] = useState<PlanUpdateResult | null>(null);
  const [pinnedIds, setPinnedIds] = useState<Set<string>>(() => new Set());
  const [skippedIds, setSkippedIds] = useState<Set<string>>(() => new Set());
  const [viewMode, setViewMode] = useState<'updated' | 'compare'>('updated');
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentStage: 1 | 2 | 3 | 4 =
    pinnedIds.size > 0 || skippedIds.size > 0
      ? 4
      : updateResult
      ? 3
      : selectedScenarioId || note.trim().length > 0
      ? 2
      : 1;

  const handleSelectScenario = (scenario: LifeScenario) => {
    setSelectedScenarioId(scenario.id);
    setNote(scenario.note);
    setWeeklyHours(scenario.suggestedHours);
    setError(null);
    setFeedbackMessage(null);
  };

  const handleNoteChange = (value: string) => {
    setNote(value);
    if (selectedScenarioId) {
      const activeScenario = SAMPLE_SCENARIOS.find((s) => s.id === selectedScenarioId);
      if (activeScenario && activeScenario.note !== value) {
        setSelectedScenarioId(null);
      }
    }
    if (error && value.trim().length > 0) {
      setError(null);
    }
  };

  const handleSubmitUpdate = () => {
    if (!note.trim()) {
      setError('Pick a sample scenario or type a short note about what changed first.');
      return;
    }

    setError(null);
    setFeedbackMessage(null);
    setIsUpdating(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      const previousBaseline = updateResult ? currentSteps : INITIAL_PLAN_STEPS;
      const result = buildUpdatedPlan(
        previousBaseline,
        {
          scenarioId: selectedScenarioId,
          note: note.trim(),
          weeklyHours,
        },
        pinnedIds
      );
      setCurrentSteps(result.steps);
      setUpdateResult(result);
      setViewMode('compare');
      setIsUpdating(false);
    }, 450);
  };

  const handleTogglePin = (stepId: string) => {
    setPinnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(stepId)) {
        next.delete(stepId);
        setFeedbackMessage('Step unpinned. Future life updates can adjust or replace it.');
      } else {
        next.add(stepId);
        setFeedbackMessage('Step pinned. It will stay locked the next time you update your plan.');
      }
      return next;
    });
  };

  const handleSkipStep = (stepId: string) => {
    if (pinnedIds.has(stepId)) {
      setFeedbackMessage('Unpin this step first if you want to skip it.');
      return;
    }

    const currentIds = new Set(currentSteps.map((s) => s.id));
    const replacement = pickReplacementStep(currentIds, skippedIds);

    if (!replacement) {
      setFeedbackMessage('No more backup suggestions left. Reset the plan to start fresh.');
      return;
    }

    const nextSkipped = new Set(skippedIds);
    nextSkipped.add(stepId);
    setSkippedIds(nextSkipped);

    const skippedTitle = currentSteps.find((s) => s.id === stepId)?.title;
    setCurrentSteps((prev) =>
      prev.map((step) =>
        step.id === stepId
          ? {
              ...replacement,
              replacedTitle: skippedTitle,
              status: 'new',
            }
          : step
      )
    );
    setFeedbackMessage(`Skipped "${skippedTitle}" and swapped in "${replacement.title}".`);
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setSelectedScenarioId(null);
    setNote('');
    setWeeklyHours(INITIAL_STUDENT_PROFILE.defaultWeeklyHours);
    setError(null);
    setIsUpdating(false);
    setCurrentSteps(INITIAL_PLAN_STEPS);
    setUpdateResult(null);
    setPinnedIds(new Set());
    setSkippedIds(new Set());
    setViewMode('updated');
    setFeedbackMessage('Returned to your original starting plan.');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                EduLens Route Planner
              </h1>
              <p className="text-xs text-slate-500">
                Adaptive learning plans that adjust when life changes
              </p>
            </div>
          </div>
          <span className="hidden rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 sm:inline-flex">
            Demo • Mock Data Only
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <StepTracker currentStage={currentStage} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <StudentProfileCard profile={INITIAL_STUDENT_PROFILE} weeklyHours={weeklyHours} />
            <LifeUpdateForm
              scenarios={SAMPLE_SCENARIOS}
              selectedScenarioId={selectedScenarioId}
              note={note}
              weeklyHours={weeklyHours}
              error={error}
              isUpdating={isUpdating}
              hasUpdatedPlan={Boolean(updateResult)}
              onSelectScenario={handleSelectScenario}
              onNoteChange={handleNoteChange}
              onWeeklyHoursChange={setWeeklyHours}
              onSubmit={handleSubmitUpdate}
              onReset={handleReset}
            />
          </div>

          <div className="lg:col-span-8">
            <PlanComparison
              currentSteps={currentSteps}
              updateResult={updateResult}
              pinnedIds={pinnedIds}
              isUpdating={isUpdating}
              viewMode={viewMode}
              feedbackMessage={feedbackMessage}
              onViewModeChange={setViewMode}
              onTogglePin={handleTogglePin}
              onSkip={handleSkipStep}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
