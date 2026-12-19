import { useState } from 'react';

interface ExamBlueprintPacingVisualProps {
  lang?: 'ar' | 'en';
}

export default function ExamBlueprintPacingVisual({
  lang = 'ar',
}: ExamBlueprintPacingVisualProps) {
  const [tab, setTab] = useState<'pillars' | 'rounds'>('pillars');
  const isAr = lang === 'ar';

  const pillars = [
    {
      name: isAr ? 'موثوقية المعدات (Pillar 3)' : 'Equipment Reliability',
      q: 33,
      pct: '30%',
      color: 'bg-sky-500',
    },
    {
      name: isAr ? 'إدارة العمل (Pillar 5)' : 'Work Management',
      q: 25,
      pct: '23%',
      color: 'bg-emerald-500',
    },
    {
      name: isAr ? 'الأعمال والإدارة (Pillar 1)' : 'Business & Management',
      q: 22,
      pct: '20%',
      color: 'bg-amber-500',
    },
    {
      name: isAr ? 'موثوقية العمليات (Pillar 2)' : 'Process Reliability',
      q: 16,
      pct: '14%',
      color: 'bg-indigo-500',
    },
    {
      name: isAr ? 'التنظيم والقيادة (Pillar 4)' : 'Org & Leadership',
      q: 14,
      pct: '13%',
      color: 'bg-rose-500',
    },
  ];

  const rounds = [
    {
      r: '1',
      title: isAr ? 'الجولة الأولى (60%)' : 'Round 1 (60%)',
      desc: isAr
        ? 'الأسئلة الفورية (أقل من دقيقة للسؤال)'
        : 'Immediate answers (< 1 min/Q)',
    },
    {
      r: '2',
      title: isAr ? 'الجولة الثانية (30%)' : 'Round 2 (30%)',
      desc: isAr
        ? 'الأسئلة المحجوبة بعلامة (Flagged)'
        : 'Flagged medium questions',
    },
    {
      r: '3',
      title: isAr ? 'الجولة الثالثة (10%)' : 'Round 3 (10%)',
      desc: isAr
        ? 'لا تترك سؤالاً فارغاً (لا خصم على الخطأ)'
        : 'No blank questions (no penalty)',
    },
  ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'EXAM BLUEPRINT // 110 QUESTIONS • 150 MINUTES (~82s/Q)'
            : 'EXAM BLUEPRINT // 110 QUESTIONS • 150 MINUTES'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('pillars')}
            className={`rounded-md px-3 py-1.5 transition-colors ${tab === 'pillars' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'توزيع ركائز SMRP (110)' : 'SMRP Pillars (110 Qs)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('rounds')}
            className={`rounded-md px-3 py-1.5 transition-colors ${tab === 'rounds' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'استراتيجية الـ 3 جولات' : '3-Round Pacing'}
          </button>
        </div>
      </div>

      {tab === 'pillars' ? (
        <div className="p-5 sm:p-6 grid gap-3 sm:grid-cols-5 text-xs">
          {pillars.map((p) => (
            <div
              key={p.name}
              className="rounded-lg border border-slate-800 bg-[#121922] p-3"
            >
              <div className={`h-1.5 w-full rounded-full ${p.color} mb-2`} />
              <div className="font-bold text-white">{p.name}</div>
              <div className="mt-1.5 font-mono text-lg font-black text-sky-400">
                {p.q} Qs
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-5 sm:p-6 grid gap-3 sm:grid-cols-3 text-xs">
          {rounds.map((r) => (
            <div
              key={r.r}
              className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-3.5"
            >
              <div className="font-mono text-emerald-400 font-bold">
                ROUND {r.r}
              </div>
              <div className="mt-1 text-sm font-bold text-white">{r.title}</div>
              <div className="mt-1 text-slate-300">{r.desc}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
