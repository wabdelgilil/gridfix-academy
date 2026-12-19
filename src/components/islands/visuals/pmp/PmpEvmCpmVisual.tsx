import { useState } from 'react';

interface PmpEvmCpmVisualProps {
  lang?: 'ar' | 'en';
}

export default function PmpEvmCpmVisual({ lang = 'ar' }: PmpEvmCpmVisualProps) {
  const [ev, setEv] = useState(420);
  const [pv, setPv] = useState(500);
  const [ac, setAc] = useState(480);
  const bac = 1000;
  const isAr = lang === 'ar';

  const cpi = ac > 0 ? ev / ac : 1;
  const spi = pv > 0 ? ev / pv : 1;
  const eac = cpi > 0 ? bac / cpi : bac;
  const vac = bac - eac;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'EVM DIAGNOSTICS // مختبر القيمة المكتسبة التفاعلي (BAC = 1,000k)'
            : 'EVM DIAGNOSTICS // INTERACTIVE EARNED VALUE LAB (BAC = 1,000k)'}
        </span>
        <span
          className={`rounded px-2.5 py-0.5 font-mono text-xs font-bold ${
            cpi >= 1 && spi >= 1
              ? 'bg-emerald-500/15 text-emerald-300'
              : 'bg-rose-500/15 text-rose-300'
          }`}
        >
          {cpi >= 1 && spi >= 1
            ? isAr
              ? 'ضمن الميزانية والجدول'
              : 'ON TRACK'
            : isAr
              ? 'انحراف يتطلب تصحيحاً'
              : 'VARIANCE DETECTED'}
        </span>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="flex justify-between text-xs font-bold text-sky-400">
              <span>{isAr ? 'القيمة المكتسبة (EV)' : 'Earned Value (EV)'}</span>
              <span className="font-mono">{ev}k</span>
            </div>
            <input
              type="range"
              min={200}
              max={700}
              step={10}
              value={ev}
              onChange={(e) => setEv(Number(e.target.value))}
              className="mt-2 w-full accent-sky-500"
            />
          </label>
          <label className="block rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="flex justify-between text-xs font-bold text-amber-400">
              <span>{isAr ? 'القيمة المخططة (PV)' : 'Planned Value (PV)'}</span>
              <span className="font-mono">{pv}k</span>
            </div>
            <input
              type="range"
              min={200}
              max={700}
              step={10}
              value={pv}
              onChange={(e) => setPv(Number(e.target.value))}
              className="mt-2 w-full accent-amber-500"
            />
          </label>
          <label className="block rounded-lg border border-slate-800 bg-[#111720] p-3">
            <div className="flex justify-between text-xs font-bold text-rose-400">
              <span>{isAr ? 'التكلفة الفعلية (AC)' : 'Actual Cost (AC)'}</span>
              <span className="font-mono">{ac}k</span>
            </div>
            <input
              type="range"
              min={200}
              max={700}
              step={10}
              value={ac}
              onChange={(e) => setAc(Number(e.target.value))}
              className="mt-2 w-full accent-rose-500"
            />
          </label>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3 text-center">
            <div className="font-mono text-xs text-slate-400">
              CPI = EV / AC
            </div>
            <div
              className={`mt-1 font-mono text-lg font-bold ${
                cpi >= 1 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {cpi.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3 text-center">
            <div className="font-mono text-xs text-slate-400">
              SPI = EV / PV
            </div>
            <div
              className={`mt-1 font-mono text-lg font-bold ${
                spi >= 1 ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {spi.toFixed(2)}
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3 text-center">
            <div className="font-mono text-xs text-slate-400">
              EAC = BAC / CPI
            </div>
            <div className="mt-1 font-mono text-lg font-bold text-sky-400">
              {Math.round(eac)}k
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#111720] p-3 text-center">
            <div className="font-mono text-xs text-slate-400">
              VAC = BAC - EAC
            </div>
            <div
              className={`mt-1 font-mono text-lg font-bold ${
                vac >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {vac >= 0 ? `+${Math.round(vac)}k` : `${Math.round(vac)}k`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
