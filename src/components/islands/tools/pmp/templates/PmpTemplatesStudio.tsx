import { useEffect, useState } from 'react';
import useLang from '../../../../../lib/useLang';
import { downloadCsv } from './exportHelpers';
import ExtraTemplatesSection from './ExtraTemplatesSection';
import {
  EMPTY_TEMPLATES_STATE,
  SAMPLE_TEMPLATES_STATE,
  type TemplateId,
  type TemplatesState,
} from './types';

const STORAGE_KEY = 'gridfix_pmp_templates_v1';

interface TemplateTabMeta {
  id: TemplateId;
  phaseAr: string;
  phaseEn: string;
  labelAr: string;
  labelEn: string;
  hasCsv: boolean;
}

const TEMPLATE_TABS: TemplateTabMeta[] = [
  {
    id: 'charter',
    phaseAr: 'التأسيس',
    phaseEn: 'Initiating',
    labelAr: '1. ميثاق المشروع',
    labelEn: '1. Project Charter',
    hasCsv: false,
  },
  {
    id: 'stakeholders',
    phaseAr: 'التأسيس',
    phaseEn: 'Initiating',
    labelAr: '2. سجل أصحاب المصلحة',
    labelEn: '2. Stakeholder Register',
    hasCsv: true,
  },
  {
    id: 'wbsRaci',
    phaseAr: 'التخطيط',
    phaseEn: 'Planning',
    labelAr: '3. WBS ومصفوفة RACI',
    labelEn: '3. WBS & RACI',
    hasCsv: true,
  },
  {
    id: 'gantt',
    phaseAr: 'التخطيط',
    phaseEn: 'Planning',
    labelAr: '4. مخطط جانت التفاعلي',
    labelEn: '4. Interactive Gantt Chart',
    hasCsv: true,
  },
  {
    id: 'pmPlan',
    phaseAr: 'التخطيط',
    phaseEn: 'Planning',
    labelAr: '5. خطة إدارة المشروع',
    labelEn: '5. Project Mgmt Plan',
    hasCsv: false,
  },
  {
    id: 'risks',
    phaseAr: 'التخطيط',
    phaseEn: 'Planning',
    labelAr: '6. سجل المخاطر وEMV',
    labelEn: '6. Risk & EMV Register',
    hasCsv: true,
  },
  {
    id: 'changes',
    phaseAr: 'التنفيذ والتحكم',
    phaseEn: 'M&C',
    labelAr: '7. سجل طلبات التغيير',
    labelEn: '7. Change Log (CCB)',
    hasCsv: true,
  },
  {
    id: 'closure',
    phaseAr: 'الإغلاق',
    phaseEn: 'Closing',
    labelAr: '8. تقرير الإغلاق والدروس',
    labelEn: '8. Closure & Lessons',
    hasCsv: false,
  },
  {
    id: 'teamCharter',
    phaseAr: 'الأفراد',
    phaseEn: 'People',
    labelAr: '9. ميثاق الفريق (Team Charter)',
    labelEn: '9. Team Charter',
    hasCsv: false,
  },
  {
    id: 'agileBacklog',
    phaseAr: 'رشيق/هجين',
    phaseEn: 'Agile/Hybrid',
    labelAr: '10. قائمة المنتج والسبرنت',
    labelEn: '10. Agile Backlog & Sprint',
    hasCsv: true,
  },
  {
    id: 'benefitsPlan',
    phaseAr: 'بيئة الأعمال',
    phaseEn: 'Business Env',
    labelAr: '11. خطة تحقيق المنافع',
    labelEn: '11. Benefits Realization',
    hasCsv: false,
  },
  {
    id: 'esgVendor',
    phaseAr: 'بيئة الأعمال',
    phaseEn: 'Business Env',
    labelAr: '12. تقييم الموردين وESG',
    labelEn: '12. ESG Vendor Matrix',
    hasCsv: true,
  },
];

