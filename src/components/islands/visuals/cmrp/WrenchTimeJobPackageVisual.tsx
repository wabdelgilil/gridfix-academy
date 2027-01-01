import { useId, useState } from 'react';

interface WrenchTimeJobPackageVisualProps {
  lang?: 'ar' | 'en';
}

export default function WrenchTimeJobPackageVisual({
  lang = 'ar',
}: WrenchTimeJobPackageVisualProps) {
  const [planned, setPlanned] = useState(true);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const steelId = `${uid}-steel`;
  const innerId = `${uid}-inner`;
  const brassId = `${uid}-brass`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'اللوحة 1: صينية الجرّاح المُجهَّزة (منظور علوي) مقابل الفوضى الميدانية'
            : "Plate 1: Overhead Surgeon's Kitting Tray vs. Scattered Field Chaos"}
        </span>
        <div className="flex rounded-lg border border-slate-400/70 bg-white/80 p-0.5 text-[11px] font-bold dark:border-slate-600 dark:bg-slate-950">
          <button
            type="button"
            onClick={() => setPlanned(false)}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              !planned
                ? 'bg-rose-700 text-white'
                : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'مكتب فوضوي (28%)' : 'Chaotic Desk (28%)'}
          </button>
          <button
            type="button"
            onClick={() => setPlanned(true)}
            className={`cursor-pointer rounded-md px-3 py-1 transition-colors motion-reduce:transition-none ${
              planned
                ? 'bg-emerald-700 text-white'
                : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {isAr ? 'صينية مُجهَّزة (55%)' : 'Staged Tray (55%)'}
          </button>
        </div>
      </div>

      <div className="bg-[#F7F5F0] p-2 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 320"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'منظور علوي لصينية التجهيز المسبقة بأدواتها الهندسية الحقيقية مقارنة بالمكتب الفوضوي'
              : 'Overhead flat-lay illustration of a staged kitting tray with sculpted tools versus chaotic scattered desk'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="0.55"
                opacity="0.55"
              />
            </pattern>
            <linearGradient id={steelId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={planned ? '#e2e8f0' : '#e5d5d5'} />
              <stop offset="45%" stopColor={planned ? '#f8fafc' : '#efe3e3'} />
              <stop offset="100%" stopColor={planned ? '#94a3b8' : '#bfa5a5'} />
            </linearGradient>
            <linearGradient id={innerId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={planned ? '#cbd5e1' : '#dcc9c9'} />
              <stop offset="18%" stopColor={planned ? '#f1f5f9' : '#f7eeee'} />
              <stop offset="100%" stopColor={planned ? '#e2e8f0' : '#ebd9d9'} />
            </linearGradient>
            <linearGradient id={brassId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b45309" />
              <stop offset="50%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
          </defs>

          <rect width="760" height="320" rx="10" fill={`url(#${gridId})`} />

          {/* Overhead drafting table corner marks */}
          <path
            d="M 18 32 L 18 18 L 32 18"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
          <path
            d="M 742 32 L 742 18 L 728 18"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
          <path
            d="M 18 288 L 18 302 L 32 302"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
          />
          <path
            d="M 742 288 L 742 302 L 728 302"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
          />

          {/* Engraved editorial header line inside plate */}
          <text
            x="40"
            y="38"
            fontSize="10"
            fontWeight="800"
            fill="#475569"
            letterSpacing="1.6"
            fontFamily="ui-monospace, monospace"
          >
            {planned
              ? 'FIG. 4.3A — PRE-STAGED SURGICAL KITTING TRAY // WO-4312'
              : 'FIG. 4.3B — UNPLANNED FIELD DISPATCH // NO KITTING TRAY'}
          </text>
          <text
            x="720"
            y="38"
            textAnchor="end"
            fontSize="10.5"
            fontWeight="800"
            fill={planned ? '#047857' : '#be123c'}
            fontFamily="ui-monospace, monospace"
          >
            {planned
              ? 'WRENCH TIME: 55% (4.4h / 8h)'
              : 'WRENCH TIME: 28% (2.2h / 8h)'}
          </text>

          {/* Stainless steel tray outer frame & recessed bay */}
          <rect
            x="116"
            y="64"
            width="528"
            height="212"
            rx="22"
            fill="#0f172a"
            opacity="0.16"
          />
          <rect
            x="108"
            y="54"
            width="528"
            height="212"
            rx="22"
            fill={`url(#${steelId})`}
            stroke={planned ? '#64748b' : '#9f1239'}
            strokeWidth="2.2"
          />
          {/* Molded side handles */}
          <rect
            x="92"
            y="132"
            width="16"
            height="56"
            rx="6"
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="1.4"
          />
          <rect
            x="636"
            y="132"
            width="16"
            height="56"
            rx="6"
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="1.4"
          />

          {/* Recessed tray bed */}
          <rect
            x="128"
            y="72"
            width="488"
            height="176"
            rx="14"
            fill={`url(#${innerId})`}
            stroke={planned ? '#94a3b8' : '#fda4af'}
            strokeWidth="1.2"
          />

          {/* Subtle engraved compartment dividers when planned */}
          {planned && (
            <g stroke="#cbd5e1" strokeWidth="1.2" opacity="0.9">
              <line x1="292" y1="84" x2="292" y2="236" />
              <line x1="472" y1="84" x2="472" y2="236" />
              <line x1="142" y1="162" x2="282" y2="162" />
            </g>
          )}

          {/* 1. Sculpted SOP Blueprint Sheet */}
          <g
            transform={
              planned ? 'translate(148, 86)' : 'translate(152, 102) rotate(-14)'
            }
            className="transition-all duration-300 motion-reduce:transition-none"
          >
            <rect
              x="4"
              y="4"
              width="118"
              height="66"
              rx="2"
              fill="#0f172a"
              opacity="0.1"
            />
            <rect
              width="118"
              height="66"
              rx="2"
              fill="#ffffff"
              stroke="#0284c7"
              strokeWidth="1.4"
            />
            <rect width="118" height="16" fill="#0284c7" />
            <text
              x="8"
              y="11.8"
              fontSize="9.5"
              fontWeight="800"
              fill="#ffffff"
              fontFamily="ui-monospace, monospace"
            >
              SOP-P204-R3
            </text>
            {/* Tiny schematic lines */}
            <line
              x1="10"
              y1="24"
              x2="72"
              y2="24"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <line
              x1="10"
              y1="33"
              x2="96"
              y2="33"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1="10"
              y1="42"
              x2="88"
              y2="42"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            <line
              x1="10"
              y1="51"
              x2="64"
              y2="51"
              stroke="#94a3b8"
              strokeWidth="1.2"
            />
            {/* Tiny seal diagram */}
            <circle
              cx="96"
              cy="50"
              r="10"
              fill="none"
              stroke="#0284c7"
              strokeWidth="1.2"
            />
            <circle cx="96" cy="50" r="4" fill="#bae6fd" />
            {!planned && (
              <text
                x="58"
                y="46"
                textAnchor="middle"
                fontSize="14"
                fontWeight="900"
                fill="#dc2626"
                opacity="0.7"
                fontFamily="ui-monospace, monospace"
              >
                ? ?
              </text>
            )}
          </g>

          {/* 2. Sculpted Red LOTO Padlock & Warning Tag */}
          <g
            transform={
              planned ? 'translate(154, 174)' : 'translate(226, 178) rotate(18)'
            }
            className="transition-all duration-300 motion-reduce:transition-none"
          >
            {/* Brass shackle */}
            <path
              d="M 16 24 L 16 12 A 11 11 0 0 1 38 12 L 38 24"
              fill="none"
              stroke={`url(#${brassId})`}
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            {/* Red insulated padlock body */}
            <rect
              x="8"
              y="22"
              width="38"
              height="36"
              rx="6"
              fill="#be123c"
              stroke="#881337"
              strokeWidth="1.5"
            />
            <rect
              x="13"
              y="28"
              width="28"
              height="10"
              rx="2"
              fill="#fda4af"
              opacity="0.45"
            />
            <circle cx="27" cy="46" r="3.5" fill="#0f172a" />
            <rect x="25.5" y="46" width="3" height="6" fill="#0f172a" />

            {/* Hanging LOTO danger tag */}
            <g transform="translate(56, 8)">
              <polygon
                points="0,8 8,0 68,0 68,46 8,46 0,38"
                fill="#ffffff"
                stroke="#be123c"
                strokeWidth="1.4"
              />
              <circle
                cx="9"
                cy="23"
                r="3"
                fill="#e2e8f0"
                stroke="#94a3b8"
                strokeWidth="1"
              />
              <rect x="15" y="5" width="50" height="16" rx="2" fill="#be123c" />
              <text
                x="40"
                y="16.2"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#ffffff"
                fontFamily="ui-monospace, monospace"
              >
                DANGER
              </text>
              <line
                x1="20"
                y1="28"
                x2="60"
                y2="28"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <line
                x1="20"
                y1="36"
                x2="50"
                y2="36"
                stroke="#94a3b8"
                strokeWidth="1.2"
              />
            </g>
          </g>

          {/* 3. Sculpted Cartridge Mechanical Seal & Spiral Gasket */}
          {planned ? (
            <g className="transition-all duration-300 motion-reduce:transition-none">
              {/* Cartridge Mechanical Seal (top-middle) */}
              <g transform="translate(382, 134)">
                <circle
                  cx="0"
                  cy="0"
                  r="42"
                  fill="#0f172a"
                  opacity="0.1"
                  transform="translate(3,4)"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="42"
                  fill="#cbd5e1"
                  stroke="#475569"
                  strokeWidth="1.8"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="31"
                  fill="#64748b"
                  stroke="#334155"
                  strokeWidth="1.2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r="21"
                  fill="#f8fafc"
                  stroke="#1e293b"
                  strokeWidth="1.8"
                />
                {/* Viton O-Ring */}
                <circle
                  cx="0"
                  cy="0"
                  r="26"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="2.8"
                />
                {/* Flange bolt holes */}
                {[0, 90, 180, 270].map((deg) => (
                  <circle
                    key={deg}
                    cx={Math.cos((deg * Math.PI) / 180) * 36}
                    cy={Math.sin((deg * Math.PI) / 180) * 36}
                    r="3.2"
                    fill="#334155"
                  />
                ))}
                {/* Shaft bore */}
                <circle cx="0" cy="0" r="11" fill="#1e293b" />
              </g>
              {/* Spiral-Wound Gasket (lower-middle) */}
              <g transform="translate(382, 212)">
                <ellipse
                  cx="0"
                  cy="0"
                  rx="34"
                  ry="20"
                  fill="#d97706"
                  stroke="#92400e"
                  strokeWidth="1.5"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="25"
                  ry="13"
                  fill="#f1f5f9"
                  stroke="#78350f"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="0"
                  cy="0"
                  rx="20"
                  ry="10"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
              </g>
            </g>
          ) : (
            /* Ghost missing silhouette when unplanned */
            <g transform="translate(382, 146)">
              <circle
                cx="0"
                cy="0"
                r="42"
                fill="#fee2e2"
                opacity="0.7"
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text
                x="0"
                y="-4"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#991b1b"
                fontFamily="ui-monospace, monospace"
              >
                SEAL MISSING
              </text>
              <text
                x="0"
                y="13"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fill="#b91c1c"
                fontFamily="ui-monospace, monospace"
              >
                POACHED
              </text>
            </g>
          )}

          {/* 4. Sculpted Calibrated Torque Wrench */}
          {planned ? (
            <g transform="translate(500, 92) rotate(12 46 72)">
              {/* Shadow */}
              <rect
                x="40"
                y="28"
                width="16"
                height="122"
                rx="6"
                fill="#0f172a"
                opacity="0.12"
                transform="translate(4,5)"
              />
              {/* Ratchet head */}
              <circle
                cx="48"
                cy="22"
                r="18"
                fill="#64748b"
                stroke="#334155"
                strokeWidth="1.8"
              />
              <circle
                cx="48"
                cy="22"
                r="8"
                fill="#e2e8f0"
                stroke="#1e293b"
                strokeWidth="1.4"
              />
              <rect x="44" y="18" width="8" height="8" rx="1" fill="#334155" />
              {/* Chrome shaft */}
              <rect
                x="41"
                y="36"
                width="14"
                height="72"
                rx="2"
                fill="#cbd5e1"
                stroke="#475569"
                strokeWidth="1.4"
              />
              {/* Engraved Nm scale ticks */}
              {[48, 56, 64, 72, 80, 88, 96].map((ty) => (
                <line
                  key={ty}
                  x1="44"
                  y1={ty}
                  x2="52"
                  y2={ty}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              ))}
              {/* Teal knurled grip */}
              <rect
                x="38"
                y="106"
                width="20"
                height="44"
                rx="5"
                fill="#0f766e"
                stroke="#115e59"
                strokeWidth="1.6"
              />
              {[114, 121, 128, 135, 142].map((gy) => (
                <line
                  key={gy}
                  x1="40"
                  y1={gy}
                  x2="56"
                  y2={gy}
                  stroke="#5eead4"
                  strokeWidth="1"
                  opacity="0.5"
                />
              ))}
              {/* Calibration sticker */}
              <rect
                x="30"
                y="84"
                width="36"
                height="14"
                rx="2"
                fill="#fbbf24"
                stroke="#92400e"
                strokeWidth="0.8"
              />
              <text
                x="48"
                y="94.5"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="900"
                fill="#0f172a"
                fontFamily="ui-monospace, monospace"
              >
                65 Nm
              </text>
            </g>
          ) : (
            <g transform="translate(508, 112) rotate(-8 40 50)">
              <rect
                x="28"
                y="10"
                width="24"
                height="122"
                rx="8"
                fill="#fee2e2"
                opacity="0.7"
                stroke="#dc2626"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <text
                x="40"
                y="66"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#991b1b"
                fontFamily="ui-monospace, monospace"
              >
                NO
              </text>
              <text
                x="40"
                y="80"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill="#991b1b"
                fontFamily="ui-monospace, monospace"
              >
                TOOL
              </text>
            </g>
          )}

          {/* Hairline editorial callout leaders outside the tray (clean drafting-plate style) */}
          <g
            fontFamily="ui-monospace, monospace"
            fontSize="9.5"
            fontWeight="800"
            fill="#1e293b"
          >
            {/* Callout 1: SOP */}
            <polyline
              points="148,108 82,108 82,84"
              fill="none"
              stroke="#0284c7"
              strokeWidth="1.2"
            />
            <circle cx="148" cy="108" r="2.8" fill="#0284c7" />
            <text x="20" y="79" fill="#0369a1">
              01. SOP
            </text>

            {/* Callout 2: LOTO */}
            <polyline
              points="160,210 82,210 82,232"
              fill="none"
              stroke="#be123c"
              strokeWidth="1.2"
            />
            <circle cx="160" cy="210" r="2.8" fill="#be123c" />
            <text x="20" y="246" fill="#9f1239">
              02. LOTO
            </text>

            {/* Callout 3: Seal & Gasket */}
            <polyline
              points="424,134 456,102 468,102"
              fill="none"
              stroke={planned ? '#d97706' : '#dc2626'}
              strokeWidth="1.2"
            />
            <circle
              cx="424"
              cy="134"
              r="2.8"
              fill={planned ? '#d97706' : '#dc2626'}
            />
            <text
              x="382"
              y="294"
              textAnchor="middle"
              fill={planned ? '#92400e' : '#991b1b'}
            >
              {planned
                ? '03. KITTED SEAL & GASKET (VERIFIED)'
                : '03. MISSING SEAL — 1.8h WAIT'}
            </text>

            {/* Callout 4: Calibrated Torque Wrench */}
            <polyline
              points="566,144 662,144 662,102"
              fill="none"
              stroke={planned ? '#0f766e' : '#dc2626'}
              strokeWidth="1.2"
            />
            <circle
              cx="566"
              cy="144"
              r="2.8"
              fill={planned ? '#0f766e' : '#dc2626'}
            />
            <text x="668" y="96" fill={planned ? '#0f766e' : '#991b1b'}>
              04. TORQUE
            </text>
            <text x="668" y="110" fill="#475569" fontSize="9.5">
              {planned ? 'CAL. OK' : 'MISSING'}
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#EFECE4] px-5 py-2.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        {planned
          ? isAr
            ? 'عندما تكون الصينية كاملة قبل نزول الطاقم، يرتفع زمن الأداة الفعلي إلى 55% (4.4 ساعة عمل مباشر من وردية 8 ساعات) دون إهدار خطوة واحدة.'
            : 'When the tray is staged ahead of dispatch, Wrench Time reaches 55% (4.4 hands-on hours out of 8) with zero preventable stops.'
          : isAr
            ? 'بدون تجميع مسبق، تتحول الوردية إلى رحلات بحث عن مانع التسرب ومفتاح العزم وتصريح العزل، فيهبط زمن الأداة الفعلي إلى 28% (2.2 ساعة فقط).'
            : 'Without advance staging, the shift fractures into hunting seals, torque tools, and permits — dropping Wrench Time to 28% (just 2.2 hands-on hours).'}
      </figcaption>
    </figure>
  );
}
