import { Columns2, Info, ListChecks, Route } from 'lucide-react';
import { PlanStep, PlanUpdateResult } from '../types/learningPlan';
import { StepCard } from './StepCard';

interface PlanComparisonProps {
  currentSteps: PlanStep[];
  updateResult: PlanUpdateResult | null;
  pinnedIds: Set<string>;
  isUpdating: boolean;
  viewMode: 'updated' | 'compare';
  feedbackMessage: string | null;
  onViewModeChange: (mode: 'updated' | 'compare') => void;
  onTogglePin: (stepId: string) => void;
  onSkip: (stepId: string) => void;
}

export function PlanComparison({
  currentSteps,
  updateResult,
  pinnedIds,
  isUpdating,
  viewMode,
  feedbackMessage,
  onViewModeChange,
  onTogglePin,
  onSkip,
}: PlanComparisonProps) {
  const totalHours = currentSteps.reduce((sum, step) => sum + step.estimatedHours, 0);

  return (
    <section
      aria-label="Learning plan"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4 text-indigo-600" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-900">
              {updateResult ? updateResult.headline : 'Your Starting 3-Step Plan'}
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {updateResult
              ? updateResult.explanation
              : 'Here is your current route. Trigger a Life Update on the left to watch your plan adapt with clear reasons.'}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700">
            Total: {totalHours}h
          </span>
          {updateResult && (
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => onViewModeChange('updated')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'updated'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <ListChecks className="h-3.5 w-3.5" aria-hidden="true" />
                Plan
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('compare')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'compare'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                Before & After
              </button>
            </div>
          )}
        </div>
      </div>

      {feedbackMessage && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-xs font-medium text-indigo-800"
        >
          <Info className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {isUpdating ? (
        <div className="mt-5 space-y-3" aria-busy="true" aria-label="Updating plan">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="animate-pulse rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="h-4 w-24 rounded bg-slate-200" />
              <div className="mt-3 h-5 w-2/3 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-full rounded bg-slate-200" />
              <div className="mt-3 h-8 w-full rounded-lg bg-slate-200/70" />
            </div>
          ))}
        </div>
      ) : viewMode === 'compare' && updateResult ? (
        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-3.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Before Update
            </p>
            {updateResult.previousSteps.map((step, index) => (
              <StepCard
                key={`prev-${step.id}`}
                step={{ ...step, status: 'unchanged', changeReason: undefined, replacedTitle: undefined }}
                index={index}
                isPinned={false}
                isInteractive={false}
              />
            ))}
          </div>

          <div className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/30 p-3.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                After Update
              </p>
              <span className="text-[11px] font-medium text-indigo-600">
                Updated {updateResult.appliedAtLabel}
              </span>
            </div>
            {currentSteps.map((step, index) => (
              <StepCard
                key={`next-${step.id}`}
                step={step}
                index={index}
                isPinned={pinnedIds.has(step.id)}
                isInteractive={true}
                onTogglePin={onTogglePin}
                onSkip={onSkip}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {currentSteps.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              isPinned={pinnedIds.has(step.id)}
              isInteractive={true}
              onTogglePin={onTogglePin}
              onSkip={onSkip}
            />
          ))}
        </div>
      )}
    </section>
  );
}
