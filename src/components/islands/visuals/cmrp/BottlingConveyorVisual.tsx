import { useState } from 'react';

interface BottlingConveyorVisualProps {
  lang?: 'ar' | 'en';
}

export default function BottlingConveyorVisual({
  lang = 'ar',
}: BottlingConveyorVisualProps) {
  const [mode, setMode] = useState<'unbalanced' | 'dbr'>('unbalanced');
  const isAr = lang === 'ar';
  const isDbr = mode === 'dbr';

  const stations = [
    {
      name: isAr ? '1. الغسيل' : '1. Washing',
      rate: isDbr ? 80 : 160,
      max: 160,
      isBottleneck: false,
    },
    {
      name: isAr ? '2. التعبئة (القيد)' : '2. Filling (Constraint)',
      rate: 80,
      max: 80,
      isBottleneck: true,
    },
    {
      name: isAr ? '3. التغطية' : '3. Capping',
      rate: 110,
      max: 110,
      isBottleneck: false,
    },
    {
      name: isAr ? '4. التغليف' : '4. Packing',
      rate: 130,
      max: 130,
      isBottleneck: false,
    },
  ];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              isDbr ? 'bg-emerald-400' : 'bg-rose-500'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'BOTTLING LINE // خط التعبئة ونظرية القيود (TOC)'
              : 'BOTTLING LINE // TOC & DRUM-BUFFER-ROPE'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('unbalanced')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              !isDbr
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'تشغيل الغسيل بأقصى سرعة (160)' : 'Push Washing @ 160'}
          </button>
          <button
            type="button"
            onClick={() => setMode('dbr')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              isDbr
                ? 'bg-emerald-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr
              ? 'تطبيق الطبلة والمخزن والحبل (DBR)'
              : 'Apply Drum-Buffer-Rope'}
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-4">
          {stations.map((st) => (
            <div
              key={st.name}
              className={`rounded-lg border p-4 ${
                st.isBottleneck
                  ? 'border-amber-500/60 bg-amber-950/20'
                  : 'border-slate-800 bg-[#121922]'
              }`}
            >
              <div className="text-xs font-bold text-slate-300">{st.name}</div>
              <div
                className={`mt-2 font-mono text-2xl font-extrabold ${
                  st.isBottleneck ? 'text-amber-400' : 'text-sky-400'
                }`}
              >
                {st.rate}{' '}
                <span className="text-xs font-normal text-slate-400">
                  b/min
                </span>
              </div>
              <div className="mt-1 font-mono text-[11px] text-slate-500">
                {st.isBottleneck
                  ? isAr
                    ? 'نقطة الاختناق الحاكمة'
                    : 'GOVERNING BOTTLENECK'
                  : isAr
                    ? `طاقة قصوى: ${st.max}`
                    : `Max cap: ${st.max}`}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
            <div className="font-mono text-xs text-slate-400">
              {isAr ? 'المخرجات النهائية للمصنع' : 'FINAL PLANT THROUGHPUT'}
            </div>
            <div className="mt-1 font-mono text-2xl font-extrabold text-white">
              80{' '}
              {isAr
                ? 'زجاجة / دقيقة ($24,000 / ساعة)'
                : 'bottles/min ($24,000/hr)'}
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {isAr
                ? 'رفع سرعة الغسيل إلى 160 لم يزد المبيعات بزجاجة واحدة!'
                : 'Raising washing to 160 did not add a single bottle to final sales!'}
            </p>
          </div>

          <div
            className={`rounded-lg border p-4 ${
              isDbr
                ? 'border-emerald-500/40 bg-emerald-950/20'
                : 'border-rose-500/40 bg-rose-950/20'
            }`}
          >
            <div className="font-mono text-xs text-slate-400">
              {isAr ? 'مخزون تحت التشغيل (WIP)' : 'WORK-IN-PROCESS (WIP)'}
            </div>
            <div
              className={`mt-1 text-lg font-extrabold ${
                isDbr ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {isDbr
                ? isAr
                  ? 'مخزن مؤقت منضبط يحمي التعبئة من الجوع'
                  : 'Controlled Buffer Protecting Filling'
                : isAr
                  ? 'تكدّس +80 زجاجة/دقيقة وتجميد رأس المال!'
                  : '+80 bottles/min Piling Up & Frozen Cash!'}
            </div>
            <p className="mt-1 text-xs text-slate-300">
              {isDbr
                ? isAr
                  ? 'الحبل يقيّد دخول الخامات على إيقاع الطبلة (80/دقيقة).'
                  : 'The Rope paces upstream feeding strictly to the Drum (80/min).'
                : isAr
                  ? 'الممرات تختنق بالمخزون وتزيد تكاليف التلف والتخزين.'
                  : 'Plant aisles jam with WIP while increasing spoilage and holding cost.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
