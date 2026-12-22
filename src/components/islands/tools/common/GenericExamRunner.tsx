import { useEffect, useState } from 'react';
import useLang from '../../../../lib/useLang';
import { DIFFICULTY_EN } from '../../../../data/quiz/types';
import {
  loadProgress,
  saveProgress,
  recordMockExamScore,
} from '../../../../lib/storage';

export interface ExamOption {
  text: string;
  textEn?: string;
  isCorrect: boolean;
  explanation: string;
  explanationEn?: string;
}

export interface MatchingPair {
  left: string;
  leftEn?: string;
  right: string;
  rightEn?: string;
}

export interface ExamQuestion {
  id?: string;
  questionType?: 'single' | 'multi' | 'matching';
  selectCount?: number;
  matchingPairs?: MatchingPair[];
  matchingExplanation?: string;
  matchingExplanationEn?: string;
  scenario: string;
  scenarioEn?: string;
  question: string;
  questionEn?: string;
  difficulty: 'سهل' | 'متوسط' | 'صعب';
  options: ExamOption[];
  sectionId: number;
}

type ExamAnswer = number | number[] | Record<number, number>;

function isQuestionAnswered(
  q: ExamQuestion,
  ans: ExamAnswer | undefined
): boolean {
  if (ans === undefined) return false;
  if (q.questionType === 'multi') {
    const target = q.selectCount ?? q.options.filter((o) => o.isCorrect).length;
    return Array.isArray(ans) && ans.length === target;
  }
  if (q.questionType === 'matching') {
    const pairCount = q.matchingPairs?.length ?? 0;
    return (
      typeof ans === 'object' &&
      !Array.isArray(ans) &&
      pairCount > 0 &&
      Object.keys(ans).length === pairCount
    );
  }
  return typeof ans === 'number' && ans >= 0;
}

function isQuestionCorrect(
  q: ExamQuestion,
  ans: ExamAnswer | undefined
): boolean {
  if (ans === undefined) return false;
  if (q.questionType === 'multi') {
    if (!Array.isArray(ans)) return false;
    const correctIdxs = q.options
      .map((o, i) => (o.isCorrect ? i : -1))
      .filter((i) => i >= 0);
    return (
      ans.length === correctIdxs.length &&
      correctIdxs.every((ci) => ans.includes(ci))
    );
  }
  if (q.questionType === 'matching') {
    if (
      typeof ans !== 'object' ||
      Array.isArray(ans) ||
      !q.matchingPairs?.length
    ) {
      return false;
    }
    return q.matchingPairs.every((_, i) => ans[i] === i);
  }
  return (
    typeof ans === 'number' && ans >= 0 && Boolean(q.options[ans]?.isCorrect)
  );
}

