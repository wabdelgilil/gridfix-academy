import { useId, useState } from 'react';

interface WorkOrderLifecycleVisualProps {
  lang?: 'ar' | 'en';
}

function ColumnIcon({ kind, color }: { kind: string; color: string }) {
  switch (kind) {
    case 'inbox':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-6,-2 L-4,-5 L4,-5 L6,-2 L6,4 L-6,4 Z" />
          <path d="M-6,-1 L-2.5,-1 L-1.5,1 L1.5,1 L2.5,-1 L6,-1" />
        </g>
      );
    case 'gate':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M0,-5.5 L5,-3.2 L4.5,1.2 C4.2,3.5 2.4,4.8 0,5.6 C-2.4,4.8 -4.2,3.5 -4.5,1.2 L-5,-3.2 Z" />
          <path d="M-2,0 L-0.5,1.6 L2.4,-1.6" />
        </g>
      );
    case 'folder':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-6,-4 L-2,-4 L-0.5,-2 L6,-2 L6,4.5 L-6,4.5 Z" />
          <line x1="-3.5" y1="1.2" x2="3.5" y2="1.2" />
        </g>
      );
    case 'calendar':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="-5.5" y="-3.5" width="11" height="8.5" rx="1.2" />
          <line x1="-5.5" y1="-0.8" x2="5.5" y2="-0.8" />
          <line x1="-2.8" y1="-5.5" x2="-2.8" y2="-2.2" />
          <line x1="2.8" y1="-5.5" x2="2.8" y2="-2.2" />
        </g>
      );
    case 'wrench':
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M-4.5,4.2 L1.5,-1.8" />
          <path d="M1.2,-4.5 A2.8,2.8 0 0,1 4.5,-1.2 L2.5,-1.8 L1.8,-2.5 Z" />
          <circle cx="-4" cy="3.8" r="1.1" fill={color} stroke="none" />
        </g>
      );
    default:
      return (
        <g
          fill="none"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="-4.5" y="-5" width="9" height="10" rx="1.2" />
          <line x1="-2.5" y1="-2" x2="2.5" y2="-2" />
          <line x1="-2.5" y1="0.8" x2="2.5" y2="0.8" />
          <line x1="-2.5" y1="3.2" x2="0.8" y2="3.2" />
        </g>
      );
  }
}

