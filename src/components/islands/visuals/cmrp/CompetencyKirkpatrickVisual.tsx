import { useState } from 'react';

interface CompetencyKirkpatrickVisualProps {
  lang?: 'ar' | 'en';
}

export default function CompetencyKirkpatrickVisual({
  lang = 'ar',
}: CompetencyKirkpatrickVisualProps) {
  const [tab, setTab] = useState<'matrix' | 'kirkpatrick'>('matrix');
  const isAr = lang === 'ar';

  const matrixLevels = [
    {
      lv: 'L1',
      name: isAr ? 'مبتدئ (Novice)' : 'Novice',
      note: isAr ? 'لا يعمل بمفرده أبداً' : 'Never works solo',
      color: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    },
    {
      lv: 'L2',
      name: isAr ? 'تحت الإشراف (Supervised)' : 'Supervised',
      note: isAr ? 'بتوجيه مباشر من أقدم' : 'Direct senior guidance',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    {
      lv: 'L3',
      name: isAr ? 'مستقل ومتمكن (Competent)' : 'Competent (Target)',
      note: isAr ? 'الهدف التشغيلي للمهام الحرجة' : 'Target for critical tasks',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    {
      lv: 'L4',
      name: isAr ? 'خبير ومدرب (Coach)' : 'Coach / Master',
      note: isAr ? 'يدرب على رأس العمل OJT' : 'Trains team via OJT',
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
  ];

  const kirkLevels = [
    {
      lv: '1',
      name: isAr ? 'رد الفعل (Reaction)' : 'Reaction',
      note: isAr
        ? 'استبيان السعادة فقط — لا يثبت المهارة'
        : 'Smile sheet only — proves nothing',
      color: 'border-slate-700 bg-[#121922] text-slate-300',
    },
    {
      lv: '2',
      name: isAr ? 'التعلم (Learning)' : 'Learning',
      note: isAr ? 'اختبار المفاهيم بعد الدورة' : 'Post-course knowledge test',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    {
      lv: '3',
      name: isAr ? 'السلوك (Behavior)' : 'Behavior',
      note: isAr ? 'التطبيق الميداني بالورشة' : 'Field application on site',
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    {
      lv: '4',
      name: isAr ? 'النتائج والعائد (Results & ROI)' : 'Results & ROI',
      note: isAr ? 'انخفاض الأعطال وتراجع MTTR' : 'Lower failures & MTTR',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
  ];

  const rows = tab === 'matrix' ? matrixLevels : kirkLevels;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'COMPETENCY // سلم الجدارات وتقييم كيركباتريك'
            : 'COMPETENCY // MATRIX & KIRKPATRICK LAB'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('matrix')}
            className={`rounded-md px-3 py-1.5 transition-colors ${tab === 'matrix' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'مصفوفة الجدارات (L1–L4)' : 'Competency Matrix'}
          </button>
          <button
            type="button"
            onClick={() => setTab('kirkpatrick')}
            className={`rounded-md px-3 py-1.5 transition-colors ${tab === 'kirkpatrick' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'نموذج كيركباتريك (1–4)' : 'Kirkpatrick 4 Levels'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((r) => (
          <div key={r.lv} className={`rounded-lg border p-4 ${r.color}`}>
            <div className="font-mono text-xs font-bold">{r.lv}</div>
            <div className="mt-1.5 text-sm font-bold text-white">{r.name}</div>
            <div className="mt-1.5 text-xs text-slate-300">{r.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
