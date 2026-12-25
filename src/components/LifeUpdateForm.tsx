import { FormEvent } from 'react';
import { Loader2, RefreshCw, RotateCcw, Sparkles } from 'lucide-react';
import { LifeScenario } from '../types/learningPlan';

interface LifeUpdateFormProps {
  scenarios: LifeScenario[];
  selectedScenarioId: string | null;
  note: string;
  weeklyHours: number;
  error: string | null;
  isUpdating: boolean;
  hasUpdatedPlan: boolean;
  onSelectScenario: (scenario: LifeScenario) => void;
  onNoteChange: (value: string) => void;
  onWeeklyHoursChange: (hours: number) => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function LifeUpdateForm({
  scenarios,
  selectedScenarioId,
  note,
  weeklyHours,
  error,
  isUpdating,
  hasUpdatedPlan,
  onSelectScenario,
  onNoteChange,
  onWeeklyHoursChange,
  onSubmit,
  onReset,
}: LifeUpdateFormProps) {
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section
      aria-label="Life update form"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">What changed in your week?</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Pick a quick scenario or describe your update in one sentence.
          </p>
        </div>
        {hasUpdatedPlan && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
        {scenarios.map((scenario) => {
          const isSelected = selectedScenarioId === scenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onSelectScenario(scenario)}
              className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50'
              }`}
            >
              <span className="text-sm font-medium">{scenario.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {scenario.shortTag}
              </span>
            </button>
          );
        })}
      </div>

      <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="life-update-note" className="block text-xs font-medium text-slate-700">
            Your update note
          </label>
          <textarea
            id="life-update-note"
            rows={3}
            value={note}
            onChange={(event) => onNoteChange(event.target.value)}
            placeholder="e.g., I started a part-time job and now only have 8 hours a week..."
            className={`mt-1.5 w-full resize-none rounded-xl border px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors ${
              error
                ? 'border-rose-400 bg-rose-50/40'
                : 'border-slate-200 bg-slate-50/50 focus:border-indigo-500 focus:bg-white'
            }`}
          />
          {error && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
              {error}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="weekly-hours" className="font-medium text-slate-700">
              Weekly study time
            </label>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
              {weeklyHours} hrs / week
            </span>
          </div>
          <input
            id="weekly-hours"
            type="range"
            min={4}
            max={20}
            step={1}
            value={weeklyHours}
            onChange={(event) => onWeeklyHoursChange(Number(event.target.value))}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-indigo-600"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>4 hrs (Light)</span>
            <span>12 hrs (Steady)</span>
            <span>20 hrs (Intense)</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isUpdating}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isUpdating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Recalculating route...
            </>
          ) : hasUpdatedPlan ? (
            <>
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Update My Plan Again
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Update My Plan
            </>
          )}
        </button>
      </form>
    </section>
  );
}
