import { useId, useState } from 'react';

interface RtsStagingGateVisualProps {
  lang?: 'ar' | 'en';
}

interface SwitchDef {
  id: string;
  shortEn: string;
  labelAr: string;
  labelEn: string;
  holdStamp: string;
}

const SWITCHES: SwitchDef[] = [
  {
    id: 'parts',
    shortEn: 'PARTS',
    labelAr: 'قطع الغيار مجمّعة',
    labelEn: 'Parts Staged',
    holdStamp: 'HOLD — AWAITING PARTS',
  },
  {
    id: 'loto',
    shortEn: 'LOTO',
    labelAr: 'خطة العزل والتصاريح',
    labelEn: 'LOTO Plan',
    holdStamp: 'HOLD — MISSING LOTO',
  },
  {
    id: 'tool',
    shortEn: 'TOOL',
    labelAr: 'الأداة الخاصة جاهزة',
    labelEn: 'Special Tool',
    holdStamp: 'HOLD — TOOL PENDING',
  },
  {
    id: 'window',
    shortEn: 'OPS',
    labelAr: 'نافذة التشغيل',
    labelEn: 'Ops Window',
    holdStamp: 'HOLD — NO OPS WINDOW',
  },
  {
    id: 'steps',
    shortEn: 'SOP',
    labelAr: 'خطوات العمل (SOP)',
    labelEn: 'Job Steps',
    holdStamp: 'HOLD — UNPLANNED SCOPE',
  },
];