export default function WorkOrderLifecycleVisual({
  lang = 'ar',
}: WorkOrderLifecycleVisualProps) {
  const [mode, setMode] = useState<'lifecycle' | 'bypass'>('lifecycle');
  const isAr = lang === 'ar';
  const isBypass = mode === 'bypass';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const boardFrameGrad = `${uid}-board-frame`;
  const boardSurfaceGrad = `${uid}-board-surface`;
  const cardShadow = `${uid}-card-shadow`;
  const glowFilter = `${uid}-glow`;
  const flowAnim = `${uid}-flow`;
  const bypassAnim = `${uid}-bypass`;

  const columns = [
    {
      x: 28,
      num: '01',
      label: 'WR INBOX',
      accent: '#0284c7',
      headerBg: '#0c4a6e',
      icon: 'inbox',
      ticketId: 'WR-9042',
      sub: 'P-104 • WEAK SEAL',
      tag: 'REQUEST',
    },
    {
      x: 147,
      num: '02',
      label: 'TRIAGE GATE',
      accent: '#4f46e5',
      headerBg: '#312e81',
      icon: 'gate',
      ticketId: 'WO-40819',
      sub: 'VALID • MERGED',
      tag: 'SCREENED',
    },
    {
      x: 266,
      num: '03',
      label: 'PLAN KIT',
      accent: '#0369a1',
      headerBg: '#075985',
      icon: 'folder',
      ticketId: 'WO-40819',
      sub: '6.0 h • SEAL #4412',
      tag: 'KITTED',
    },
    {
      x: 385,
      num: '04',
      label: 'SCHEDULE',
      accent: '#b45309',
      headerBg: '#78350f',
      icon: 'calendar',
      ticketId: 'WO-40819',
      sub: 'TUE • 08:00–14:00',
      tag: 'LOCKED',
    },
    {
      x: 504,
      num: '05',
      label: 'EXECUTE',
      accent: '#c2410c',
      headerBg: '#7c2d12',
      icon: 'wrench',
      ticketId: 'WO-40819',
      sub: 'LOTO • 5.5 h ACT',
      tag: 'FIELD OK',
    },
    {
      x: 623,
      num: '06',
      label: 'ASSET LEDGER',
      accent: '#047857',
      headerBg: '#064e3b',
      icon: 'ledger',
      ticketId: 'P-104 LOG',
      sub: 'MTBF + ISO 14224',
      tag: 'ARCHIVED',
    },
  ];

  const stages = [
    { num: '01', ar: 'طلب العمل (WR)', en: 'Work Request' },
    { num: '02', ar: 'حراسة البوابة', en: 'Screening Gate' },
    { num: '03', ar: 'التخطيط', en: 'Planning' },
    { num: '04', ar: 'الجدولة', en: 'Scheduling' },
    { num: '05', ar: 'التنفيذ', en: 'Execution' },
    { num: '06', ar: 'الإغلاق والتاريخ', en: 'Closure & Ledger' },
  ];

  const colW = 109;
  const boardY = 22;
  const headerH = 26;
  const bodyH = 112;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الشكل 4.2 — لوحة حراسة البوابة: تدفق منضبط في CMMS مقابل الالتفاف الشفهي'
            : 'FIG 4.2 — CMMS Magnetic Control Board: Disciplined Triage vs Verbal Bypass'}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setMode('bypass')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              isBypass
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'التفاف خارج النظام' : 'Unrecorded Bypass'}
          </button>
          <button
            type="button"
            onClick={() => setMode('lifecycle')}
            className={`cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
              !isBypass
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'الدورة الستية المنضبطة' : '6-Stage Controlled Flow'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-4 sm:p-5 dark:bg-slate-950/60">
        <div className="overflow-hidden rounded-lg border border-slate-300 bg-[#FBF9F4] p-2 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 760 256"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'لوحة تحكم مغناطيسية من ستة أعمدة توضح بوابة الفرز واعتماد أوامر الشغل مقابل الالتفاف بورقة لاصقة شفهية'
                : 'Six-column magnetic CMMS Kanban control board showing triage gate approval versus a verbal sticky-note bypass'
            }
          >
            <defs>
              <style>{`
                @keyframes ${flowAnim} {
                  from { stroke-dashoffset: 24; }
                  to { stroke-dashoffset: 0; }
                }
                @keyframes ${bypassAnim} {
                  from { stroke-dashoffset: 28; }
                  to { stroke-dashoffset: 0; }
                }
                .${uid}-flow {
                  animation: ${flowAnim} 1.3s linear infinite;
                }
                .${uid}-bypass-flow {
                  animation: ${bypassAnim} 1.1s linear infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .${uid}-flow,
                  .${uid}-bypass-flow {
                    animation: none !important;
                  }
                }
              `}</style>
              <linearGradient
                id={boardFrameGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="48%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient
                id={boardSurfaceGrad}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#faf8f3" />
                <stop offset="100%" stopColor="#f1ede3" />
              </linearGradient>
              <filter
                id={cardShadow}
                x="-12%"
                y="-12%"
                width="124%"
                height="136%"
              >
                <feDropShadow
                  dx="0"
                  dy="2.5"
                  stdDeviation="2.2"
                  floodColor="#0f172a"
                  floodOpacity="0.18"
                />
              </filter>
              <filter
                id={glowFilter}
                x="-40%"
                y="-40%"
                width="180%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Outer magnetic wallboard bezel */}
            <rect
              x={12}
              y={10}
              width={736}
              height={236}
              rx={10}
              fill={`url(#${boardFrameGrad})`}
              stroke="#334155"
              strokeWidth="1.4"
            />
            <rect
              x={18}
              y={16}
              width={724}
              height={224}
              rx={6}
              fill={`url(#${boardSurfaceGrad})`}
              stroke="#cbd5e1"
              strokeWidth="1"
            />

            {/* Drafting micro-grid */}
            {Array.from({ length: 19 }).map((_, i) => (
              <line
                key={`gx-${i}`}
                x1={20 + i * 39}
                y1={16}
                x2={20 + i * 39}
                y2={240}
                stroke="#cbd5e1"
                strokeWidth="0.5"
                strokeDasharray="2 4"
                opacity="0.5"
              />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <line
                key={`gy-${i}`}
                x1={18}
                y1={36 + i * 38}
                x2={742}
                y2={36 + i * 38}
                stroke="#cbd5e1"
                strokeWidth="0.5"
                strokeDasharray="2 4"
                opacity="0.45"
              />
            ))}

            {/* 4 brushed wall-mount corner pins */}
            {[
              [24, 22],
              [736, 22],
              [24, 234],
              [736, 234],
            ].map(([px, py], i) => (
              <g key={`pin-${i}`}>
                <circle
                  cx={px}
                  cy={py}
                  r={3.2}
                  fill="#94a3b8"
                  stroke="#334155"
                  strokeWidth="0.8"
                />
                <circle cx={px - 0.8} cy={py - 0.8} r={1} fill="#f8fafc" />
              </g>
            ))}

            {/* 6 Kanban Control Board Columns */}
            {columns.map((col, idx) => {
              const dimmed = isBypass && idx >= 2;
              return (
                <g
                  key={col.num}
                  opacity={dimmed ? 0.34 : 1}
                  className="motion-reduce:transition-none"
                  style={{ transition: 'opacity 280ms ease' }}
                >
                  {/* Column lane body */}
                  <rect
                    x={col.x}
                    y={boardY + headerH}
                    width={colW}
                    height={bodyH}
                    rx={0}
                    fill="#ffffff"
                    fillOpacity="0.88"
                    stroke="#cbd5e1"
                    strokeWidth="1.1"
                  />
                  {/* Column header strip */}
                  <path
                    d={`M ${col.x} ${boardY + 5} Q ${col.x} ${boardY} ${col.x + 5} ${boardY} L ${col.x + colW - 5} ${boardY} Q ${col.x + colW} ${boardY} ${col.x + colW} ${boardY + 5} L ${col.x + colW} ${boardY + headerH} L ${col.x} ${boardY + headerH} Z`}
                    fill={col.headerBg}
                  />
                  <g transform={`translate(${col.x + 13}, ${boardY + 13})`}>
                    <ColumnIcon kind={col.icon} color="#e2e8f0" />
                  </g>
                  <text
                    x={col.x + 24}
                    y={boardY + 16.5}
                    fontFamily="monospace"
                    fontSize="8.8"
                    fontWeight="800"
                    fill="#f8fafc"
                  >
                    {col.num} {col.label}
                  </text>

                  {/* Magnetic Work Order Ticket Card */}
                  <g filter={`url(#${cardShadow})`}>
                    <rect
                      x={col.x + 8}
                      y={boardY + headerH + 16}
                      width={colW - 16}
                      height={74}
                      rx={5}
                      fill="#fffdf7"
                      stroke={col.accent}
                      strokeWidth="1.2"
                    />
                    <rect
                      x={col.x + 8}
                      y={boardY + headerH + 16}
                      width={colW - 16}
                      height={6}
                      rx={2}
                      fill={col.accent}
                    />
                    {/* Magnetic push-pin */}
                    <circle
                      cx={col.x + colW / 2}
                      cy={boardY + headerH + 15}
                      r={4.2}
                      fill={dimmed ? '#64748b' : col.accent}
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                    {/* Ticket ID */}
                    <text
                      x={col.x + colW / 2}
                      y={boardY + headerH + 37}
                      textAnchor="middle"
                      fontFamily="monospace"
                      fontSize="9.4"
                      fontWeight="800"
                      fill="#0f172a"
                    >
                      {col.ticketId}
                    </text>
                    {/* Tiny metadata lines */}
                    <text
                      x={col.x + colW / 2}
                      y={boardY + headerH + 50}
                      textAnchor="middle"
                      fontFamily="monospace"
                      fontSize="7.4"
                      fontWeight="700"
                      fill="#475569"
                    >
                      {col.sub}
                    </text>
                    {/* Crisp pill status badge */}
                    <rect
                      x={col.x + 17}
                      y={boardY + headerH + 61}
                      width={colW - 34}
                      height={16}
                      rx={3}
                      fill={
                        !isBypass && idx >= 1
                          ? '#d1fae5'
                          : idx === 0
                            ? '#e0f2fe'
                            : '#f1f5f9'
                      }
                      stroke={
                        !isBypass && idx >= 1
                          ? '#059669'
                          : idx === 0
                            ? '#0284c7'
                            : '#94a3b8'
                      }
                      strokeWidth="0.9"
                    />
                    <text
                      x={col.x + colW / 2}
                      y={boardY + headerH + 72}
                      textAnchor="middle"
                      fontFamily="monospace"
                      fontSize="7.2"
                      fontWeight="800"
                      fill={
                        !isBypass && idx >= 1
                          ? '#065f46'
                          : idx === 0
                            ? '#075985'
                            : '#475569'
                      }
                    >
                      {col.tag}
                    </text>
                    {/* Emerald checkmark dot in lifecycle mode */}
                    {!isBypass && (
                      <g
                        transform={`translate(${col.x + colW - 14}, ${boardY + headerH + 29})`}
                      >
                        <circle
                          r={6}
                          fill="#059669"
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        <path
                          d="M-2.6,0 L-0.8,1.9 L2.8,-2"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                    )}
                  </g>
                </g>
              );
            })}

            {/* Connector arrows between Columns 01 -> 06 */}
            {[0, 1, 2, 3, 4].map((i) => {
              const x1 = columns[i].x + colW;
              const x2 = columns[i + 1].x;
              const cy = boardY + headerH + 54;
              const active = !isBypass || i === 0;
              return (
                <g key={`arr-${i}`} opacity={active ? 1 : 0.25}>
                  <line
                    x1={x1 - 1}
                    y1={cy}
                    x2={x2 - 2}
                    y2={cy}
                    stroke={active ? '#059669' : '#64748b'}
                    strokeWidth="2.4"
                    strokeDasharray={!isBypass ? '4 3' : undefined}
                    className={!isBypass ? `${uid}-flow` : undefined}
                    filter={!isBypass ? `url(#${glowFilter})` : undefined}
                  />
                  <polygon
                    points={`${x2 - 4},${cy - 4} ${x2 + 1},${cy} ${x2 - 4},${cy + 4}`}
                    fill={active ? '#059669' : '#64748b'}
                  />
                </g>
              );
            })}

            {/* Tilted Rubber Stamp over Column 02 (TRIAGE GATE) */}
            <g
              transform="translate(201, 134) rotate(-11)"
              className="motion-reduce:transition-none"
              style={{ transition: 'all 260ms ease' }}
            >
              <rect
                x={-44}
                y={-14}
                width={88}
                height={26}
                rx={4}
                fill={isBypass ? '#fff1f2' : '#ecfdf5'}
                fillOpacity="0.93"
                stroke={isBypass ? '#be123c' : '#047857'}
                strokeWidth="2.4"
              />
              <rect
                x={-40}
                y={-10}
                width={80}
                height={18}
                rx={2.5}
                fill="none"
                stroke={isBypass ? '#e11d48' : '#059669'}
                strokeWidth="1"
                strokeDasharray={isBypass ? '3 2' : undefined}
              />
              <text
                x={0}
                y={2.5}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="11.2"
                fontWeight="900"
                letterSpacing="1.2"
                fill={isBypass ? '#9f1239' : '#065f46'}
              >
                {isBypass ? 'BYPASSED' : 'APPROVED'}
              </text>
            </g>

            {/* DUP / REJECTED Inbox Tray directly below Column 02 */}
            <g opacity={isBypass ? 0.3 : 1}>
              <line
                x1={201.5}
                y1={160}
                x2={201.5}
                y2={176}
                stroke="#64748b"
                strokeWidth="1.6"
                strokeDasharray="3 3"
              />
              <polygon points="198,174 205,174 201.5,180" fill="#64748b" />
              <rect
                x={147}
                y={180}
                width={109}
                height={48}
                rx={5}
                fill="#e2e8f0"
                stroke="#475569"
                strokeWidth="1.3"
                strokeDasharray="4 2"
              />
              <text
                x={201.5}
                y={197}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="8.2"
                fontWeight="800"
                fill="#334155"
              >
                DUP / REJECTED
              </text>
              <rect
                x={160}
                y={203}
                width={83}
                height={18}
                rx={3}
                fill="#f8fafc"
                stroke="#94a3b8"
                strokeWidth="0.9"
              />
              <text
                x={201.5}
                y={215}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="7.5"
                fontWeight="700"
                fill="#475569"
              >
                DUP-40812 MERGED
              </text>
            </g>

            {/* Verbal Bypass Route + Yellow Sticky-Note -> LOST HISTORY Void Tray */}
            <g opacity={isBypass ? 1 : 0.22}>
              {/* Dashed crimson bypass path slipping below Columns 02–05 */}
              <path
                d="M 82,160 L 82,196 Q 82,206 92,206 L 472,206"
                fill="none"
                stroke={isBypass ? '#be123c' : '#64748b'}
                strokeWidth={isBypass ? '3.4' : '2'}
                strokeDasharray="8 6"
                strokeLinecap="round"
                className={isBypass ? `${uid}-bypass-flow` : undefined}
              />
              <polygon
                points="468,200 480,206 468,212"
                fill={isBypass ? '#be123c' : '#64748b'}
              />

              {/* Crumpled Yellow Sticky-Note ("WhatsApp Call") */}
              <g
                transform="translate(322, 200) rotate(-3)"
                filter={`url(#${cardShadow})`}
              >
                <path
                  d="M -66,-22 L 66,-22 L 66,12 L 54,24 L -66,24 Z"
                  fill="#fef08a"
                  stroke="#ca8a04"
                  strokeWidth="1.2"
                />
                {/* Folded corner flap */}
                <polygon
                  points="54,24 54,12 66,12"
                  fill="#eab308"
                  stroke="#ca8a04"
                  strokeWidth="0.9"
                />
                {/* Red pushpin */}
                <circle
                  cx={0}
                  cy={-18}
                  r={4.2}
                  fill="#dc2626"
                  stroke="#7f1d1d"
                  strokeWidth="1"
                />
                <text
                  x={0}
                  y={-2}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="8.8"
                  fontWeight="800"
                  fill="#422006"
                >
                  &quot;WhatsApp Call&quot;
                </text>
                <text
                  x={0}
                  y={12}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontSize="7.4"
                  fontWeight="700"
                  fill="#713f12"
                >
                  NO WO • VERBAL FIX
                </text>
              </g>

              {/* LOST HISTORY • ZERO MTBF trash/void tray */}
              <rect
                x={484}
                y={180}
                width={242}
                height={48}
                rx={6}
                fill={isBypass ? '#4c0519' : '#334155'}
                stroke={isBypass ? '#fb7185' : '#64748b'}
                strokeWidth="2"
                strokeDasharray="6 4"
                filter={isBypass ? `url(#${glowFilter})` : undefined}
              />
              <rect
                x={492}
                y={187}
                width={226}
                height={34}
                rx={4}
                fill={isBypass ? '#881337' : '#1e293b'}
                opacity="0.82"
              />
              <text
                x={605}
                y={202}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="10"
                fontWeight="900"
                fill={isBypass ? '#fecdd3' : '#94a3b8'}
              >
                LOST HISTORY • ZERO MTBF
              </text>
              <text
                x={605}
                y={215}
                textAnchor="middle"
                fontFamily="monospace"
                fontSize="7.4"
                fontWeight="700"
                fill={isBypass ? '#fda4af' : '#94a3b8'}
              >
                UNRECORDED LABOR &amp; SPARES VOID
              </text>
            </g>
          </svg>
        </div>

        {/* High-contrast small KPI readout strip */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'دقة MTBF / MTTR' : 'MTBF / MTTR Trust'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isBypass ? 'text-rose-300' : 'text-emerald-300'
              }`}
            >
              {isBypass ? '0% — Blind' : '100% — Valid'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'سلامة سجل التراكم' : 'Backlog Integrity'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isBypass ? 'text-rose-300' : 'text-sky-300'
              }`}
            >
              {isBypass ? 'Unmeasured' : 'Tracked'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3 py-2 text-center">
            <div className="text-[11px] font-semibold text-slate-300">
              {isAr ? 'أثر التكاليف' : 'Asset Cost Ledger'}
            </div>
            <div
              dir="ltr"
              className={`mt-0.5 font-mono text-sm font-bold ${
                isBypass ? 'text-amber-300' : 'text-emerald-300'
              }`}
            >
              {isBypass ? 'Unallocated' : 'Per Asset'}
            </div>
          </div>
        </div>

        {/* 6 Stage Legend Chips */}
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {stages.map((s) => (
            <div
              key={s.num}
              className={`rounded-md border px-2.5 py-2 text-center text-xs ${
                isBypass && Number(s.num) >= 2
                  ? 'border-rose-300 bg-rose-50/70 text-rose-900 opacity-75 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-200'
                  : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100'
              }`}
            >
              <span
                dir="ltr"
                className="block font-mono text-[10px] font-bold text-slate-500 dark:text-slate-300"
              >
                {s.num}
              </span>
              <span className="mt-0.5 block font-bold">
                {isAr ? s.ar : s.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
