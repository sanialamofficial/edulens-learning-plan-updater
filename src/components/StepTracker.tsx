import { ArrowRight } from 'lucide-react';

interface StepTrackerProps {
  currentStage: 1 | 2 | 3 | 4;
}

const STAGES: { id: 1 | 2 | 3 | 4; label: string; caption: string }[] = [
  { id: 1, label: 'Starting Plan', caption: 'Profile & 3 steps' },
  { id: 2, label: 'Life Update', caption: 'Pick or type a change' },
  { id: 3, label: 'Updated Plan', caption: 'See what changed' },
  { id: 4, label: 'Student Choice', caption: 'Pin or skip steps' },
];

export function StepTracker({ currentStage }: StepTrackerProps) {
  return (
    <nav aria-label="Journey steps" className="w-full overflow-x-auto pb-1">
      <ol className="flex min-w-[540px] items-center justify-between gap-2">
        {STAGES.map((stage, idx) => {
          const isActive = stage.id === currentStage;
          const isComplete = stage.id < currentStage;

          return (
            <li key={stage.id} className="flex flex-1 items-center gap-2">
              <div
                className={`flex flex-1 items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors ${
                  isActive
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm'
                    : isComplete
                    ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900'
                    : 'border-slate-200 bg-white text-slate-500'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    isActive
                      ? 'bg-indigo-600 text-white'
                      : isComplete
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {stage.id}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold">{stage.label}</p>
                  <p className="truncate text-[11px] opacity-80">{stage.caption}</p>
                </div>
              </div>
              {idx < STAGES.length - 1 && (
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