function getShuffledRightIndices(q: ExamQuestion): number[] {
  const len = q.matchingPairs?.length ?? 0;
  const indices = Array.from({ length: len }, (_, i) => i);
  // Deterministic permutation derived from question text so pairs are never aligned 1:1
  let seed = 0;
  for (let i = 0; i < q.question.length; i++) {
    seed = (seed * 31 + q.question.charCodeAt(i)) >>> 0;
  }
  for (let i = len - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  if (len > 1 && indices.every((v, i) => v === i)) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  return indices;
}

export interface SectionMeta {
  id: number;
  name: string;
  nameEn: string;
}

export interface GenericExamRunnerProps {
  examCode: string; // e.g. "CFM", "CMRP", "CAMA"
  examTitle: string;
  examTitleEn: string;
  examDescription: string;
  examDescriptionEn: string;
  sectionLabel: string; // e.g. "المحطة", "المحور", "المجلد"
  sectionLabelEn: string; // e.g. "Station", "Pillar", "Volume"
  questions: ExamQuestion[];
  sections: SectionMeta[];
  countOptions?: number[];
  defaultCount?: number;
  secondsPerQuestion?: number;
  passThresholdPercent?: number;
  storageCourseId?: string;
}

export default function GenericExamRunner({
  examCode,
  examTitle,
  examTitleEn,
  examDescription,
  examDescriptionEn,
  sectionLabel,
  sectionLabelEn,
  questions,
  sections,
  countOptions = [10, 20, 50],
  defaultCount,
  secondsPerQuestion = 80,
  passThresholdPercent = 70,
  storageCourseId,
}: GenericExamRunnerProps) {
  const lang = useLang();
  const isEn = lang === 'en';

  const [count, setCount] = useState(defaultCount ?? countOptions[0]);
  const [stage, setStage] = useState<'setup' | 'running' | 'done'>('setup');
  const [items, setItems] = useState<ExamQuestion[]>([]);
  const [answers, setAnswers] = useState<ExamAnswer[]>([]);
  const [idx, setIdx] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // Timer loop
  useEffect(() => {
    if (stage !== 'running') return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [stage]);

  const start = (n: number) => {
    const picked = [...questions].sort(() => 0.5 - Math.random()).slice(0, n);
    setItems(picked);
    setAnswers(
      picked.map((q) =>
        q.questionType === 'multi'
          ? []
          : q.questionType === 'matching'
            ? {}
            : -1
      )
    );
    setIdx(0);
    setSeconds(0);
    setCount(n);
    setStage('running');
  };

  const totalSec = count * secondsPerQuestion;
  const left = Math.max(0, totalSec - seconds);
  const timedOut = stage === 'running' && seconds >= totalSec;

  useEffect(() => {
    if (timedOut) setStage('done');
  }, [timedOut]);

  const pick = (opt: number) =>
    setAnswers((a) =>
      a.map((v, i) => {
        if (i !== idx) return v;
        const currentQ = items[idx];
        if (currentQ?.questionType === 'multi') {
          const prev = Array.isArray(v) ? v : [];
          if (prev.includes(opt)) {
            return prev.filter((x) => x !== opt);
          }
          const maxSelect =
            currentQ.selectCount ??
            currentQ.options.filter((o) => o.isCorrect).length;
          if (prev.length >= maxSelect) {
            return [...prev.slice(1), opt];
          }
          return [...prev, opt];
        }
        return opt;
      })
    );

  const pickMatch = (leftIdx: number, rightIdx: number) =>
    setAnswers((a) =>
      a.map((v, i) => {
        if (i !== idx) return v;
        const prev = typeof v === 'object' && !Array.isArray(v) ? v : {};
        if (rightIdx < 0) {
          const next = { ...prev };
          delete next[leftIdx];
          return next;
        }
        return { ...prev, [leftIdx]: rightIdx };
      })
    );

  const answered = items.filter((q, i) =>
    isQuestionAnswered(q, answers[i])
  ).length;

  const score = items.reduce(
    (acc, q, i) => acc + (isQuestionCorrect(q, answers[i]) ? 1 : 0),
    0
  );
  const pct = count ? Math.round((score / count) * 100) : 0;
  const pass = pct >= passThresholdPercent;

  // Breakdown by section
  const sectionBreakdown = sections
    .map((sec) => {
      const qs = items
        .map((q, i) => ({ q, i }))
        .filter(({ q }) => q.sectionId === sec.id);
      const ok = qs.filter(({ q, i }) =>
        isQuestionCorrect(q, answers[i])
      ).length;
      return {
        id: sec.id,
        name: sec.name,
        nameEn: sec.nameEn,
        ok,
        total: qs.length,
        pct: qs.length ? Math.round((ok / qs.length) * 100) : 0,
      };
    })
    .filter((s) => s.total > 0 || stage === 'setup');

  const weakest = sectionBreakdown
    .filter((s) => s.total > 0)
    .sort((a, b) => a.pct - b.pct)[0];

  // Save exam results when finished
  useEffect(() => {
    if (stage === 'done' && storageCourseId) {
      try {
        const current = loadProgress(storageCourseId);
        const breakdown: Record<string, number> = {};
        sectionBreakdown.forEach((s) => {
          breakdown[String(s.id)] = s.pct;
        });
        const updated = recordMockExamScore(current, pct, breakdown, pass);
        saveProgress(updated, storageCourseId);
      } catch {}
    }
  }, [stage, storageCourseId, pct, pass]);

  // Keyboard navigation during exam
  useEffect(() => {
    if (stage !== 'running') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;

      const key = e.key.toUpperCase();
      let optIdx = -1;
      if (key === '1' || key === 'A') optIdx = 0;
      else if (key === '2' || key === 'B') optIdx = 1;
      else if (key === '3' || key === 'C') optIdx = 2;
      else if (key === '4' || key === 'D') optIdx = 3;

      if (
        optIdx >= 0 &&
        items[idx] &&
        items[idx].questionType !== 'matching' &&
        optIdx < items[idx].options.length
      ) {
        e.preventDefault();
        pick(optIdx);
      } else if (e.key === 'ArrowLeft' || e.key === 'Enter') {
        if (idx < count - 1) {
          e.preventDefault();
          setIdx((i) => i + 1);
        }
      } else if (e.key === 'ArrowRight') {
        if (idx > 0) {
          e.preventDefault();
          setIdx((i) => i - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stage, idx, count, items]);

  const fmtTime = (s: number) => {
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    if (hrs > 0) {
      return isEn ? `${hrs}h ${mins}m` : `${hrs}س ${mins}د`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Stage 1: Setup
  if (stage === 'setup') {
    return (
      <div className="card mt-6 overflow-hidden dark:border-slate-700/80 dark:bg-slate-850">
        <div className="border-b border-slate-200 bg-brand-50/80 px-5 py-3 text-sm font-semibold text-brand-900 dark:border-slate-700 dark:bg-brand-950/40 dark:text-brand-300">
          📝{' '}
          {isEn
            ? `${examTitleEn} — Choose questions count & start`
            : `${examTitle} — اختر عدد الأسئلة وابدأ`}
        </div>
        <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-ink-600 dark:text-slate-300">
            {isEn ? examDescriptionEn : examDescription}
          </p>

          <div className="grid gap-1.5 text-xs">
            {sections.map((sec) => {
              const secCount = questions.filter(
                (q) => q.sectionId === sec.id
              ).length;
              return (
                <div
                  key={sec.id}
                  className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5 dark:bg-slate-800/60"
                >
                  <span className="font-semibold text-ink-700 dark:text-slate-300">
                    {isEn
                      ? `${sectionLabelEn} ${sec.id}: ${sec.nameEn}`
                      : `${sectionLabel} ${sec.id}: ${sec.name}`}
                  </span>
                  <span
                    dir="ltr"
                    className="font-mono text-ink-500 dark:text-slate-400"
                  >
                    {secCount} {isEn ? 'questions' : 'سؤال'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            {countOptions.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => start(n)}
                className="cursor-pointer rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
              >
                {n === questions.length
                  ? isEn
                    ? `Full simulation (${n})`
                    : `المحاكاة الكاملة (${n})`
                  : isEn
                    ? `${n} questions`
                    : `${n} سؤالاً`}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Stage 2: Done (Report & Mistakes Review)
  if (stage === 'done') {
    return (
      <div className="card mt-6 overflow-hidden dark:border-slate-700/80 dark:bg-slate-850">
        <div className="border-b border-slate-200 bg-brand-50/80 px-5 py-3 text-sm font-semibold text-brand-900 dark:border-slate-700 dark:bg-brand-950/40 dark:text-brand-300">
          📋{' '}
          {isEn
            ? `${examCode} Simulation Report — Diagnosis`
            : `تقرير محاكي ${examCode} — التشخيص والنتائج`}
        </div>
        <div className="space-y-4 p-5">
          <div
            className={`rounded-xl p-4 text-center ${
              pass
                ? 'bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-300'
                : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
            }`}
          >
            <p className="text-3xl font-bold">{pct}%</p>
            <p className="mt-1 text-sm font-semibold">
              {score} {isEn ? 'of' : 'من'} {count}
            </p>
            <p className="mt-1 text-sm">
              {pass
                ? isEn
                  ? 'Excellent — You are on track for certification!'
                  : 'ممتاز — وتيرة النجاح في متناولك وجاهزيتك ممتازة!'
                : isEn
                  ? `Review your weakest section (${weakest ? weakest.nameEn : ''}) then retry`
                  : `راجع أضعف قسم (${weakest ? weakest.name : ''}) ثم أعد المحاكاة`}
            </p>
          </div>

          <div className="grid gap-1.5 sm:grid-cols-2">
            {sectionBreakdown.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 text-sm dark:bg-slate-800/60"
              >
                <span className="font-semibold text-ink-700 dark:text-slate-300">
                  {isEn
                    ? `${sectionLabelEn} ${s.id}: ${s.nameEn}`
                    : `${sectionLabel} ${s.id}: ${s.name}`}
                </span>
                <span
                  dir="ltr"
                  className="font-mono text-xs text-ink-500 dark:text-slate-400"
                >
                  {s.ok}/{s.total} ({s.pct}%)
                </span>
              </div>
            ))}
          </div>

          <div>
            <p className="mb-2 text-sm font-bold text-ink-700 dark:text-slate-200">
              {isEn
                ? 'Review wrong and skipped questions:'
                : 'مراجعة الأسئلة غير الموفقة والمتخطاة:'}
            </p>
            {items.map((q, i) =>
              !isQuestionCorrect(q, answers[i]) ? (
                <details
                  key={i}
                  className="mb-2 rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-sm dark:border-rose-900/40 dark:bg-rose-950/20"
                >
                  <summary className="cursor-pointer font-semibold text-rose-800 dark:text-rose-300">
                    {!isQuestionAnswered(q, answers[i])
                      ? isEn
                        ? 'Skipped — '
                        : 'لم تُجب — '
                      : null}
                    {isEn ? (q.questionEn ?? q.question) : q.question}
                  </summary>
                  <p className="mt-1.5 whitespace-pre-line text-xs text-ink-600 dark:text-slate-400">
                    {isEn ? (q.scenarioEn ?? q.scenario) : q.scenario}
                  </p>
                  {q.questionType === 'matching' && q.matchingPairs ? (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs font-bold text-teal-700 dark:text-teal-400">
                        {isEn ? 'Correct Matches:' : 'المطابقة الصحيحة:'}
                      </p>
                      <ul className="list-disc space-y-0.5 ps-5 text-xs text-ink-700 dark:text-slate-300">
                        {q.matchingPairs.map((pair, pi) => (
                          <li key={pi}>
                            <span className="font-semibold">
                              {isEn ? (pair.leftEn ?? pair.left) : pair.left}
                            </span>{' '}
                            →{' '}
                            <span>
                              {isEn ? (pair.rightEn ?? pair.right) : pair.right}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {(q.matchingExplanation || q.matchingExplanationEn) && (
                        <p className="mt-1 text-xs text-ink-500 dark:text-slate-400">
                          {isEn
                            ? (q.matchingExplanationEn ?? q.matchingExplanation)
                            : q.matchingExplanation}
                        </p>
                      )}
                    </div>
                  ) : q.questionType === 'multi' ? (
                    <div className="mt-2 space-y-1">
                      <p className="text-xs font-bold text-teal-700 dark:text-teal-400">
                        {isEn ? 'Correct Answers:' : 'الإجابات الصحيحة:'}
                      </p>
                      <ul className="list-disc space-y-1 ps-5 text-xs">
                        {q.options
                          .filter((o) => o.isCorrect)
                          .map((o, oi) => (
                            <li key={oi}>
                              <span className="font-semibold text-teal-700 dark:text-teal-400">
                                {isEn ? (o.textEn ?? o.text) : o.text}
                              </span>
                              <span className="block text-ink-500 dark:text-slate-400">
                                {isEn
                                  ? (o.explanationEn ?? o.explanation)
                                  : o.explanation}
                              </span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  ) : (
                    <>
                      <p className="mt-1.5 text-xs font-bold text-teal-700 dark:text-teal-400">
                        {isEn ? 'Correct Answer: ' : 'الإجابة الصحيحة: '}
                        {isEn
                          ? (q.options.find((o) => o.isCorrect)?.textEn ??
                            q.options.find((o) => o.isCorrect)?.text)
                          : q.options.find((o) => o.isCorrect)?.text}
                      </p>
                      <p className="mt-1 text-xs text-ink-500 dark:text-slate-400">
                        {isEn
                          ? (q.options.find((o) => o.isCorrect)
                              ?.explanationEn ??
                            q.options.find((o) => o.isCorrect)?.explanation)
                          : q.options.find((o) => o.isCorrect)?.explanation}
                      </p>
                    </>
                  )}
                </details>
              ) : null
            )}
          </div>

          <button
            type="button"
            onClick={() => setStage('setup')}
            className="cursor-pointer rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            {isEn ? 'Retry simulation' : 'إعادة المحاكاة'}
          </button>
        </div>
      </div>
    );
  }

  // Stage 3: Running Exam
  const q = items[idx];
  const currentSec = sections.find((s) => s.id === q.sectionId);

  return (
    <div className="card mt-6 overflow-hidden dark:border-slate-700/80 dark:bg-slate-850">
      <div className="border-b border-slate-200 bg-brand-50/80 px-5 py-3 text-sm font-semibold text-brand-900 dark:border-slate-700 dark:bg-brand-950/40 dark:text-brand-300">
        🏆{' '}
        {isEn
          ? `${examCode} Mock — Question ${idx + 1} of ${count}`
          : `محاكي ${examCode} — سؤال ${idx + 1} من ${count}`}
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between rounded-lg bg-ink-900 px-4 py-2 text-sm text-white">
          <span className="font-semibold text-teal-300">
            {isEn ? `Timer: ${fmtTime(left)}` : `المؤقت: ${fmtTime(left)}`}
          </span>
          <span className="text-xs opacity-80">
            {answered}/{count} {isEn ? 'answered' : 'مُجاب'}
          </span>
          <button
            type="button"
            onClick={() => setStage('done')}
            disabled={answered < count}
            className="cursor-pointer rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isEn ? 'Finish review' : 'إنهاء المراجعة'}
          </button>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full bg-teal-500 transition-all"
            style={{ width: `${(answered / count) * 100}%` }}
          />
        </div>

        <div>
          <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">
            {currentSec
              ? isEn
                ? `${sectionLabelEn} ${currentSec.id}: ${currentSec.nameEn}`
                : `${sectionLabel} ${currentSec.id}: ${currentSec.name}`
              : ''}{' '}
            • {isEn ? DIFFICULTY_EN[q.difficulty] : q.difficulty}
          </p>
          <p className="mt-1 whitespace-pre-line text-sm italic text-ink-500 dark:text-slate-400">
            {isEn ? (q.scenarioEn ?? q.scenario) : q.scenario}
          </p>
          <p className="mt-1 text-base font-bold text-ink-900 dark:text-white">
            {isEn ? (q.questionEn ?? q.question) : q.question}
          </p>
          {q.questionType === 'multi' && (
            <p className="mt-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
              {isEn
                ? `Select ${q.selectCount ?? q.options.filter((o) => o.isCorrect).length} options (${Array.isArray(answers[idx]) ? answers[idx].length : 0}/${q.selectCount ?? q.options.filter((o) => o.isCorrect).length} selected)`
                : `اختر ${q.selectCount ?? q.options.filter((o) => o.isCorrect).length} إجابات (${Array.isArray(answers[idx]) ? answers[idx].length : 0}/${q.selectCount ?? q.options.filter((o) => o.isCorrect).length} محدد)`}
            </p>
          )}
          {q.questionType === 'matching' && (
            <p className="mt-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
              {isEn
                ? 'Match each item on the left with its corresponding option:'
                : 'طابق كل عنصر بالوصف أو الإجراء المقابل له:'}
            </p>
          )}
        </div>

        {q.questionType === 'matching' && q.matchingPairs ? (
          <div className="space-y-2.5">
            {q.matchingPairs.map((pair, li) => {
              const currentMap =
                typeof answers[idx] === 'object' && !Array.isArray(answers[idx])
                  ? (answers[idx] as Record<number, number>)
                  : {};
              const selectedRight = currentMap[li];
              const rightOrder = getShuffledRightIndices(q);
              return (
                <div
                  key={li}
                  className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700 dark:bg-slate-800"
                >
                  <span className="text-sm font-semibold text-ink-800 dark:text-slate-100">
                    {isEn ? (pair.leftEn ?? pair.left) : pair.left}
                  </span>
                  <select
                    value={
                      selectedRight !== undefined ? String(selectedRight) : ''
                    }
                    onChange={(e) => {
                      const val = e.target.value;
                      pickMatch(li, val === '' ? -1 : Number(val));
                    }}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-ink-800 focus:border-brand-500 focus:outline-none sm:max-w-[55%] dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="">
                      {isEn ? '— Select match —' : '— اختر المطابق —'}
                    </option>
                    {rightOrder.map((ri) => {
                      const targetPair = q.matchingPairs![ri];
                      return (
                        <option key={ri} value={ri}>
                          {isEn
                            ? (targetPair.rightEn ?? targetPair.right)
                            : targetPair.right}
                        </option>
                      );
                    })}
                  </select>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2">
            {q.options.map((o, oi) => {
              const isSelected =
                q.questionType === 'multi'
                  ? Array.isArray(answers[idx]) &&
                    (answers[idx] as number[]).includes(oi)
                  : answers[idx] === oi;
              return (
                <button
                  key={oi}
                  type="button"
                  onClick={() => pick(oi)}
                  className={`w-full cursor-pointer rounded-xl border px-4 py-2.5 text-right text-sm transition ${
                    isSelected
                      ? 'border-brand-500 bg-brand-50 font-semibold text-brand-900 dark:border-brand-500 dark:bg-brand-950/40 dark:text-brand-200'
                      : 'border-slate-200 bg-white text-ink-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-750'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        isSelected
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {q.questionType === 'multi'
                        ? isSelected
                          ? '✓'
                          : String.fromCharCode(65 + oi)
                        : String.fromCharCode(65 + oi)}
                    </span>
                    <span className="flex-1 text-right">
                      {isEn ? (o.textEn ?? o.text) : o.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((i) => i - 1)}
            className="cursor-pointer rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-ink-700 hover:bg-slate-300 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
          >
            {isEn ? '← Previous' : '→ السابق'}
          </button>
          {idx < count - 1 ? (
            <button
              type="button"
              onClick={() => setIdx((i) => i + 1)}
              className="cursor-pointer rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
            >
              {isEn ? 'Next →' : '← التالي'}
            </button>
          ) : (
            <button
              type="button"
              disabled={answered < count}
              onClick={() => setStage('done')}
              className="cursor-pointer rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {isEn ? 'Finish & see result' : 'إنهاء وعرض النتيجة'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