export default function PmpTemplatesStudio() {
  const lang = useLang();
  const isEn = lang === 'en';
  const [activeTab, setActiveTab] = useState<TemplateId>('gantt');
  const [state, setState] = useState<TemplatesState>(SAMPLE_TEMPLATES_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<TemplatesState>;
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore invalid localStorage state
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state, hydrated]);

  const activeMeta = TEMPLATE_TABS.find((t) => t.id === activeTab)!;

  const handleExportCsv = () => {
    if (activeTab === 'stakeholders') {
      downloadCsv(
        'pmp-stakeholder-register.csv',
        ['Name', 'Role', 'Power', 'Interest', 'Current', 'Desired', 'Strategy'],
        state.stakeholders.map((r) => [
          r.name,
          r.role,
          r.power,
          r.interest,
          r.current,
          r.desired,
          r.strategy,
        ])
      );
    } else if (activeTab === 'wbsRaci') {
      downloadCsv(
        'pmp-wbs-raci.csv',
        ['WBS Code', 'Work Package', 'R', 'A', 'C', 'I'],
        state.wbsRaci.map((r) => [r.wbsCode, r.workPackage, r.r, r.a, r.c, r.i])
      );
    } else if (activeTab === 'gantt') {
      downloadCsv(
        'pmp-gantt-schedule.csv',
        [
          'Task',
          'Owner',
          'Start Week',
          'Duration (Weeks)',
          'Dependency',
          'Progress %',
        ],
        state.gantt.map((r) => [
          r.task,
          r.owner,
          r.startWeek,
          r.durationWeeks,
          r.dependency,
          r.progress,
        ])
      );
    } else if (activeTab === 'risks') {
      downloadCsv(
        'pmp-risk-register.csv',
        [
          'Event',
          'Type',
          'Probability %',
          'Impact USD',
          'EMV USD',
          'Strategy',
          'Owner',
        ],
        state.risks.map((r) => {
          const sign = r.kind === 'Opportunity' ? 1 : -1;
          return [
            r.event,
            r.kind,
            r.probability,
            r.impactUsd,
            Math.round((r.probability / 100) * r.impactUsd * sign),
            r.strategy,
            r.owner,
          ];
        })
      );
    } else if (activeTab === 'changes') {
      downloadCsv(
        'pmp-change-log.csv',
        ['CR ID', 'Title', 'Impact', 'Status', 'Decision Date'],
        state.changes.map((r) => [
          r.id,
          r.title,
          r.impact,
          r.status,
          r.decisionDate,
        ])
      );
    } else if (activeTab === 'agileBacklog') {
      downloadCsv(
        'pmp-agile-backlog.csv',
        ['ID', 'User Story', 'Priority', 'Story Points', 'Sprint', 'Status'],
        state.agileBacklog.map((r) => [
          r.id,
          r.story,
          r.priority,
          r.points,
          r.sprint,
          r.status,
        ])
      );
    } else if (activeTab === 'esgVendor') {
      downloadCsv(
        'pmp-esg-vendor-matrix.csv',
        [
          'Vendor',
          'Technical (40%)',
          'Cost (35%)',
          'ESG (25%)',
          'Weighted /100',
          'Notes',
        ],
        state.esgVendors.map((r) => [
          r.vendor,
          r.technicalScore,
          r.costScore,
          r.esgScore,
          Math.round(
            r.technicalScore * 0.4 + r.costScore * 0.35 + r.esgScore * 0.25
          ),
          r.notes,
        ])
      );
    }
  };

  const maxGanttWeek = Math.max(
    16,
    ...state.gantt.map(
      (t) => (Number(t.startWeek) || 1) + (Number(t.durationWeeks) || 1) - 1
    )
  );

  const totalEmv = state.risks.reduce((sum, r) => {
    const sign = r.kind === 'Opportunity' ? 1 : -1;
    return sum + Math.round((r.probability / 100) * r.impactUsd * sign);
  }, 0);

  return (
    <div dir={isEn ? 'ltr' : 'rtl'} className="space-y-6">
      {/* Shared Project Meta Header */}
      <div className="card p-5 print:border-slate-300 dark:border-slate-700/80 dark:bg-slate-850">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 print:hidden">
          <h2 className="text-sm font-bold text-ink-800 dark:text-slate-100">
            {isEn
              ? 'Shared Project Header (synced across all 12 templates)'
              : 'بيانات المشروع الموحدة (تتزامن تلقائياً مع القوالب الاثني عشر)'}
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setState(SAMPLE_TEMPLATES_STATE)}
              className="cursor-pointer rounded-lg border border-brand-500/40 bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:bg-brand-100 dark:bg-brand-950/40 dark:text-brand-300"
            >
              {isEn ? 'Load Sample Project' : 'تحميل مثال عملي جاهز'}
            </button>
            <button
              type="button"
              onClick={() => setState(EMPTY_TEMPLATES_STATE)}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-ink-600 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {isEn ? 'Clear All' : 'مسح الكل'}
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block text-xs">
            <span className="font-semibold text-ink-600 dark:text-slate-400">
              {isEn ? 'Project Name' : 'اسم المشروع'}
            </span>
            <input
              type="text"
              value={state.meta.projectName}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  meta: { ...s.meta, projectName: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-ink-600 dark:text-slate-400">
              {isEn ? 'Project Manager' : 'مدير المشروع'}
            </span>
            <input
              type="text"
              value={state.meta.projectManager}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  meta: { ...s.meta, projectManager: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-ink-600 dark:text-slate-400">
              {isEn ? 'Sponsor' : 'الراعي (Sponsor)'}
            </span>
            <input
              type="text"
              value={state.meta.sponsor}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  meta: { ...s.meta, sponsor: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-ink-600 dark:text-slate-400">
              {isEn ? 'Start Date' : 'تاريخ البدء'}
            </span>
            <input
              type="date"
              value={state.meta.startDate}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  meta: { ...s.meta, startDate: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs">
            <span className="font-semibold text-ink-600 dark:text-slate-400">
              {isEn ? 'Target Budget' : 'الميزانية المستهدفة'}
            </span>
            <input
              type="text"
              value={state.meta.targetBudget}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  meta: { ...s.meta, targetBudget: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
        </div>
      </div>

      {/* Template Selector Tabs */}
      <div className="flex flex-wrap gap-2 print:hidden">
        {TEMPLATE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              activeTab === t.id
                ? 'border-brand-600 bg-brand-600 text-white shadow-sm'
                : 'border-slate-200 bg-white text-ink-700 hover:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <span className="opacity-75">
              [{isEn ? t.phaseEn : t.phaseAr}]{' '}
            </span>
            {isEn ? t.labelEn : t.labelAr}
          </button>
        ))}
      </div>

      {/* Active Template Workspace */}
      <div className="card overflow-hidden dark:border-slate-700/80 dark:bg-slate-850">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-700 dark:bg-slate-800/80">
          <div>
            <h3 className="text-base font-bold text-ink-900 dark:text-white">
              {isEn ? activeMeta.labelEn : activeMeta.labelAr}
            </h3>
            <p className="text-xs text-ink-500 dark:text-slate-400">
              {state.meta.projectName ||
                (isEn ? 'Untitled Project' : 'مشروع بدون عنوان')}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            {activeMeta.hasCsv && (
              <button
                type="button"
                onClick={handleExportCsv}
                className="cursor-pointer rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
              >
                {isEn ? 'Export Excel (CSV)' : 'تصدير Excel (CSV)'}
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="cursor-pointer rounded-lg bg-ink-800 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-ink-900 dark:bg-slate-700 dark:hover:bg-slate-600"
            >
              {isEn ? 'Print / Save PDF' : 'طباعة / حفظ PDF'}
            </button>
          </div>
        </div>

        <div className="p-5">
          {/* 1. Project Charter */}
          {activeTab === 'charter' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  [
                    'businessNeed',
                    isEn
                      ? 'Business Need & Justification'
                      : 'المبرر التجاري (Business Case)',
                  ],
                  [
                    'objectives',
                    isEn ? 'Measurable Objectives' : 'الأهداف القابلة للقياس',
                  ],
                  [
                    'scopeSummary',
                    isEn
                      ? 'High-Level Scope & Exclusions'
                      : 'ملخص النطاق والاستبعادات',
                  ],
                  [
                    'milestones',
                    isEn
                      ? 'Summary Milestone Schedule'
                      : 'المعالم الزمنية الرئيسية',
                  ],
                  [
                    'highLevelRisks',
                    isEn ? 'High-Level Risks' : 'المخاطر العليا',
                  ],
                  [
                    'pmAuthority',
                    isEn
                      ? 'PM Authority & Approval'
                      : 'صلاحيات مدير المشروع والاعتماد',
                  ],
                ] as const
              ).map(([field, label]) => (
                <label key={field} className="block text-xs">
                  <span className="font-bold text-ink-700 dark:text-slate-200">
                    {label}
                  </span>
                  <textarea
                    rows={3}
                    value={state.charter[field]}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        charter: { ...s.charter, [field]: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                </label>
              ))}
            </div>
          )}

          {/* 2. Stakeholder Register */}
          {activeTab === 'stakeholders' && (
            <div className="space-y-3 overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-ink-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    <th className="p-2 text-start">
                      {isEn ? 'Name' : 'الاسم'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Role' : 'الدور'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Power' : 'السلطة'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Interest' : 'الاهتمام'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Current' : 'الحالي'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Desired' : 'المطلوب'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Engagement Strategy' : 'خطة الإشراك'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {state.stakeholders.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-slate-100 dark:border-slate-800"
                    >
                      <td className="p-1.5">
                        <input
                          value={row.name}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx ? { ...r, name: e.target.value } : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          value={row.role}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx ? { ...r, role: e.target.value } : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      <td className="p-1.5">
                        <select
                          value={row.power}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx
                                  ? {
                                      ...r,
                                      power: e.target.value as 'High' | 'Low',
                                    }
                                  : r
                              ),
                            }))
                          }
                          className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        >
                          <option value="High">High</option>
                          <option value="Low">Low</option>
                        </select>
                      </td>
                      <td className="p-1.5">
                        <select
                          value={row.interest}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx
                                  ? {
                                      ...r,
                                      interest: e.target.value as
                                        'High' | 'Low',
                                    }
                                  : r
                              ),
                            }))
                          }
                          className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        >
                          <option value="High">High</option>
                          <option value="Low">Low</option>
                        </select>
                      </td>
                      <td className="p-1.5">
                        <select
                          value={row.current}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx
                                  ? {
                                      ...r,
                                      current: e.target
                                        .value as typeof row.current,
                                    }
                                  : r
                              ),
                            }))
                          }
                          className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        >
                          <option value="Unaware">Unaware</option>
                          <option value="Resistant">Resistant</option>
                          <option value="Neutral">Neutral</option>
                          <option value="Supportive">Supportive</option>
                          <option value="Leading">Leading</option>
                        </select>
                      </td>
                      <td className="p-1.5">
                        <select
                          value={row.desired}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx
                                  ? {
                                      ...r,
                                      desired: e.target
                                        .value as typeof row.desired,
                                    }
                                  : r
                              ),
                            }))
                          }
                          className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        >
                          <option value="Neutral">Neutral</option>
                          <option value="Supportive">Supportive</option>
                          <option value="Leading">Leading</option>
                        </select>
                      </td>
                      <td className="p-1.5">
                        <input
                          value={row.strategy}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              stakeholders: s.stakeholders.map((r, i) =>
                                i === idx
                                  ? { ...r, strategy: e.target.value }
                                  : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    stakeholders: [
                      ...s.stakeholders,
                      {
                        name: '',
                        role: '',
                        power: 'High',
                        interest: 'High',
                        current: 'Neutral',
                        desired: 'Supportive',
                        strategy: '',
                      },
                    ],
                  }))
                }
                className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
              >
                {isEn ? '+ Add Stakeholder' : '+ إضافة صاحب مصلحة'}
              </button>
            </div>
          )}

          {/* 3. WBS & RACI */}
          {activeTab === 'wbsRaci' && (
            <div className="space-y-3 overflow-x-auto">
              <table className="w-full min-w-[650px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    <th className="p-2 text-start">WBS</th>
                    <th className="p-2 text-start">
                      {isEn ? 'Work Package' : 'حزمة العمل'}
                    </th>
                    <th className="p-2 text-start">
                      R ({isEn ? 'Resp.' : 'منفذ'})
                    </th>
                    <th className="p-2 text-start">
                      A ({isEn ? 'Acc.' : 'مساءل'})
                    </th>
                    <th className="p-2 text-start">
                      C ({isEn ? 'Cons.' : 'مستشار'})
                    </th>
                    <th className="p-2 text-start">
                      I ({isEn ? 'Inf.' : 'مُبلّغ'})
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {state.wbsRaci.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-slate-100 dark:border-slate-800"
                    >
                      <td className="w-20 p-1.5">
                        <input
                          value={row.wbsCode}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              wbsRaci: s.wbsRaci.map((r, i) =>
                                i === idx
                                  ? { ...r, wbsCode: e.target.value }
                                  : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          value={row.workPackage}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              wbsRaci: s.wbsRaci.map((r, i) =>
                                i === idx
                                  ? { ...r, workPackage: e.target.value }
                                  : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      {(['r', 'a', 'c', 'i'] as const).map((col) => (
                        <td key={col} className="p-1.5">
                          <input
                            value={row[col]}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                wbsRaci: s.wbsRaci.map((r, i) =>
                                  i === idx
                                    ? { ...r, [col]: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            className={`w-full rounded border px-2 py-1 dark:bg-slate-900 ${
                              col === 'a' && !row.a.trim()
                                ? 'border-rose-400 bg-rose-50 dark:border-rose-600'
                                : 'border-slate-300 bg-white dark:border-slate-600'
                            }`}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setState((s) => ({
                      ...s,
                      wbsRaci: [
                        ...s.wbsRaci,
                        {
                          wbsCode: `1.${s.wbsRaci.length + 1}`,
                          workPackage: '',
                          r: '',
                          a: '',
                          c: '',
                          i: '',
                        },
                      ],
                    }))
                  }
                  className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
                >
                  {isEn ? '+ Add Work Package' : '+ إضافة حزمة عمل'}
                </button>
                <span className="text-xs text-ink-500 dark:text-slate-400">
                  {isEn
                    ? 'PMP Rule: Every Work Package must have exactly one Accountable (A) owner.'
                    : 'قاعدة PMP: يجب تعيين مسؤول وحيد (A) لكل حزمة عمل.'}
                </span>
              </div>
            </div>
          )}

          {/* 4. Interactive Gantt Chart */}
          {activeTab === 'gantt' && (
            <div className="space-y-5">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                      <th className="p-2 text-start">
                        {isEn ? 'Task / Activity' : 'المهمة / النشاط'}
                      </th>
                      <th className="p-2 text-start">
                        {isEn ? 'Owner' : 'المسؤول'}
                      </th>
                      <th className="p-2 text-start">
                        {isEn ? 'Start (Wk)' : 'البداية (أسبوع)'}
                      </th>
                      <th className="p-2 text-start">
                        {isEn ? 'Duration (Wks)' : 'المدة (أسابيع)'}
                      </th>
                      <th className="p-2 text-start">
                        {isEn ? 'Dep.' : 'الاعتمادية'}
                      </th>
                      <th className="p-2 text-start">
                        {isEn ? 'Done %' : 'الإنجاز %'}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {state.gantt.map((row, idx) => (
                      <tr
                        key={idx}
                        className="border-b border-slate-100 dark:border-slate-800"
                      >
                        <td className="p-1.5">
                          <input
                            value={row.task}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                gantt: s.gantt.map((r, i) =>
                                  i === idx ? { ...r, task: e.target.value } : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="p-1.5">
                          <input
                            value={row.owner}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                gantt: s.gantt.map((r, i) =>
                                  i === idx
                                    ? { ...r, owner: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="w-24 p-1.5">
                          <input
                            type="number"
                            min={1}
                            max={52}
                            value={row.startWeek}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                gantt: s.gantt.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        startWeek: Number(e.target.value) || 1,
                                      }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="w-24 p-1.5">
                          <input
                            type="number"
                            min={1}
                            max={52}
                            value={row.durationWeeks}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                gantt: s.gantt.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        durationWeeks:
                                          Number(e.target.value) || 1,
                                      }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="w-24 p-1.5">
                          <input
                            value={row.dependency}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                gantt: s.gantt.map((r, i) =>
                                  i === idx
                                    ? { ...r, dependency: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="w-24 p-1.5">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            step={10}
                            value={row.progress}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                gantt: s.gantt.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        progress: Number(e.target.value) || 0,
                                      }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    gantt: [
                      ...s.gantt,
                      {
                        task: '',
                        owner: '',
                        startWeek: 1,
                        durationWeeks: 2,
                        dependency: '—',
                        progress: 0,
                      },
                    ],
                  }))
                }
                className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
              >
                {isEn ? '+ Add Gantt Activity' : '+ إضافة نشاط للجدول'}
              </button>

              {/* Live Visual Gantt Chart Bars */}
              <div className="rounded-xl border border-slate-200 bg-[#0d1218] p-4 text-slate-100">
                <div className="mb-3 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>
                    {isEn ? 'LIVE GANTT TIMELINE' : 'المعاينة الحية لمخطط جانت'}
                  </span>
                  <span dir="ltr">1 — {maxGanttWeek} Weeks</span>
                </div>
                <div className="space-y-2.5">
                  {state.gantt.map((row, i) => {
                    const startPct =
                      ((Math.max(1, row.startWeek) - 1) / maxGanttWeek) * 100;
                    const widthPct =
                      (Math.max(1, row.durationWeeks) / maxGanttWeek) * 100;
                    return (
                      <div
                        key={i}
                        className="grid items-center gap-2 sm:grid-cols-12"
                      >
                        <div className="truncate text-xs font-semibold text-slate-200 sm:col-span-4">
                          {row.task ||
                            (isEn ? `Task ${i + 1}` : `نشاط ${i + 1}`)}
                        </div>
                        <div
                          dir="ltr"
                          className="relative h-6 overflow-hidden rounded bg-slate-800 sm:col-span-8"
                        >
                          <div
                            className="absolute top-0 bottom-0 flex items-center rounded bg-sky-600/80 px-2 text-[10px] font-bold text-white transition-all"
                            style={{
                              left: `${startPct}%`,
                              width: `${Math.min(100 - startPct, widthPct)}%`,
                            }}
                          >
                            <div
                              className="absolute inset-y-0 left-0 bg-emerald-500/75"
                              style={{
                                width: `${Math.min(100, Math.max(0, row.progress))}%`,
                              }}
                            />
                            <span className="relative z-10 truncate">
                              W{row.startWeek}–W
                              {row.startWeek + row.durationWeeks - 1} (
                              {row.progress}%)
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 5. Project Management Plan */}
          {activeTab === 'pmPlan' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  [
                    'deliveryApproach',
                    isEn
                      ? 'Development & Delivery Approach'
                      : 'منهجية التسليم (تنبؤي / هجين / رشيق)',
                  ],
                  [
                    'scopeBaseline',
                    isEn ? 'Scope Baseline' : 'خط أساس النطاق (Scope Baseline)',
                  ],
                  [
                    'scheduleBaseline',
                    isEn
                      ? 'Schedule Baseline'
                      : 'خط أساس الجدول (Schedule Baseline)',
                  ],
                  [
                    'costBaseline',
                    isEn
                      ? 'Cost Baseline & Reserves'
                      : 'خط أساس التكلفة والاحتياطيات',
                  ],
                  [
                    'qualityStandard',
                    isEn
                      ? 'Quality Standards & Metrics'
                      : 'معايير الجودة ومؤشرات القبول',
                  ],
                  [
                    'changeThreshold',
                    isEn
                      ? 'Change Control Thresholds'
                      : 'حدود وضوابط التغيير (CCB)',
                  ],
                ] as const
              ).map(([field, label]) => (
                <label key={field} className="block text-xs">
                  <span className="font-bold text-ink-700 dark:text-slate-200">
                    {label}
                  </span>
                  <textarea
                    rows={3}
                    value={state.pmPlan[field]}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        pmPlan: { ...s.pmPlan, [field]: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                </label>
              ))}
            </div>
          )}

          {/* 6. Risk & EMV Register */}
          {activeTab === 'risks' && (
            <div className="space-y-3 overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    <th className="p-2 text-start">
                      {isEn ? 'Risk Event' : 'الخطر المحتمل'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Type' : 'النوع'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Prob %' : 'الاحتمال %'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Impact $' : 'الأثر $'}
                    </th>
                    <th className="p-2 text-start">EMV</th>
                    <th className="p-2 text-start">
                      {isEn ? 'Response Strategy' : 'الاستجابة'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Owner' : 'المالك'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {state.risks.map((row, idx) => {
                    const sign = row.kind === 'Opportunity' ? 1 : -1;
                    const emv = Math.round(
                      (row.probability / 100) * row.impactUsd * sign
                    );
                    return (
                      <tr
                        key={idx}
                        className="border-b border-slate-100 dark:border-slate-800"
                      >
                        <td className="p-1.5">
                          <input
                            value={row.event}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                risks: s.risks.map((r, i) =>
                                  i === idx
                                    ? { ...r, event: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="p-1.5">
                          <select
                            value={row.kind}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                risks: s.risks.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        kind: e.target.value as
                                          'Threat' | 'Opportunity',
                                      }
                                    : r
                                ),
                              }))
                            }
                            className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                          >
                            <option value="Threat">Threat (-)</option>
                            <option value="Opportunity">Opportunity (+)</option>
                          </select>
                        </td>
                        <td className="w-20 p-1.5">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            value={row.probability}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                risks: s.risks.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        probability:
                                          Number(e.target.value) || 0,
                                      }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="w-28 p-1.5">
                          <input
                            type="number"
                            step={1000}
                            value={row.impactUsd}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                risks: s.risks.map((r, i) =>
                                  i === idx
                                    ? {
                                        ...r,
                                        impactUsd: Number(e.target.value) || 0,
                                      }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td
                          dir="ltr"
                          className={`p-1.5 font-mono font-bold ${
                            emv >= 0 ? 'text-emerald-600' : 'text-rose-600'
                          }`}
                        >
                          {emv >= 0
                            ? `+$${emv.toLocaleString()}`
                            : `-$${Math.abs(emv).toLocaleString()}`}
                        </td>
                        <td className="p-1.5">
                          <input
                            value={row.strategy}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                risks: s.risks.map((r, i) =>
                                  i === idx
                                    ? { ...r, strategy: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                        <td className="p-1.5">
                          <input
                            value={row.owner}
                            onChange={(e) =>
                              setState((s) => ({
                                ...s,
                                risks: s.risks.map((r, i) =>
                                  i === idx
                                    ? { ...r, owner: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setState((s) => ({
                      ...s,
                      risks: [
                        ...s.risks,
                        {
                          event: '',
                          kind: 'Threat',
                          probability: 30,
                          impactUsd: 10000,
                          strategy: '',
                          owner: '',
                        },
                      ],
                    }))
                  }
                  className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
                >
                  {isEn ? '+ Add Risk' : '+ إضافة خطر'}
                </button>
                <div className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold dark:bg-slate-800">
                  {isEn
                    ? 'Net Risk Exposure (Total EMV): '
                    : 'صافي التعرض للمخاطر (Total EMV): '}
                  <span
                    dir="ltr"
                    className={`font-mono ${totalEmv >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}
                  >
                    {totalEmv >= 0
                      ? `+$${totalEmv.toLocaleString()}`
                      : `-$${Math.abs(totalEmv).toLocaleString()}`}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 7. Change Log */}
          {activeTab === 'changes' && (
            <div className="space-y-3 overflow-x-auto">
              <table className="w-full min-w-[650px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
                    <th className="p-2 text-start">ID</th>
                    <th className="p-2 text-start">
                      {isEn ? 'Change Description' : 'وصف التغيير'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Scope/Time/Cost Impact' : 'الأثر على الثلاثية'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'CCB Decision' : 'قرار اللجنة'}
                    </th>
                    <th className="p-2 text-start">
                      {isEn ? 'Date' : 'التاريخ'}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {state.changes.map((row, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-slate-100 dark:border-slate-800"
                    >
                      <td className="w-24 p-1.5">
                        <input
                          value={row.id}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              changes: s.changes.map((r, i) =>
                                i === idx ? { ...r, id: e.target.value } : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          value={row.title}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              changes: s.changes.map((r, i) =>
                                i === idx ? { ...r, title: e.target.value } : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      <td className="p-1.5">
                        <input
                          value={row.impact}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              changes: s.changes.map((r, i) =>
                                i === idx ? { ...r, impact: e.target.value } : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                      <td className="p-1.5">
                        <select
                          value={row.status}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              changes: s.changes.map((r, i) =>
                                i === idx
                                  ? {
                                      ...r,
                                      status: e.target
                                        .value as typeof row.status,
                                    }
                                  : r
                              ),
                            }))
                          }
                          className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                          <option value="Deferred">Deferred</option>
                        </select>
                      </td>
                      <td className="w-36 p-1.5">
                        <input
                          type="date"
                          value={row.decisionDate}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              changes: s.changes.map((r, i) =>
                                i === idx
                                  ? { ...r, decisionDate: e.target.value }
                                  : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type="button"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    changes: [
                      ...s.changes,
                      {
                        id: `CR-00${s.changes.length + 1}`,
                        title: '',
                        impact: '',
                        status: 'Pending',
                        decisionDate: '',
                      },
                    ],
                  }))
                }
                className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
              >
                {isEn ? '+ Add Change Request' : '+ إضافة طلب تغيير'}
              </button>
            </div>
          )}

          {/* 8. Closure & Lessons Learned */}
          {activeTab === 'closure' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  [
                    'acceptedDeliverables',
                    isEn
                      ? 'Accepted Deliverables & Sign-Off'
                      : 'المخرجات المقبولة رسمياً',
                  ],
                  [
                    'finalBudgetNote',
                    isEn
                      ? 'Final Cost vs. Baseline Variance'
                      : 'الملخص المالي النهائي مقابل خط الأساس',
                  ],
                  [
                    'benefitsOwner',
                    isEn
                      ? 'Benefits Handover & Operational Owner'
                      : 'تسليم المنافع والمالك التشغيلي',
                  ],
                  [
                    'lessonsLearned',
                    isEn ? 'Key Lessons Learned' : 'أهم الدروس المستفادة',
                  ],
                  [
                    'signOff',
                    isEn
                      ? 'Formal Closure Authorization'
                      : 'اعتماد الإغلاق الرسمي',
                  ],
                ] as const
              ).map(([field, label]) => (
                <label key={field} className="block text-xs">
                  <span className="font-bold text-ink-700 dark:text-slate-200">
                    {label}
                  </span>
                  <textarea
                    rows={3}
                    value={state.closure[field]}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        closure: { ...s.closure, [field]: e.target.value },
                      }))
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
                  />
                </label>
              ))}
            </div>
          )}
          {/* 9–12. Specialized 2026 & Agile/Hybrid Templates */}
          <ExtraTemplatesSection
            activeTab={activeTab}
            state={state}
            setState={setState}
            isEn={isEn}
          />
        </div>
      </div>
    </div>
  );
}
