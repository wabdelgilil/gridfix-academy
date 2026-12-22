import { useState } from 'react';

interface PmpExamPacingVisualProps {
  lang?: 'ar' | 'en';
}

export default function PmpExamPacingVisual({
  lang = 'ar',
}: PmpExamPacingVisualProps) {
  const [secPerQ, setSecPerQ] = useState(75);
  const [peoplePct, setPeoplePct] = useState(74);
  const [processPct, setProcessPct] = useState(72);
  const [bizPct, setBizPct] = useState(70);
  const isAr = lang === 'ar';

  const totalMinutes = Math.round((180 * secPerQ) / 60);
  const bufferMinutes = 240 - totalMinutes;
  const weightedScore = Math.round(
    peoplePct * 0.33 + processPct * 0.41 + bizPct * 0.26
  );

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'PMP EXAM PACING & READINESS // محاكي إيقاع الـ 240 دقيقة والجاهزية'
            : 'PMP EXAM PACING & READINESS // 240-MINUTE PACING & SCORE WEIGHTS'}
        </span>
      </div>

      <div className="space-y-4 p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'القسم 1 (أسئلة 1–60)' : 'Block 1 (Q1–60)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-sm font-bold text-sky-400"
            >
              {Math.round((60 * secPerQ) / 60)} min
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {isAr ? '+ استراحة 10 دقائق' : '+ 10 min break'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'القسم 2 (أسئلة 61–120)' : 'Block 2 (Q61–120)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-sm font-bold text-sky-400"
            >
              {Math.round((60 * secPerQ) / 60)} min
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {isAr ? '+ استراحة 10 دقائق' : '+ 10 min break'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-center">
            <div className="text-xs text-slate-400">
              {isAr ? 'القسم 3 (أسئلة 121–180)' : 'Block 3 (Q121–180)'}
            </div>
            <div
              dir="ltr"
              className="mt-1 font-mono text-sm font-bold text-sky-400"
            >
              {Math.round((60 * secPerQ) / 60)} min
            </div>
            <div className="mt-0.5 text-[11px] text-slate-400">
              {isAr ? 'الإغلاق والمراجعة' : 'Final review'}
            </div>
          </div>
        </div>

        <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3.5">
          <div className="flex justify-between text-xs font-semibold text-slate-300">
            <span>
              {isAr ? 'متوسط الزمن لكل سؤال' : 'Average Time per Question'}
            </span>
            <span dir="ltr" className="font-mono text-amber-400">
              {secPerQ}s ({totalMinutes} min total |{' '}
              {bufferMinutes >= 0
                ? `+${bufferMinutes}m buffer`
                : `${bufferMinutes}m overtime`}
              )
            </span>
          </div>
          <input
            type="range"
            min={55}
            max={95}
            step={5}
            value={secPerQ}
            onChange={(e) => setSecPerQ(Number(e.target.value))}
            className="mt-2 w-full accent-amber-500"
          />
        </label>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>{isAr ? 'الأفراد (33%)' : 'People (33%)'}</span>
              <span dir="ltr" className="font-mono text-sky-400">
                {peoplePct}%
              </span>
            </div>
            <input
              type="range"
              min={40}
              max={100}
              value={peoplePct}
              onChange={(e) => setPeoplePct(Number(e.target.value))}
              className="mt-1.5 w-full accent-sky-500"
            />
          </label>
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>{isAr ? 'العمليات (41%)' : 'Process (41%)'}</span>
              <span dir="ltr" className="font-mono text-emerald-400">
                {processPct}%
              </span>
            </div>
            <input
              type="range"
              min={40}
              max={100}
              value={processPct}
              onChange={(e) => setProcessPct(Number(e.target.value))}
              className="mt-1.5 w-full accent-emerald-500"
            />
          </label>
          <label className="block rounded-lg border border-slate-800 bg-slate-900/60 p-3">
            <div className="flex justify-between text-xs text-slate-300">
              <span>{isAr ? 'بيئة الأعمال (26%)' : 'Business (26%)'}</span>
              <span dir="ltr" className="font-mono text-amber-400">
                {bizPct}%
              </span>
            </div>
            <input
              type="range"
              min={40}
              max={100}
              value={bizPct}
              onChange={(e) => setBizPct(Number(e.target.value))}
              className="mt-1.5 w-full accent-amber-500"
            />
          </label>
        </div>

        <div
          className={`rounded-lg border p-3.5 text-sm ${
            weightedScore >= 70 && bufferMinutes >= 0
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
          }`}
        >
          <strong>
            {isAr
              ? `النتيجة الموزونة: ${weightedScore}% — `
              : `Weighted Readiness: ${weightedScore}% — `}
          </strong>
          {weightedScore >= 70 && bufferMinutes >= 0
            ? isAr
              ? 'جاهزية قوية وإيقاع آمن لإنهاء 180 سؤالاً ضمن 240 دقيقة.'
              : 'Strong readiness with safe time buffer for 180 questions in 240 minutes.'
            : bufferMinutes < 0
              ? isAr
                ? 'تجاوزت 240 دقيقة! اضبط متوسط السؤال عند 75–80 ثانية بحد أقصى.'
                : 'Exceeds 240 minutes! Target 75–80 seconds max per question.'
              : isAr
                ? 'ارفع الجاهزية فوق 70% خصوصاً في العمليات (41%) والأفراد (33%).'
                : 'Raise weighted readiness above 70%, prioritizing Process (41%) and People (33%).'}
        </div>
      </div>
    </div>
  );
}
