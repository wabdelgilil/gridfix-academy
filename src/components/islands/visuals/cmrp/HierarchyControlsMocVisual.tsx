import { useState } from 'react';

interface HierarchyControlsMocVisualProps {
  lang?: 'ar' | 'en';
}

export default function HierarchyControlsMocVisual({
  lang = 'ar',
}: HierarchyControlsMocVisualProps) {
  const [tab, setTab] = useState<'hierarchy' | 'moc'>('hierarchy');
  const isAr = lang === 'ar';

  const tiers = [
    {
      lv: '1',
      name: isAr ? 'الإزالة (Elimination)' : 'Elimination',
      eff: isAr ? 'أعلى فاعلية (100%)' : 'Most Effective',
      color: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    {
      lv: '2',
      name: isAr ? 'الاستبدال (Substitution)' : 'Substitution',
      eff: isAr ? 'بديل آمن تماماً' : 'Safe alternative',
      color: 'border-teal-500/40 bg-teal-500/10 text-teal-300',
    },
    {
      lv: '3',
      name: isAr ? 'التحكم الهندسي (Engineering)' : 'Engineering Controls',
      eff: isAr ? 'عزل فيزيائي مستدام' : 'Physical barriers',
      color: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    {
      lv: '4',
      name: isAr ? 'التحكم الإداري (Admin)' : 'Administrative',
      eff: isAr ? 'تصاريح وتدريب' : 'Permits & training',
      color: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    {
      lv: '5',
      name: isAr ? 'مهمات الوقاية (PPE)' : 'PPE (Last Resort)',
      eff: isAr ? 'أضعف خط دفاع' : 'Least effective',
      color: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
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
            ? 'EHS & MOC // هرم السيطرة على المخاطر وقرار MOC'
            : 'EHS & MOC // HIERARCHY OF CONTROLS & MOC'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('hierarchy')}
            className={`rounded-md px-3 py-1.5 transition-colors ${tab === 'hierarchy' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'هرم السيطرة (5 مستويات)' : 'Hierarchy of Controls'}
          </button>
          <button
            type="button"
            onClick={() => setTab('moc')}
            className={`rounded-md px-3 py-1.5 transition-colors ${tab === 'moc' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {isAr ? 'RIK مقابل دورة MOC' : 'RIK vs Full MOC'}
          </button>
        </div>
      </div>

      {tab === 'hierarchy' ? (
        <div className="p-5 sm:p-6 grid gap-2.5 sm:grid-cols-5 text-xs">
          {tiers.map((t) => (
            <div key={t.lv} className={`rounded-lg border p-3 ${t.color}`}>
              <div className="font-mono font-bold">#{t.lv}</div>
              <div className="mt-1 text-sm font-bold text-white">{t.name}</div>
              <div className="mt-1 text-slate-300">{t.eff}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-5 sm:p-6 grid gap-4 sm:grid-cols-2 text-sm">
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4">
            <div className="font-bold text-emerald-400">
              {isAr ? 'استبدال مطابق 100% (RIK)' : 'Replacement in Kind (RIK)'}
            </div>
            <div className="mt-1 text-xs text-slate-200">
              {isAr
                ? 'نفس الخامة والأبعاد والضغط والقدرة ← يُغلق بأمر شغل عادي.'
                : '100% identical material, rating & dimensions → normal Work Order.'}
            </div>
          </div>
          <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-4">
            <div className="font-bold text-rose-400">
              {isAr
                ? 'تعديل نوع الصمام أو الخامة ← MOC إلزامي!'
                : 'Different Valve Type/Material → Full MOC!'}
            </div>
            <div className="mt-1 text-xs text-slate-200">
              {isAr
                ? 'مراجعة هندسية، تقييم مخاطر، تحديث P&ID، وتدريب الطاقم قبل التنفيذ.'
                : 'Engineering review, risk assessment, P&ID update & training required.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
