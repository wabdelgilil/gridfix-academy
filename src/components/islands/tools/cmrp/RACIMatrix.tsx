import { useState } from 'react';

type Role = 'pm' | 'ops' | 'ms' | 'plan' | 'craft';
type Letter = 'R' | 'A' | 'C' | 'I' | '-';

interface RACIMatrixProps {
  lang?: 'ar' | 'en';
}

interface RoleDef {
  id: Role;
  labelAr: string;
  labelEn: string;
}

interface TaskDef {
  id: string;
  taskAr: string;
  taskEn: string;
  descAr: string;
  descEn: string;
  standard: Record<Role, Letter>;
}

const ROLES: RoleDef[] = [
  { id: 'pm', labelAr: 'مدير المصنع', labelEn: 'Plant Mgr' },
  { id: 'ops', labelAr: 'مشرف التشغيل', labelEn: 'Ops Supv' },
  { id: 'ms', labelAr: 'مشرف الصيانة', labelEn: 'Maint Supv' },
  { id: 'plan', labelAr: 'مخطط الصيانة', labelEn: 'Planner' },
  { id: 'craft', labelAr: 'الفني الحرفي', labelEn: 'Technician' },
];

const TASKS: TaskDef[] = [
  {
    id: 't1',
    taskAr: 'اعتماد الجدول الأسبوعي للصيانة',
    taskEn: 'Weekly Maintenance Schedule Approval',
    descAr: 'الاتفاق النهائي على أوامر الشغل المجدولة ومواعيد تسليم المعدات.',
    descEn:
      'Final agreement on scheduled work orders and equipment handover windows.',
    standard: { pm: 'I', ops: 'A', ms: 'R', plan: 'C', craft: 'I' },
  },
  {
    id: 't2',
    taskAr: 'الموافقة على كسر الجدول للطوارئ',
    taskEn: 'Emergency Schedule-Break Authorization',
    descAr: 'الإذن بإيقاف عمل مجدول لإدخال مهمة طارئة حقيقية.',
    descEn:
      'Permission to interrupt scheduled work for a genuine emergency breakdown.',
    standard: { pm: 'C', ops: 'A', ms: 'R', plan: 'I', craft: 'I' },
  },
  {
    id: 't3',
    taskAr: 'إعداد حزمة العمل المخططة',
    taskEn: 'Job Package Planning & Kitting',
    descAr: 'كتابة الخطوات وحجز القطع وتحديد الرفع والسلامة.',
    descEn:
      'Authoring job steps, reserving spares, rigging, and safety permits.',
    standard: { pm: 'I', ops: 'I', ms: 'A', plan: 'R', craft: 'C' },
  },
  {
    id: 't4',
    taskAr: 'التنفيذ الميداني والإغلاق في CMMS',
    taskEn: 'Field Execution & CMMS Closure',
    descAr: 'تنفيذ العمل بأمان وتسجيل الساعات والقطع والملاحظات.',
    descEn:
      'Executing the job safely and logging labor hours, parts, and failure codes.',
    standard: { pm: 'I', ops: 'I', ms: 'A', plan: 'I', craft: 'R' },
  },
  {
    id: 't5',
    taskAr: 'قيادة تحليل الأسباب الجذرية (RCA)',
    taskEn: 'Leading Root Cause Analysis (RCA)',
    descAr: 'إدارة جلسة متعددة التخصصات لعطل حرج متكرر.',
    descEn:
      'Facilitating a cross-functional session for a recurring bad-actor asset.',
    standard: { pm: 'A', ops: 'C', ms: 'R', plan: 'C', craft: 'C' },
  },
];

const SEQUENCE: Letter[] = ['R', 'A', 'C', 'I', '-'];

function letterStyle(letter: Letter): string {
  if (letter === 'A')
    return 'border-rose-400 bg-rose-100 text-rose-900 dark:border-rose-500/60 dark:bg-rose-950/70 dark:text-rose-200';
  if (letter === 'R')
    return 'border-sky-400 bg-sky-100 text-sky-900 dark:border-sky-500/60 dark:bg-sky-950/70 dark:text-sky-200';
  if (letter === 'C')
    return 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-500/60 dark:bg-amber-950/70 dark:text-amber-200';
  if (letter === 'I')
    return 'border-emerald-400 bg-emerald-100 text-emerald-900 dark:border-emerald-500/60 dark:bg-emerald-950/70 dark:text-emerald-200';
  return 'border-slate-300 bg-[#FAF7F0] text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-500';
}

function buildInitialMatrix(): Record<string, Record<Role, Letter>> {
  const init: Record<string, Record<Role, Letter>> = {};
  TASKS.forEach((t) => {
    init[t.id] = { ...t.standard };
  });
  return init;
}

