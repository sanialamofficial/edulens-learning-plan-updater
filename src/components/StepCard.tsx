import { Clock, Pin, PinOff, SkipForward } from 'lucide-react';
import { PlanStep, StepStatus } from '../types/learningPlan';

interface StepCardProps {
  step: PlanStep;
  index: number;
  isPinned: boolean;
  isInteractive: boolean;
  onTogglePin?: (stepId: string) => void;
  onSkip?: (stepId: string) => void;
}

const STATUS_STYLES: Record<StepStatus, { label: string; className: string; borderClass: string }> = {
  unchanged: {
    label: 'Kept',
    className: 'bg-slate-100 text-slate-600',
    borderClass: 'border-slate-200',
  },
  adjusted: {
    label: 'Adjusted',
    className: 'bg-amber-100 text-amber-800',
    borderClass: 'border-amber-200 bg-amber-50/20',
  },
  replaced: {
    label: 'Replaced',
    className: 'bg-indigo-100 text-indigo-800',
    borderClass: 'border-indigo-300 bg-indigo-50/30',
  },
  new: {
    label: 'New Step',
    className: 'bg-emerald-100 text-emerald-800',
    borderClass: 'border-emerald-300 bg-emerald-50/30',
  },
};

export function StepCard({
  step,
  index,
  isPinned,
  isInteractive,
  onTogglePin,
  onSkip,
}: StepCardProps) {
  const statusStyle = STATUS_STYLES[step.status];

  return (
    <article
      className={`rounded-2xl border bg-white p-4 transition-all ${statusStyle.borderClass} ${
        isPinned ? 'ring-2 ring-indigo-500/40' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            {index + 1}
          </span>
          <span className="text-xs font-medium text-slate-500">{step.category}</span>
          {step.status !== 'unchanged' && (
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${statusStyle.className}`}>
              {statusStyle.label}
            </span>
          )}
          {isPinned && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2 py-0.5 text-[11px] font-semibold text-white">
              <Pin className="h-3 w-3" aria-hidden="true" />
              Pinned
            </span>
          )}
        </div>

        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
          <Clock className="h-3 w-3 text-slate-500" aria-hidden="true" />
          {step.estimatedHours}h
        </span>
      </div>

      <h3 className="mt-2.5 text-sm font-semibold text-slate-900 sm:text-base">{step.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">{step.summary}</p>

      {step.replacedTitle && (
        <p className="mt-2 text-xs text-slate-500">
          Previously: <span className="line-through">{step.replacedTitle}</span>
        </p>
      )}

      {step.changeReason && (
        <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700 border border-slate-200/70">
          <span className="font-semibold text-slate-900">Why: </span>
          {step.changeReason}
        </div>
      )}

      {isInteractive && onTogglePin && onSkip && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
          <span className="text-[11px] font-medium text-slate-400">
            Level: {step.difficulty}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onTogglePin(step.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                isPinned
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {isPinned ? (
                <>
                  <PinOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Unpin
                </>
              ) : (
                <>
                  <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                  Keep / Pin
                </>
              )}
            </button>

            <button
              type="button"
              disabled={isPinned}
              onClick={() => onSkip(step.id)}
              title={isPinned ? 'Unpin this step before skipping it' : 'Skip and swap for another step'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
              Skip
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
