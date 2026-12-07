import { useState } from 'react';

interface CriticalMotorVisualProps {
  lang?: 'ar' | 'en';
}

type SensorKey = 'vibration' | 'mcsa' | 'thermography';

export default function CriticalMotorVisual({
  lang = 'ar',
}: CriticalMotorVisualProps) {
  const [selected, setSelected] = useState<SensorKey>('vibration');
  const isAr = lang === 'ar';

  const sensors: Record<SensorKey, { label: string; desc: string }> = isAr
    ? {
        vibration: {
          label: 'تحليل الاهتزازات (Vibration)',
          desc: 'يكتشف عيوب المحامل وعدم الاتزان والمحاذاة مبكراً قبل الانهيار بأسابيع دون فك المحرك.',
        },
        mcsa: {
          label: 'تحليل تيار المحرك (MCSA)',
          desc: 'يكشف كسر قضبان الدوار (Rotor Bars) وعيوب العزل الكهربائي والمحرك يعمل تحت الحمل.',
        },
        thermography: {
          label: 'التصوير الحراري (Thermography)',
          desc: 'يرصد النقاط الساخنة في التوصيلات الكهربائية والمحامل فور ظهورها دون إيقاف الإنتاج.',
        },
      }
    : {
        vibration: {
          label: 'Vibration Analysis',
          desc: 'Detects bearing defects, unbalance, and misalignment weeks early without dismantling the motor.',
        },
        mcsa: {
          label: 'Motor Current Signature (MCSA)',
          desc: 'Identifies broken rotor bars and electrical insulation anomalies under normal running load.',
        },
        thermography: {
          label: 'Infrared Thermography',
          desc: 'Spots overheating connections and bearing friction immediately with zero production downtime.',
        },
      };

  return (
    <figure className="my-6 overflow-hidden border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 dark:border-slate-700 dark:bg-slate-800/80">
        <span className="text-sm font-bold">
          {isAr
            ? 'المحرك الكهربائي الحرج M-202 — كيف نراقبه بدون تفكيك؟'
            : 'Critical Electric Motor M-202 — Non-Intrusive CBM Diagnostics'}
        </span>
        <span className="font-mono text-xs font-bold text-[#1482DB]" dir="ltr">
          450 kW • NO WEAR-OUT POINT
        </span>
      </div>

      <div className="grid gap-5 p-5 md:grid-cols-[270px_1fr] md:items-center">
        {/* 3D Ribbed Electric Motor SVG */}
        <svg
          width="260"
          height="215"
          viewBox="0 0 360 300"
          className="mx-auto"
          style={{ direction: 'ltr' }}
          aria-label="3D Critical Electric Motor M-202"
        >
          <defs>
            <linearGradient id="webMotorBody" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="25%" stopColor="#1482DB" />
              <stop offset="75%" stopColor="#08467d" />
              <stop offset="100%" stopColor="#041e38" />
            </linearGradient>
            <linearGradient
              id="webMotorSteel"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="45%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>

          <ellipse
            cx="178"
            cy="256"
            rx="122"
            ry="11"
            fill="rgba(15,23,42,0.22)"
          />
          <rect
            x="82"
            y="230"
            width="38"
            height="22"
            fill="url(#webMotorSteel)"
            stroke="#0f172a"
            strokeWidth="1.5"
          />
          <rect
            x="218"
            y="230"
            width="38"
            height="22"
            fill="url(#webMotorSteel)"
            stroke="#0f172a"
            strokeWidth="1.5"
          />
          <path
            d="M 46 112 Q 30 112 30 165 Q 30 218 46 218 L 76 218 L 76 112 Z"
            fill="url(#webMotorSteel)"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <rect
            x="74"
            y="102"
            width="190"
            height="130"
            rx="8"
            fill="url(#webMotorBody)"
            stroke="#0f172a"
            strokeWidth="2"
          />
          {[118, 134, 150, 166, 182, 198, 214].map((y) => (
            <line
              key={y}
              x1="82"
              y1={y}
              x2="256"
              y2={y}
              stroke="rgba(4,30,56,0.55)"
              strokeWidth="4"
            />
          ))}
          <rect
            x="136"
            y="70"
            width="66"
            height="34"
            fill="url(#webMotorSteel)"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <rect
            x="264"
            y="114"
            width="24"
            height="106"
            fill="url(#webMotorSteel)"
            stroke="#0f172a"
            strokeWidth="1.8"
          />
          <rect
            x="288"
            y="152"
            width="52"
            height="30"
            fill="url(#webMotorSteel)"
            stroke="#0f172a"
            strokeWidth="1.8"
          />

          {(
            [
              {
                key: 'vibration',
                x: 274,
                y: 122,
                lx: 292,
                ly: 50,
                tag: 'VIBRATION',
              },
              { key: 'mcsa', x: 169, y: 74, lx: 169, ly: 24, tag: 'MCSA' },
              {
                key: 'thermography',
                x: 112,
                y: 106,
                lx: 64,
                ly: 50,
                tag: 'THERMAL',
              },
            ] as const
          ).map((pt) => {
            const active = selected === pt.key;
            return (
              <g
                key={pt.key}
                onClick={() => setSelected(pt.key)}
                style={{ cursor: 'pointer' }}
              >
                <line
                  x1={pt.x}
                  y1={pt.y}
                  x2={pt.lx}
                  y2={pt.ly + 10}
                  stroke={active ? '#15803D' : '#64748b'}
                  strokeWidth={active ? 2.5 : 1.5}
                  strokeDasharray="4 3"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={active ? 7.5 : 5.5}
                  fill={active ? '#15803D' : '#64748b'}
                />
                <rect
                  x={pt.lx - 44}
                  y={pt.ly - 12}
                  width="88"
                  height="22"
                  fill={active ? '#15803D' : '#334155'}
                />
                <text
                  x={pt.lx}
                  y={pt.ly + 3}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  {pt.tag}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Interactive Sensor Selector */}
        <div className="flex flex-col gap-2.5">
          {(Object.keys(sensors) as SensorKey[]).map((key) => {
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`cursor-pointer border p-3.5 text-start transition ${
                  active
                    ? 'border-[#15803D] border-s-4 bg-white dark:bg-slate-800'
                    : 'border-slate-300 bg-white/60 opacity-75 hover:opacity-100 dark:border-slate-700 dark:bg-slate-800/40'
                }`}
              >
                <div
                  className={`text-sm font-bold ${active ? 'text-[#15803D] dark:text-emerald-400' : ''}`}
                >
                  {sensors[key].label}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {sensors[key].desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