export default function RACIMatrix({ lang = 'ar' }: RACIMatrixProps) {
  const isAr = lang === 'ar';
  const [matrix, setMatrix] =
    useState<Record<string, Record<Role, Letter>>>(buildInitialMatrix);

  function cycle(taskId: string, role: Role) {
    setMatrix((prev) => {
      const current = prev[taskId][role];
      const next = SEQUENCE[(SEQUENCE.indexOf(current) + 1) % SEQUENCE.length];
      return { ...prev, [taskId]: { ...prev[taskId], [role]: next } };
    });
  }

  function reset() {
    setMatrix(buildInitialMatrix());
  }

  const validCount = TASKS.filter((t) => {
    const row = Object.values(matrix[t.id]);
    return row.filter((l) => l === 'A').length === 1 && row.includes('R');
  }).length;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مختبر مصفوفة RACI التفاعلية — اختبر الحوكمة على 5 عمليات حرجة'
            : 'Interactive RACI Governance Lab — Test 5 Critical Plant Processes'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {validCount} / {TASKS.length} Valid
        </span>
      </div>

      <div className="space-y-4 bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="grid grid-cols-2 gap-2 text-xs font-semibold sm:grid-cols-4">
          <div className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sky-900 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200">
            <span dir="ltr" className="font-mono font-black">
              R
            </span>{' '}
            {isAr ? '= المنفذ الميداني' : '= Responsible (Doer)'}
          </div>
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
            <span dir="ltr" className="font-mono font-black">
              A
            </span>{' '}
            {isAr ? '= المساءل (واحد فقط)' : '= Accountable (One Only)'}
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
            <span dir="ltr" className="font-mono font-black">
              C
            </span>{' '}
            {isAr ? '= المستشار قبل القرار' : '= Consulted (Two-Way)'}
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
            <span dir="ltr" className="font-mono font-black">
              I
            </span>{' '}
            {isAr ? '= المبلَّغ بعدها' : '= Informed (One-Way)'}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D4CEC0] bg-white dark:border-slate-700 dark:bg-slate-900">
          <table
            className={`w-full min-w-[660px] border-collapse text-xs ${
              isAr ? 'text-right' : 'text-left'
            }`}
          >
            <thead>
              <tr className="bg-[#E6E2D8]/80 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                <th className="min-w-48 p-3 font-bold">
                  {isAr ? 'المهمة / العملية' : 'Task / Process'}
                </th>
                {ROLES.map((r) => (
                  <th
                    key={r.id}
                    className={`min-w-20 p-2 text-center font-bold ${
                      isAr
                        ? 'border-r border-[#D4CEC0] dark:border-slate-700'
                        : 'border-l border-[#D4CEC0] dark:border-slate-700'
                    }`}
                  >
                    {isAr ? r.labelAr : r.labelEn}
                  </th>
                ))}
                <th
                  className={`min-w-36 p-2 text-center font-bold ${
                    isAr
                      ? 'border-r border-[#D4CEC0] dark:border-slate-700'
                      : 'border-l border-[#D4CEC0] dark:border-slate-700'
                  }`}
                >
                  {isAr ? 'فحص الحوكمة' : 'Governance Check'}
                </th>
              </tr>
            </thead>
            <tbody>
              {TASKS.map((t) => {
                const row = matrix[t.id];
                const aCount = Object.values(row).filter(
                  (l) => l === 'A'
                ).length;
                const hasR = Object.values(row).includes('R');
                const valid = aCount === 1 && hasR;
                return (
                  <tr
                    key={t.id}
                    className="border-t border-[#E6E2D8] dark:border-slate-800"
                  >
                    <td className="p-3">
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        {isAr ? t.taskAr : t.taskEn}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        {isAr ? t.descAr : t.descEn}
                      </div>
                    </td>
                    {ROLES.map((r) => (
                      <td
                        key={r.id}
                        className={`p-2 text-center ${
                          isAr
                            ? 'border-r border-[#E6E2D8] dark:border-slate-800'
                            : 'border-l border-[#E6E2D8] dark:border-slate-800'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => cycle(t.id, r.id)}
                          aria-label={
                            isAr
                              ? `${t.taskAr} — ${r.labelAr}: ${row[r.id]}`
                              : `${t.taskEn} — ${r.labelEn}: ${row[r.id]}`
                          }
                          className={`mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border font-mono text-sm font-black transition hover:scale-105 motion-reduce:transition-none ${letterStyle(row[r.id])}`}
                        >
                          {row[r.id]}
                        </button>
                      </td>
                    ))}
                    <td
                      className={`p-2 text-center text-[11px] font-bold ${
                        isAr
                          ? 'border-r border-[#E6E2D8] dark:border-slate-800'
                          : 'border-l border-[#E6E2D8] dark:border-slate-800'
                      }`}
                    >
                      {valid ? (
                        <span className="text-emerald-700 dark:text-emerald-400">
                          {isAr ? 'سليم (1 A + R)' : 'Valid (1 A + R)'}
                        </span>
                      ) : aCount === 0 ? (
                        <span className="text-amber-700 dark:text-amber-400">
                          {isAr
                            ? 'لا يوجد مساءل (A)'
                            : 'Missing Accountable (A)'}
                        </span>
                      ) : aCount > 1 ? (
                        <span className="text-rose-700 dark:text-rose-400">
                          {isAr
                            ? `تعدد المساءلين (${aCount})`
                            : `Multiple As (${aCount})`}
                        </span>
                      ) : (
                        <span className="text-violet-700 dark:text-violet-400">
                          {isAr
                            ? 'لا يوجد منفذ (R)'
                            : 'Missing Responsible (R)'}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D4CEC0] bg-[#EFECE4] px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900">
          <p className="font-bold text-slate-800 dark:text-slate-100">
            {isAr ? 'الصفوف السليمة حوكمياً: ' : 'Compliant rows: '}
            <strong dir="ltr" className="font-mono">
              {validCount} / {TASKS.length}
            </strong>
          </p>
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer rounded-full border border-slate-400/60 bg-[#FAF7F0] px-4 py-1.5 text-xs font-bold text-slate-800 transition hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            {isAr
              ? 'استعادة المعيار النموذجي'
              : 'Restore Best-Practice Baseline'}
          </button>
        </div>
      </div>
    </div>
  );
}
