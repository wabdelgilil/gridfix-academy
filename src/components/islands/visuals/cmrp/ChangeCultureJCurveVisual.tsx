import { useState } from 'react';

interface ChangeCultureJCurveVisualProps {
  lang?: 'ar' | 'en';
}

export default function ChangeCultureJCurveVisual({
  lang = 'ar',
}: ChangeCultureJCurveVisualProps) {
  const [model, setModel] = useState<'adkar' | 'odr'>('adkar');
  const isAr = lang === 'ar';

  const adkar = [
    {
      l: 'A',
      name: isAr ? 'الوعي (Awareness)' : 'Awareness',
      desc: isAr ? 'لماذا التغيير ضروري الآن؟' : 'Why change is needed now',
    },
    {
      l: 'D',
      name: isAr ? 'الرغبة (Desire)' : 'Desire',
      desc: isAr ? 'المصلحة الشخصية للموظف' : 'Personal motivation',
    },
    {
      l: 'K',
      name: isAr ? 'المعرفة (Knowledge)' : 'Knowledge',
      desc: isAr ? 'كيف نستخدم الأدوات الجديدة' : 'How to use new tools',
    },
    {
      l: 'A',
      name: isAr ? 'القدرة (Ability)' : 'Ability',
      desc: isAr ? 'التطبيق العملي بلا خوف' : 'Hands-on capability',
    },
    {
      l: 'R',
      name: isAr ? 'التعزيز (Reinforcement)' : 'Reinforcement',
      desc: isAr ? 'مكافأة مستمرة لمنع الانتكاس' : 'Sustaining the new habit',
    },
  ];

  const odr = [
    {
      l: '1',
      name: isAr ? 'الحواس الخمس (ODR)' : 'Five-Senses Inspection',
      desc: isAr
        ? 'رصد الرائحة والحرارة والصوت والتسريب مبكراً'
        : 'Spot smell, heat, sound & leaks early',
    },
    {
      l: '2',
      name: isAr ? 'الإدارة البصرية' : 'Visual Controls',
      desc: isAr
        ? 'نطاقات خضراء وحمراء على العدادات ومناسيب الزيت'
        : 'Green/red gauge zones & sight glasses',
    },
    {
      l: '3',
      name: isAr ? 'مكاسب سريعة (60–90 يوم)' : 'Quick Wins (60–90d)',
      desc: isAr
        ? 'نتائج ملموسة تسكت المشككين في منحنى J'
        : 'Tangible wins along the J-Curve',
    },
    {
      l: '4',
      name: isAr ? 'توحيد المؤشرات (OEE)' : 'Unified KPIs (OEE)',
      desc: isAr
        ? 'إنهاء صراع الإنتاج والصيانة بمؤشر مشترك'
        : 'Align Ops & Maint via OEE & asset health',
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
            ? 'CHANGE MANAGEMENT // ADKAR و ODR وتوحيد المؤشرات'
            : 'CHANGE MANAGEMENT // ADKAR & ODR LAB'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setModel('adkar')}
            className={`rounded-md px-3 py-1.5 transition-colors ${model === 'adkar' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'نموذج ADKAR الفردي' : 'ADKAR Model'}
          </button>
          <button
            type="button"
            onClick={() => setModel('odr')}
            className={`rounded-md px-3 py-1.5 transition-colors ${model === 'odr' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'ODR ومنحنى التحول J' : 'ODR & J-Curve'}
          </button>
        </div>
      </div>

      <div
        className={`p-5 sm:p-6 grid gap-3 ${model === 'adkar' ? 'sm:grid-cols-5' : 'sm:grid-cols-2 lg:grid-cols-4'}`}
      >
        {(model === 'adkar' ? adkar : odr).map((item, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-slate-800 bg-[#121922] p-3.5"
          >
            <div className="font-mono text-lg font-black text-sky-400">
              {item.l}
            </div>
            <div className="mt-1 text-sm font-bold text-white">{item.name}</div>
            <div className="mt-1 text-xs text-slate-300">{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
