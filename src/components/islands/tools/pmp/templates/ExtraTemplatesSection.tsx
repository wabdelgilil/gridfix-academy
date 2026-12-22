import type { Dispatch, SetStateAction } from 'react';
import type { TemplateId, TemplatesState } from './types';

interface ExtraTemplatesSectionProps {
  activeTab: TemplateId;
  state: TemplatesState;
  setState: Dispatch<SetStateAction<TemplatesState>>;
  isEn: boolean;
}

export default function ExtraTemplatesSection({
  activeTab,
  state,
  setState,
  isEn,
}: ExtraTemplatesSectionProps) {
  if (activeTab === 'teamCharter') {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            [
              'sharedValues',
              isEn ? 'Team Shared Values' : 'القيم المشتركة للفريق',
            ],
            [
              'overlapHours',
              isEn
                ? 'Core Collaboration & Overlap Hours'
                : 'ساعات التداخل والتنسيق المشترك',
            ],
            [
              'communicationNorms',
              isEn
                ? 'Communication & Meeting Norms'
                : 'قواعد التواصل والاجتماعات',
            ],
            [
              'conflictProtocol',
              isEn ? 'Conflict Resolution Protocol' : 'بروتوكول حل النزاعات',
            ],
            [
              'definitionOfDone',
              isEn
                ? 'Definition of Done (DoD)'
                : 'تعريف الإنجاز (Definition of Done)',
            ],
          ] as const
        ).map(([field, label]) => (
          <label key={field} className="block text-xs">
            <span className="font-bold text-ink-700 dark:text-slate-200">
              {label}
            </span>
            <textarea
              rows={3}
              value={state.teamCharter[field]}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  teamCharter: { ...s.teamCharter, [field]: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
        ))}
      </div>
    );
  }

  if (activeTab === 'agileBacklog') {
    const totalPoints = state.agileBacklog.reduce(
      (sum, r) => sum + (Number(r.points) || 0),
      0
    );
    const donePoints = state.agileBacklog
      .filter((r) => r.status === 'Done')
      .reduce((sum, r) => sum + (Number(r.points) || 0), 0);

    return (
      <div className="space-y-3 overflow-x-auto">
        <table className="w-full min-w-[660px] border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              <th className="p-2 text-start">ID</th>
              <th className="p-2 text-start">
                {isEn ? 'User Story / Feature' : 'قصة المستخدم / الميزة'}
              </th>
              <th className="p-2 text-start">{isEn ? 'MoSCoW' : 'الأولوية'}</th>
              <th className="p-2 text-start">{isEn ? 'Points' : 'النقاط'}</th>
              <th className="p-2 text-start">{isEn ? 'Sprint' : 'السبرنت'}</th>
              <th className="p-2 text-start">{isEn ? 'Status' : 'الحالة'}</th>
            </tr>
          </thead>
          <tbody>
            {state.agileBacklog.map((row, idx) => (
              <tr
                key={idx}
                className="border-b border-slate-100 dark:border-slate-800"
              >
                <td className="w-20 p-1.5">
                  <input
                    value={row.id}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        agileBacklog: s.agileBacklog.map((r, i) =>
                          i === idx ? { ...r, id: e.target.value } : r
                        ),
                      }))
                    }
                    className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                  />
                </td>
                <td className="p-1.5">
                  <input
                    value={row.story}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        agileBacklog: s.agileBacklog.map((r, i) =>
                          i === idx ? { ...r, story: e.target.value } : r
                        ),
                      }))
                    }
                    className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                  />
                </td>
                <td className="p-1.5">
                  <select
                    value={row.priority}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        agileBacklog: s.agileBacklog.map((r, i) =>
                          i === idx
                            ? {
                                ...r,
                                priority: e.target.value as typeof row.priority,
                              }
                            : r
                        ),
                      }))
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                  >
                    <option value="Must">Must</option>
                    <option value="Should">Should</option>
                    <option value="Could">Could</option>
                  </select>
                </td>
                <td className="w-20 p-1.5">
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={row.points}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        agileBacklog: s.agileBacklog.map((r, i) =>
                          i === idx
                            ? { ...r, points: Number(e.target.value) || 1 }
                            : r
                        ),
                      }))
                    }
                    className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                  />
                </td>
                <td className="w-28 p-1.5">
                  <input
                    value={row.sprint}
                    onChange={(e) =>
                      setState((s) => ({
                        ...s,
                        agileBacklog: s.agileBacklog.map((r, i) =>
                          i === idx ? { ...r, sprint: e.target.value } : r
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
                        agileBacklog: s.agileBacklog.map((r, i) =>
                          i === idx
                            ? {
                                ...r,
                                status: e.target.value as typeof row.status,
                              }
                            : r
                        ),
                      }))
                    }
                    className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                  >
                    <option value="Backlog">Backlog</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </td>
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
                agileBacklog: [
                  ...s.agileBacklog,
                  {
                    id: `US-0${s.agileBacklog.length + 1}`,
                    story: '',
                    priority: 'Should',
                    points: 5,
                    sprint: 'Sprint 3',
                    status: 'Backlog',
                  },
                ],
              }))
            }
            className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
          >
            {isEn ? '+ Add User Story' : '+ إضافة قصة مستخدم'}
          </button>
          <div className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold dark:bg-slate-800">
            {isEn
              ? `Velocity: ${donePoints}/${totalPoints} Story Points Done`
              : `التقدم الرشيق: ${donePoints} من ${totalPoints} نقطة قصة مكتملة`}
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'benefitsPlan') {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            [
              'strategicGoal',
              isEn
                ? 'Strategic Alignment & Value Goal'
                : 'المواءمة الاستراتيجية وهدف القيمة',
            ],
            [
              'financialMetrics',
              isEn
                ? 'Financial Business Case (NPV / IRR / Payback)'
                : 'المؤشرات المالية (NPV / IRR / Payback)',
            ],
            [
              'targetKpis',
              isEn
                ? 'Target Benefits KPIs & Adoption'
                : 'مؤشرات المنافع المستهدفة والتبنّي',
            ],
            [
              'measurementCadence',
              isEn
                ? 'Post-Launch Measurement Cadence'
                : 'دورية القياس بعد الإطلاق (30/60/90 يوماً)',
            ],
            [
              'handoffOwner',
              isEn
                ? 'Benefits Owner & VDO Governance'
                : 'مالك المنافع وحوكمة التسليم',
            ],
          ] as const
        ).map(([field, label]) => (
          <label key={field} className="block text-xs">
            <span className="font-bold text-ink-700 dark:text-slate-200">
              {label}
            </span>
            <textarea
              rows={3}
              value={state.benefitsPlan[field]}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  benefitsPlan: { ...s.benefitsPlan, [field]: e.target.value },
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm text-ink-900 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            />
          </label>
        ))}
      </div>
    );
  }

  if (activeTab === 'esgVendor') {
    return (
      <div className="space-y-3 overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
              <th className="p-2 text-start">
                {isEn ? 'Vendor Name' : 'اسم المورّد'}
              </th>
              <th className="p-2 text-start">
                {isEn ? 'Technical (40%)' : 'الفني (40%)'}
              </th>
              <th className="p-2 text-start">
                {isEn ? 'Cost (35%)' : 'السعر (35%)'}
              </th>
              <th className="p-2 text-start">
                {isEn ? 'ESG (25%)' : 'الاستدامة ESG (25%)'}
              </th>
              <th className="p-2 text-start">
                {isEn ? 'Weighted /100' : 'الموزون /100'}
              </th>
              <th className="p-2 text-start">
                {isEn ? 'ESG & Compliance Notes' : 'ملاحظات ESG والامتثال'}
              </th>
            </tr>
          </thead>
          <tbody>
            {state.esgVendors.map((row, idx) => {
              const weighted = Math.round(
                row.technicalScore * 0.4 +
                  row.costScore * 0.35 +
                  row.esgScore * 0.25
              );
              return (
                <tr
                  key={idx}
                  className="border-b border-slate-100 dark:border-slate-800"
                >
                  <td className="p-1.5">
                    <input
                      value={row.vendor}
                      onChange={(e) =>
                        setState((s) => ({
                          ...s,
                          esgVendors: s.esgVendors.map((r, i) =>
                            i === idx ? { ...r, vendor: e.target.value } : r
                          ),
                        }))
                      }
                      className="w-full rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-600 dark:bg-slate-900"
                    />
                  </td>
                  {(['technicalScore', 'costScore', 'esgScore'] as const).map(
                    (col) => (
                      <td key={col} className="w-24 p-1.5">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={row[col]}
                          onChange={(e) =>
                            setState((s) => ({
                              ...s,
                              esgVendors: s.esgVendors.map((r, i) =>
                                i === idx
                                  ? { ...r, [col]: Number(e.target.value) || 0 }
                                  : r
                              ),
                            }))
                          }
                          className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono dark:border-slate-600 dark:bg-slate-900"
                        />
                      </td>
                    )
                  )}
                  <td
                    dir="ltr"
                    className="p-1.5 font-mono font-bold text-emerald-600"
                  >
                    {weighted}/100
                  </td>
                  <td className="p-1.5">
                    <input
                      value={row.notes}
                      onChange={(e) =>
                        setState((s) => ({
                          ...s,
                          esgVendors: s.esgVendors.map((r, i) =>
                            i === idx ? { ...r, notes: e.target.value } : r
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
        <button
          type="button"
          onClick={() =>
            setState((s) => ({
              ...s,
              esgVendors: [
                ...s.esgVendors,
                {
                  vendor: '',
                  technicalScore: 80,
                  costScore: 80,
                  esgScore: 80,
                  notes: '',
                },
              ],
            }))
          }
          className="cursor-pointer rounded-lg border border-dashed border-brand-400 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-50 dark:text-brand-300 print:hidden"
        >
          {isEn ? '+ Add Vendor Bid' : '+ إضافة عرض مورّد'}
        </button>
      </div>
    );
  }

  return null;
}