export default function RtsStagingGateVisual({
  lang = 'ar',
}: RtsStagingGateVisualProps) {
  const [on, setOn] = useState<Record<string, boolean>>({
    parts: false,
    loto: true,
    tool: true,
    window: true,
    steps: true,
  });

  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;

  const toggle = (id: string) => {
    setOn((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const count = SWITCHES.filter((s) => on[s.id]).length;
  const ready = count === SWITCHES.length;
  const missing = SWITCHES.find((s) => !on[s.id]);
  const stamp = ready ? 'RTS — GREEN LIGHT' : (missing?.holdStamp ?? 'HOLD');

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 4: بوابة الإشارة الضوئية وانزلاق تذكرة الأمر نحو لوحة الأسبوع'
            : 'Plate 4: Traffic-Light RTS Gantry & Sliding Stamped Work-Order Ticket'}
        </span>
        <span
          dir="ltr"
          className={`font-mono text-[11px] font-extrabold ${ready ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'}`}
        >
          {ready ? 'GATE OPEN (5/5)' : `LOCKED (${count}/5)`}
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 286"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'بوابة جاهزية بمفاتيح تتحكم في رفع الحاجز وانزلاق أمر الشغل إلى جدول الأسبوع'
              : 'RTS gantry checkpoint with five switches controlling barrier lift and work-order ticket slide'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 26 0 L 0 0 0 26"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.5"
                opacity="0.55"
              />
            </pattern>
          </defs>
          <rect width="760" height="286" rx="10" fill={`url(#${gridId})`} />

          {/* Steel rail track spanning across the gantry */}
          <rect
            x="38"
            y="138"
            width="684"
            height="10"
            rx="5"
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="1.2"
          />
          <line
            x1="48"
            y1="143"
            x2="712"
            y2="143"
            stroke="#e2e8f0"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />

          {/* Overhead Gantry Bridge */}
          <rect x="336" y="24" width="12" height="192" fill="#334155" />
          <rect x="442" y="24" width="12" height="192" fill="#334155" />
          <rect
            x="322"
            y="24"
            width="146"
            height="44"
            rx="8"
            fill="#0f172a"
            stroke="#334155"
            strokeWidth="2"
          />
          {/* Gantry Traffic Lamps */}
          <circle
            cx="358"
            cy="46"
            r="11"
            fill={ready ? '#334155' : '#ef4444'}
            opacity={ready ? 0.35 : 1}
          />
          <circle
            cx="395"
            cy="46"
            r="11"
            fill={ready || count < 4 ? '#334155' : '#f59e0b'}
            opacity={!ready && count >= 4 ? 1 : 0.35}
          />
          <circle
            cx="432"
            cy="46"
            r="11"
            fill={ready ? '#10b981' : '#334155'}
            opacity={ready ? 1 : 0.35}
          />

          {/* Animated Barrier Arm across the rail */}
          <g
            style={{
              transformOrigin: '342px 132px',
              transformBox: 'view-box',
              transform: ready ? 'rotate(-76deg)' : 'rotate(0deg)',
              transition: 'transform 340ms cubic-bezier(0.22,1,0.36,1)',
            }}
            className="motion-reduce:transition-none"
          >
            <rect
              x="342"
              y="124"
              width="112"
              height="14"
              rx="4"
              fill={ready ? '#10b981' : '#f59e0b'}
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            {[362, 392, 422].map((sx) => (
              <rect
                key={sx}
                x={sx}
                y="125"
                width="12"
                height="12"
                fill="#0f172a"
                opacity="0.22"
              />
            ))}
          </g>

          {/* Right: Weekly Magnetic Board Receiving Slot */}
          <rect
            x="524"
            y="76"
            width="204"
            height="124"
            rx="8"
            fill="#ffffff"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <rect x="524" y="76" width="204" height="24" rx="8" fill="#0f172a" />
          <rect x="524" y="88" width="204" height="12" fill="#0f172a" />
          <text
            x="626"
            y="92"
            textAnchor="middle"
            fontSize="9.2"
            fontWeight="800"
            fill="#e2e8f0"
            fontFamily="ui-monospace, monospace"
          >
            WEEKLY SCHEDULE // TUE
          </text>
          <rect
            x="546"
            y="112"
            width="160"
            height="68"
            rx="6"
            fill={ready ? '#ecfdf5' : '#f8fafc'}
            stroke={ready ? '#059669' : '#94a3b8'}
            strokeWidth="2"
            strokeDasharray={ready ? 'none' : '5 4'}
          />
          {!ready && (
            <text
              x="626"
              y="150"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="800"
              fill="#94a3b8"
              fontFamily="ui-monospace, monospace"
            >
              EMPTY SLOT
            </text>
          )}

          {/* Sliding Stamped Work-Order Ticket */}
          <g
            style={{
              transform: ready ? 'translateX(352px)' : 'translateX(0px)',
              transition: 'transform 420ms cubic-bezier(0.22,1,0.36,1)',
            }}
            className="motion-reduce:transition-none"
          >
            {/* Ticket shadow */}
            <rect
              x="206"
              y="118"
              width="132"
              height="58"
              rx="6"
              fill="#0f172a"
              opacity="0.16"
            />
            {/* Ticket body */}
            <rect
              x="202"
              y="114"
              width="132"
              height="58"
              rx="6"
              fill="#fffdf8"
              stroke={ready ? '#059669' : '#be123c'}
              strokeWidth="2.2"
            />
            <rect
              x="202"
              y="114"
              width="132"
              height="18"
              rx="5"
              fill={ready ? '#059669' : '#be123c'}
            />
            <text
              x="268"
              y="126.5"
              textAnchor="middle"
              fontSize="9"
              fontWeight="800"
              fill="#ffffff"
              fontFamily="ui-monospace, monospace"
            >
              WO-4312 // P-204B
            </text>
            <text
              x="268"
              y="147"
              textAnchor="middle"
              fontSize="8.8"
              fontWeight="800"
              fill="#0f172a"
              fontFamily="ui-monospace, monospace"
            >
              {ready ? 'CLEARED FOR TUE' : 'BLOCKED AT GATE'}
            </text>
            <text
              x="268"
              y="162"
              textAnchor="middle"
              fontSize="7.4"
              fontWeight="900"
              fill={ready ? '#047857' : '#be123c'}
              fontFamily="ui-monospace, monospace"
            >
              {stamp}
            </text>
          </g>

          {/* Bottom: Pre-Flight Copper Toggle Console (5 inline switches wired straight to gantry) */}
          <rect
            x="44"
            y="216"
            width="672"
            height="54"
            rx="10"
            fill="#e6e2d8"
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
          {SWITCHES.map((sw, idx) => {
            const sx = 64 + idx * 128;
            const isOk = Boolean(on[sw.id]);
            return (
              <g
                key={sw.id}
                onClick={() => toggle(sw.id)}
                className="cursor-pointer"
              >
                {/* Copper wire rising toward rail */}
                <line
                  x1={sx + 56}
                  y1="216"
                  x2={sx + 56}
                  y2="196"
                  stroke={isOk ? '#059669' : '#dc2626'}
                  strokeWidth="2"
                  opacity="0.7"
                />
                <circle
                  cx={sx + 56}
                  cy="196"
                  r="3"
                  fill={isOk ? '#059669' : '#dc2626'}
                />
                {/* Switch plate */}
                <rect
                  x={sx}
                  y="225"
                  width="112"
                  height="36"
                  rx="6"
                  fill={isOk ? '#ecfdf5' : '#fff1f2'}
                  stroke={isOk ? '#059669' : '#dc2626'}
                  strokeWidth="1.6"
                />
                {/* Toggle pill */}
                <rect
                  x={sx + 8}
                  y="235"
                  width="30"
                  height="16"
                  rx="8"
                  fill={isOk ? '#059669' : '#dc2626'}
                />
                <circle
                  cx={isOk ? sx + 30 : sx + 16}
                  cy="243"
                  r="5.5"
                  fill="#ffffff"
                  className="transition-all duration-200 motion-reduce:transition-none"
                />
                <text
                  x={sx + 46}
                  y="241"
                  fontSize="9"
                  fontWeight="900"
                  fill={isOk ? '#065f46' : '#9f1239'}
                  fontFamily="ui-monospace, monospace"
                >
                  {sw.shortEn}
                </text>
                <text
                  x={sx + 46}
                  y="253"
                  fontSize="7.4"
                  fontWeight="800"
                  fill="#475569"
                  fontFamily="ui-monospace, monospace"
                >
                  {isOk ? 'READY' : 'MISSING'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#EFECE4] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        {isAr
          ? 'انقر أي مفتاح على اللوحة السفلية لتشاهد تأثيره الفوري على البوابة: نقص بند واحد فقط (مثل قطع الغيار) يغلق الحاجز ويثبت التذكرة خارج جدول الأسبوع.'
          : 'Toggle any switch along the bottom console to test the gate: a single missing requirement drops the barrier and locks the ticket outside the weekly schedule.'}
      </figcaption>
    </figure>
  );
}
