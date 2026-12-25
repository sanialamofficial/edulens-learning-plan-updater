import { Clock, Compass, FolderGit2, GraduationCap, Sparkles } from 'lucide-react';
import { StudentProfile } from '../types/learningPlan';

interface StudentProfileCardProps {
  profile: StudentProfile;
  weeklyHours: number;
}

export function StudentProfileCard({ profile, weeklyHours }: StudentProfileCardProps) {
  return (
    <section
      aria-label="Student profile"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            {profile.year}
          </span>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">{profile.name}</h2>
          <p className="text-sm text-slate-600">{profile.program}</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
          <Clock className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
          <span>{weeklyHours} hrs/wk</span>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-slate-50 p-3">
        <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-slate-500">
          <Compass className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
          Career Goal
        </p>
        <p className="mt-1 text-sm font-medium text-slate-900">{profile.careerGoal}</p>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <p className="text-xs font-medium text-slate-500">Current Skills</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="flex items-center gap-1 text-xs font-medium text-slate-500">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
            Interests
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="flex items-center gap-1 text-xs font-medium text-slate-500">
            <FolderGit2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            Past Projects
          </p>
          <ul className="mt-1 space-y-1 text-xs text-slate-600">
            {profile.pastProjects.map((project) => (
              <li key={project} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" aria-hidden="true" />
                {project}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
