import { useEffect, useState } from 'react';
import { curriculum, type PlanStation } from '../../data/curriculum';
import { loadProgress } from '../../lib/storage';
import type { Language } from '../../i18n/ui';
import useLang from '../../lib/useLang';

interface Props {
  course: string;
  currentStationId: string;
  currentLessonId: string;
}

function useProgress(course: string): string[] {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      setCompleted(loadProgress(course).completedLessons);
    };
    sync();
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [course]);

  return completed;
}

function LayersIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.5 2 8l10 5.5L22 8 12 2.5Z" />
      <path d="M2 12.5 12 18l10-5.5" />
      <path d="M2 17 12 22.5 22 17" />
    </svg>
  );
}

function ChevronIcon({
  open,
  className,
}: {
  open: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
        open ? 'rotate-90' : 'rotate-0 rtl:rotate-180'
      } ${className ?? ''}`}
    >
      <path d="M7.5 5l5 5-5 5" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M3.5 8.5l3 3 6-6.5" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
  );
}

function StationNode({
  station,
  course,
  currentStationId,
  currentLessonId,
  completed,
  lang,
}: {
  station: PlanStation;
  course: string;
  currentStationId: string;
  currentLessonId: string;
  completed: string[];
  lang: Language;
}) {
  const isActiveStation = station.id === currentStationId;
  const [open, setOpen] = useState(isActiveStation);

  useEffect(() => {
    if (isActiveStation) setOpen(true);
  }, [isActiveStation]);

  const doneCount = station.lessons.filter((l) =>
    completed.includes(l.id)
  ).length;
  const totalCount = station.lessons.length;
  const isStationDone = totalCount > 0 && doneCount === totalCount;
  const stationPct =
    totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="min-w-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`group flex w-full min-w-0 flex-col gap-1.5 rounded-xl px-2.5 py-2.5 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
          isActiveStation
            ? 'bg-brand-600 text-white shadow-sm dark:bg-brand-600'
            : 'text-ink-900 hover:bg-slate-100/80 dark:text-slate-100 dark:hover:bg-slate-800/80'
        }`}
      >
        <div className="flex w-full min-w-0 items-center gap-2">
          <ChevronIcon
            open={open}
            className={`h-3.5 w-3.5 ${
              isActiveStation
                ? 'text-white/85'
                : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
            }`}
          />
          <span
            aria-hidden="true"
            className="shrink-0 text-sm leading-none select-none"
          >
            {station.icon}
          </span>
          <span className="min-w-0 flex-1 break-words text-xs font-semibold leading-snug line-clamp-2">
            {lang === 'ar' ? station.title : station.titleEn}
          </span>
          <span
            dir="ltr"
            className={`inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
              isActiveStation
                ? isStationDone
                  ? 'bg-emerald-400/25 text-emerald-50'
                  : 'bg-white/20 text-white'
                : isStationDone
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-900/40 dark:text-emerald-300 dark:ring-emerald-700/50'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {isStationDone && <CheckIcon className="h-2.5 w-2.5 shrink-0" />}
            <span>
              {doneCount}/{totalCount}
            </span>
          </span>
        </div>

        {totalCount > 0 && (
          <div
            aria-hidden="true"
            className={`ms-5.5 h-1 overflow-hidden rounded-full ${
              isActiveStation
                ? 'bg-white/20'
                : 'bg-slate-200/80 dark:bg-slate-700/80'
            }`}
          >
            <div
              className={`h-full rounded-full transition-all duration-300 motion-reduce:transition-none ${
                isActiveStation
                  ? isStationDone
                    ? 'bg-emerald-300'
                    : 'bg-white/90'
                  : isStationDone
                    ? 'bg-emerald-500'
                    : 'bg-brand-500'
              }`}
              style={{ width: `${stationPct}%` }}
            />
          </div>
        )}
      </button>

      {open && (
        <ul className="ms-4 mt-1.5 space-y-0.5 border-s border-slate-200/90 ps-2.5 dark:border-slate-700/80">
          {station.lessons.map((lesson) => {
            const isCurrent = lesson.id === currentLessonId;
            const isDone = completed.includes(lesson.id);
            return (
              <li key={lesson.id} className="min-w-0">
                {lesson.status === 'live' ? (
                  <a
                    href={`/${course}/lessons/${lesson.id}/`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`group flex min-w-0 items-start gap-2 rounded-lg px-2.5 py-2 text-xs leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
                      isCurrent
                        ? 'bg-brand-50 font-semibold text-brand-800 ring-1 ring-brand-200/80 dark:bg-brand-900/40 dark:text-brand-200 dark:ring-brand-700/60'
                        : isDone
                          ? 'text-ink-900 hover:bg-emerald-50/70 dark:text-slate-200 dark:hover:bg-slate-800/80'
                          : 'text-ink-600 hover:bg-slate-100/70 hover:text-ink-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                    }`}
                  >
                    <span
                      dir="ltr"
                      className={`mt-0.5 shrink-0 font-bold tabular-nums text-[11px] ${
                        isCurrent
                          ? 'text-brand-700 dark:text-brand-300'
                          : isDone
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-400 group-hover:text-slate-600 dark:text-slate-500 dark:group-hover:text-slate-300'
                      }`}
                    >
                      {lesson.number}
                    </span>
                    <span className="min-w-0 flex-1 break-words leading-snug">
                      <span className={lang === 'en' ? 'block' : 'sr-only'}>
                        {lesson.titleEn}
                      </span>
                      <span className={lang === 'ar' ? 'block' : 'sr-only'}>
                        {lesson.title}
                      </span>
                    </span>
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center">
                      {isDone ? (
                        <span
                          aria-label={lang === 'ar' ? 'مكتمل' : 'Completed'}
                          className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400"
                        >
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                      ) : isCurrent ? (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400"
                        />
                      ) : null}
                    </span>
                  </a>
                ) : (
                  <div className="flex min-w-0 items-start gap-2 rounded-lg px-2.5 py-2 text-xs leading-snug text-slate-400 dark:text-slate-500">
                    <span
                      dir="ltr"
                      className="mt-0.5 shrink-0 text-[11px] font-semibold tabular-nums"
                    >
                      {lesson.number}
                    </span>
                    <span className="min-w-0 flex-1 break-words leading-snug">
                      <span className={lang === 'en' ? 'block' : 'sr-only'}>
                        {lesson.titleEn}
                      </span>
                      <span className={lang === 'ar' ? 'block' : 'sr-only'}>
                        {lesson.title}
                      </span>
                    </span>
                    <LockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300 dark:text-slate-600" />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function LessonSidebar({
  course,
  currentStationId,
  currentLessonId,
}: Props) {
  const completed = useProgress(course);
  const lang = useLang();
  const stations = curriculum.filter((s) => (s.courseId ?? 'cfm') === course);

  const allLessons = stations.flatMap((s) => s.lessons);
  const totalLessons = allLessons.length;
  const totalCompleted = allLessons.filter((l) =>
    completed.includes(l.id)
  ).length;
  const overallPct =
    totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  return (
    <nav
      aria-label={lang === 'ar' ? 'دروس الكورس' : 'Course lessons'}
      className="sticky top-24 h-fit max-h-[calc(100vh-8rem)] overflow-x-hidden overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900"
    >
      <div className="mb-3 space-y-2.5 border-b border-slate-100 px-1 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2 text-ink-900 dark:text-slate-100">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-900/40 dark:text-brand-400">
            <LayersIcon className="h-4 w-4" />
          </span>
          <h2 className="min-w-0 flex-1 text-sm font-bold leading-snug">
            <span className={lang === 'ar' ? 'block' : 'sr-only'}>
              المحطات والدروس
            </span>
            <span className={lang === 'en' ? 'block' : 'sr-only'}>
              Stations & Lessons
            </span>
          </h2>
        </div>

        <div className="rounded-xl bg-slate-50 px-2.5 py-2 dark:bg-slate-800/70">
          <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
            <span className="font-medium text-ink-600 dark:text-slate-300">
              {lang === 'ar' ? 'تقدم الكورس' : 'Course progress'}
            </span>
            <div dir="ltr" className="flex items-center gap-1.5 tabular-nums">
              <span className="font-semibold text-ink-900 dark:text-slate-200">
                {totalCompleted}/{totalLessons}
              </span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                {overallPct}%
              </span>
            </div>
          </div>
          <div
            role="progressbar"
            aria-label={
              lang === 'ar' ? 'نسبة إكمال الكورس' : 'Course completion'
            }
            aria-valuenow={overallPct}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out motion-reduce:transition-none ${
                overallPct === 100
                  ? 'bg-emerald-500'
                  : 'bg-gradient-to-l from-emerald-500 to-brand-500 ltr:bg-gradient-to-r'
              }`}
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-1">
        {stations.map((station) => (
          <StationNode
            key={station.id}
            station={station}
            course={course}
            currentStationId={currentStationId}
            currentLessonId={currentLessonId}
            completed={completed}
            lang={lang}
          />
        ))}
      </div>
    </nav>
  );
}
