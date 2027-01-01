import { useId, useState } from 'react';

interface BoilerFmeaVisualProps {
  lang?: 'ar' | 'en';
}

export default function BoilerFmeaVisual({
  lang = 'ar',
}: BoilerFmeaVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [selectedCase, setSelectedCase] = useState<'valve' | 'leak'>('valve');
  const [boilerPressure, setBoilerPressure] = useState(21);
  const isAr = lang === 'ar';
  const isValve = selectedCase === 'valve';

  const vesselId = `${uid}-vessel`;
  const steamId = `${uid}-steam`;
  const metalId = `${uid}-metal`;
  const waterId = `${uid}-water`;
  const dangerGlowId = `${uid}-glow`;
  const brassId = `${uid}-brass`;
  const springId = `${uid}-spring`;
  const ironId = `${uid}-iron`;

  const overMAWP = boilerPressure > 20;
  const gaugeAngle = -115 + ((boilerPressure - 10) / 14) * 230;
  const dripY = 178 + (boilerPressure - 10) * 1.1;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {/* Single-line learning objective banner */}
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'الهدف التعليمي: مقارنة التطور الفيزيائي لصمام أمان غلاية ملتصق (S=10) مقابل تسريب زيت خفيف (S=3) رغم انخفاض RPN الأول.'
          : 'Learning objective: Compare the physical failure progression of a seized boiler PSV (S=10) against a minor oil drip (S=3) despite its lower RPN.'}
      </div>

      <div className="space-y-4 p-5">
        {/* Case selector + pressure slider */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedCase('valve');
                setBoilerPressure(21);
              }}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                isValve
                  ? 'border-rose-700 bg-rose-700 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr
                ? 'صمام أمان غلاية ملتصق (RPN = 60)'
                : 'Seized Boiler PSV (RPN = 60)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedCase('leak');
                setBoilerPressure(14);
              }}
              className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
                !isValve
                  ? 'border-teal-700 bg-teal-700 text-white shadow-sm'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr
                ? 'تسريب جوان زيت خفيف (RPN = 180)'
                : 'Minor Oil Drip (RPN = 180)'}
            </button>
          </div>

          {isValve && (
            <div className="flex items-center gap-3 rounded-md border border-slate-300 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
              <label className="text-[11px] font-bold text-slate-700 dark:text-slate-200">
                {isAr ? 'ضغط البخار:' : 'Steam Pressure:'}
              </label>
              <input
                type="range"
                min={10}
                max={24}
                step={1}
                value={boilerPressure}
                onChange={(e) => setBoilerPressure(Number(e.target.value))}
                className="w-28 cursor-pointer accent-rose-600"
              />
              <span
                dir="ltr"
                className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-bold ${
                  overMAWP
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {boilerPressure} bar
              </span>
            </div>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:items-center">
          {/* Drafting paper cutaway SVG */}
          <div className="rounded-lg border border-slate-300/90 bg-[#F7F5F0] p-3 dark:border-slate-700 dark:bg-slate-950/60 lg:col-span-7">
            <svg
              viewBox="0 0 460 264"
              className="h-auto w-full"
              style={{ direction: 'ltr' }}
              role="img"
              aria-label="Boiler safety valve seized versus minor oil gasket drip comparison"
            >
              <defs>
                <linearGradient id={vesselId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="30%" stopColor="#94a3b8" />
                  <stop offset="65%" stopColor="#cbd5e1" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id={metalId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f8fafc" />
                  <stop offset="50%" stopColor="#94a3b8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id={ironId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#64748b" />
                  <stop offset="45%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient
                  id={brassId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="45%" stopColor="#d97706" />
                  <stop offset="100%" stopColor="#78350f" />
                </linearGradient>
                <linearGradient id={springId} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="35%" stopColor="#94a3b8" />
                  <stop offset="65%" stopColor="#f1f5f9" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id={waterId} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.9" />
                </linearGradient>
                <linearGradient id={steamId} x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop
                    offset="0%"
                    stopColor={overMAWP ? '#fb7185' : '#93c5fd'}
                    stopOpacity="0.45"
                  />
                  <stop
                    offset="100%"
                    stopColor={overMAWP ? '#e11d48' : '#cbd5e1'}
                    stopOpacity="0.15"
                  />
                </linearGradient>
                <radialGradient id={dangerGlowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e11d48" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#e11d48" stopOpacity="0" />
                </radialGradient>
              </defs>

              {isValve ? (
                <g transform="translate(0, 26)">
                  {overMAWP && (
                    <ellipse
                      cx="148"
                      cy="132"
                      rx="116"
                      ry="78"
                      fill={`url(#${dangerGlowId})`}
                    />
                  )}

                  {/* Ground shadow */}
                  <ellipse
                    cx="148"
                    cy="210"
                    rx="105"
                    ry="9"
                    fill="rgba(15,23,42,0.16)"
                  />

                  {/* Boiler shell */}
                  <rect
                    x="56"
                    y="72"
                    width="184"
                    height="132"
                    rx="22"
                    fill={`url(#${vesselId})`}
                    stroke={overMAWP ? '#be123c' : '#334155'}
                    strokeWidth={overMAWP ? '3.5' : '2'}
                  />
                  {/* Inner cavity */}
                  <rect
                    x="68"
                    y="84"
                    width="160"
                    height="108"
                    rx="14"
                    fill="#f8fafc"
                  />
                  {/* Steam zone */}
                  <rect
                    x="68"
                    y="84"
                    width="160"
                    height="56"
                    rx="14"
                    fill={`url(#${steamId})`}
                  />
                  {/* Water zone */}
                  <rect
                    x="68"
                    y="138"
                    width="160"
                    height="54"
                    rx="10"
                    fill={`url(#${waterId})`}
                  />
                  {/* Stress arcs if over MAWP */}
                  {overMAWP && (
                    <g stroke="#e11d48" strokeWidth="2.2" fill="none">
                      <path d="M 48 112 Q 40 132 48 152" />
                      <path d="M 248 112 Q 256 132 248 152" />
                    </g>
                  )}

                  {/* 3D Cutaway Spring-Loaded Pressure Safety Relief Valve (PSV) */}
                  <g>
                    {/* Lower boiler nozzle stub */}
                    <rect
                      x="133"
                      y="62"
                      width="30"
                      height="13"
                      fill={`url(#${ironId})`}
                      stroke="#1e293b"
                      strokeWidth="1.5"
                    />
                    {/* Flared side discharge horn */}
                    <path
                      d="M 164 46 L 204 42 Q 214 40 218 35 L 222 35 L 222 65 L 218 65 Q 214 60 204 58 L 164 56 Z"
                      fill={`url(#${metalId})`}
                      stroke="#334155"
                      strokeWidth="1.4"
                    />
                    {/* Horn inner dark bore */}
                    <ellipse
                      cx="222"
                      cy="50"
                      rx="3"
                      ry="12"
                      fill="#1e293b"
                      stroke="#475569"
                      strokeWidth="1"
                    />
                    {/* Inlet body & lower bolted flange */}
                    <rect
                      x="120"
                      y="58"
                      width="56"
                      height="8"
                      rx="1.5"
                      fill={`url(#${ironId})`}
                      stroke="#0f172a"
                      strokeWidth="1.3"
                    />
                    {/* Lower flange hex bolts */}
                    {[125, 171].map((bx) => (
                      <g key={`lb-${bx}`}>
                        <rect
                          x={bx - 3}
                          y="55"
                          width="6"
                          height="3"
                          rx="0.6"
                          fill="#e2e8f0"
                          stroke="#334155"
                          strokeWidth="0.9"
                        />
                        <rect
                          x={bx - 2.5}
                          y="66"
                          width="5"
                          height="3"
                          rx="0.6"
                          fill="#94a3b8"
                          stroke="#334155"
                          strokeWidth="0.8"
                        />
                      </g>
                    ))}
                    {/* Valve body shell */}
                    <rect
                      x="128"
                      y="36"
                      width="40"
                      height="22"
                      rx="2"
                      fill={`url(#${ironId})`}
                      stroke="#0f172a"
                      strokeWidth="1.4"
                    />
                    {/* Body-to-bonnet flanged joint */}
                    <rect
                      x="121"
                      y="31"
                      width="54"
                      height="6"
                      rx="1"
                      fill={`url(#${metalId})`}
                      stroke="#0f172a"
                      strokeWidth="1.3"
                    />
                    {/* Bonnet hex bolts */}
                    {[126, 170].map((bx) => (
                      <rect
                        key={`bb-${bx}`}
                        x={bx - 2.8}
                        y="27.5"
                        width="5.6"
                        height="3.5"
                        rx="0.6"
                        fill="#f1f5f9"
                        stroke="#334155"
                        strokeWidth="0.9"
                      />
                    ))}
                    {/* Tall flanged spring bonnet */}
                    <path
                      d="M 131 31 L 135 -4 L 161 -4 L 165 31 Z"
                      fill={`url(#${ironId})`}
                      stroke="#0f172a"
                      strokeWidth="1.4"
                    />
                    {/* Cutaway window inside bonnet */}
                    <rect
                      x="136"
                      y="0"
                      width="24"
                      height="31"
                      rx="1.5"
                      fill="#0f172a"
                      stroke="#475569"
                      strokeWidth="1"
                    />
                    {/* Cutaway window inside valve body */}
                    <rect
                      x="134"
                      y="37"
                      width="28"
                      height="21"
                      fill="#1e293b"
                    />
                    {/* Adjusting screw cap / top boss */}
                    <rect
                      x="139"
                      y="-13"
                      width="18"
                      height="9"
                      rx="2"
                      fill={`url(#${metalId})`}
                      stroke="#0f172a"
                      strokeWidth="1.3"
                    />
                    <rect
                      x="144"
                      y="-17"
                      width="8"
                      height="4"
                      rx="1"
                      fill={`url(#${brassId})`}
                      stroke="#451a03"
                      strokeWidth="1"
                    />
                    {/* Central valve stem / spindle */}
                    <rect
                      x="146"
                      y="-2"
                      width="4"
                      height="51"
                      fill={`url(#${metalId})`}
                      stroke="#1e293b"
                      strokeWidth="0.6"
                    />
                    {/* Helical coiled spring inside bonnet */}
                    <path
                      d="M 139 4 L 157 7 L 139 10 L 157 13 L 139 16 L 157 19 L 139 22 L 157 25 L 139 28"
                      fill="none"
                      stroke={`url(#${springId})`}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Brass spring washer */}
                    <rect
                      x="139"
                      y="27"
                      width="18"
                      height="3"
                      rx="0.8"
                      fill={`url(#${brassId})`}
                    />
                    {/* Brass tapered valve seat (lower bore) */}
                    <path
                      d="M 134 58 L 140 50 L 156 50 L 162 58 Z"
                      fill={`url(#${brassId})`}
                      stroke="#451a03"
                      strokeWidth="1.1"
                    />
                    {/* Brass valve disc seated down tightly */}
                    <path
                      d="M 138 44 L 158 44 L 155 51 L 141 51 Z"
                      fill={`url(#${brassId})`}
                      stroke="#451a03"
                      strokeWidth="1.1"
                    />
                    {/* Calcified scale deposit seizing disc to seat */}
                    <path
                      d="M 136 51 Q 139 47 142 51 Q 145 54 148 50 Q 151 54 154 50 Q 158 47 160 51 L 159 54 L 137 54 Z"
                      fill="#be123c"
                      stroke="#881337"
                      strokeWidth="0.9"
                    />
                    <circle cx="139" cy="51.5" r="1.4" fill="#fca5a5" />
                    <circle cx="157" cy="51.5" r="1.4" fill="#fca5a5" />
                    {/* Label pill positioned clear of bonnet cap */}
                    <rect
                      x="228"
                      y="39"
                      width="110"
                      height="18"
                      rx="4"
                      fill="#881337"
                    />
                    <text
                      x="283"
                      y="51"
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      PSV SEIZED (SCALE)
                    </text>
                  </g>

                  {/* Boiler labels */}
                  <text
                    x="148"
                    y="116"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill={overMAWP ? '#9f1239' : '#1e3a8a'}
                  >
                    {overMAWP ? 'OVERPRESSURE!' : 'STEAM SPACE'}
                  </text>
                  <text
                    x="148"
                    y="169"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#ffffff"
                  >
                    MAWP LIMIT: 20 bar
                  </text>

                  {/* Analog Pressure Gauge on right */}
                  <g>
                    <circle
                      cx="350"
                      cy="108"
                      r="50"
                      fill={`url(#${metalId})`}
                      stroke="#334155"
                      strokeWidth="2"
                    />
                    <circle cx="350" cy="108" r="42" fill="#0f172a" />
                    <path
                      d="M 318 128 A 36 36 0 1 1 382 128"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 372 80 A 36 36 0 0 1 382 128"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <g
                      transform={`rotate(${gaugeAngle.toFixed(1)} 350 108)`}
                      style={{
                        transition:
                          'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                      }}
                    >
                      <line
                        x1="350"
                        y1="114"
                        x2="350"
                        y2="78"
                        stroke="#f8fafc"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </g>
                    <circle cx="350" cy="108" r="5" fill="#eab308" />
                    <text
                      x="350"
                      y="136"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill={overMAWP ? '#fda4af' : '#7dd3fc'}
                    >
                      {boilerPressure} bar
                    </text>
                  </g>

                  {/* Pipe from boiler to gauge */}
                  <path d="M 240 108 H 300" stroke="#475569" strokeWidth="6" />

                  {/* Status readout tag */}
                  <rect
                    x="284"
                    y="174"
                    width="132"
                    height="32"
                    rx="6"
                    fill="#0f172a"
                  />
                  <text
                    x="350"
                    y="194"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#fda4af"
                  >
                    RPN 60 • AP = H
                  </text>
                </g>
              ) : (
                <g transform="translate(0, 20)">
                  {/* Ground shadow */}
                  <ellipse
                    cx="155"
                    cy="214"
                    rx="98"
                    ry="8"
                    fill="rgba(15,23,42,0.14)"
                  />

                  {/* Bolted Bearing Cap Cutaway Housing */}
                  <g>
                    {/* Stepped cast-iron mounting base */}
                    <path
                      d="M 58 172 L 252 172 L 246 184 L 64 184 Z"
                      fill={`url(#${ironId})`}
                      stroke="#0f172a"
                      strokeWidth="1.6"
                    />
                    {/* Lower bearing housing / oil sump body */}
                    <rect
                      x="76"
                      y="116"
                      width="158"
                      height="56"
                      rx="6"
                      fill={`url(#${vesselId})`}
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                    {/* Lower sump flange wings */}
                    <rect
                      x="60"
                      y="112"
                      width="190"
                      height="7"
                      rx="1.5"
                      fill={`url(#${ironId})`}
                      stroke="#0f172a"
                      strokeWidth="1.5"
                    />
                    {/* Upper bolted bearing cap (domed cast profile) */}
                    <path
                      d="M 60 112 L 60 105 L 82 105 Q 92 52 155 52 Q 218 52 228 105 L 250 105 L 250 112 Z"
                      fill={`url(#${vesselId})`}
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                    {/* Top breather plug / oil fill cap */}
                    <rect
                      x="147"
                      y="44"
                      width="16"
                      height="8"
                      rx="1.5"
                      fill={`url(#${brassId})`}
                      stroke="#451a03"
                      strokeWidth="1.1"
                    />
                    {/* Hex bolts clamping bearing cap to lower housing */}
                    {[71, 239].map((bx) => (
                      <g key={`cb-${bx}`}>
                        <rect
                          x={bx - 5}
                          y="97"
                          width="10"
                          height="8"
                          rx="1"
                          fill={`url(#${metalId})`}
                          stroke="#0f172a"
                          strokeWidth="1.2"
                        />
                        <line
                          x1={bx - 2}
                          y1="97"
                          x2={bx - 2}
                          y2="105"
                          stroke="#334155"
                          strokeWidth="0.9"
                        />
                        <line
                          x1={bx + 2}
                          y1="97"
                          x2={bx + 2}
                          y2="105"
                          stroke="#334155"
                          strokeWidth="0.9"
                        />
                        <rect
                          x={bx - 4}
                          y="119"
                          width="8"
                          height="6"
                          rx="1"
                          fill="#94a3b8"
                          stroke="#0f172a"
                          strokeWidth="1"
                        />
                      </g>
                    ))}
                    {/* Cutaway internal bearing chamber */}
                    <path
                      d="M 94 112 Q 98 66 155 66 Q 212 66 216 112 L 216 158 Q 216 164 208 164 L 102 164 Q 94 164 94 158 Z"
                      fill="#e2e8f0"
                      stroke="#475569"
                      strokeWidth="1.4"
                    />
                    {/* Oil sump with curved meniscus */}
                    <path
                      d="M 95 136 Q 112 141 155 139 Q 198 141 215 136 L 215 158 Q 215 163 208 163 L 102 163 Q 95 163 95 158 Z"
                      fill="#f59e0b"
                      opacity="0.78"
                    />
                    {/* Meniscus sheen highlight */}
                    <path
                      d="M 98 136 Q 116 140 155 138 Q 194 140 212 136"
                      fill="none"
                      stroke="#fef3c7"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    {/* Horizontal steel shaft protruding left/right */}
                    <rect
                      x="54"
                      y="102"
                      width="202"
                      height="20"
                      rx="2"
                      fill={`url(#${metalId})`}
                      stroke="#1e293b"
                      strokeWidth="1.4"
                    />
                    {/* Ball bearing silhouette cutaway */}
                    <g>
                      {/* Outer race */}
                      <circle
                        cx="155"
                        cy="112"
                        r="34"
                        fill="none"
                        stroke="#334155"
                        strokeWidth="6"
                      />
                      {/* Inner race */}
                      <circle
                        cx="155"
                        cy="112"
                        r="19"
                        fill={`url(#${metalId})`}
                        stroke="#1e293b"
                        strokeWidth="2.5"
                      />
                      {/* Bearing balls */}
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                        const rad = (deg * Math.PI) / 180;
                        return (
                          <circle
                            key={deg}
                            cx={155 + Math.cos(rad) * 26.5}
                            cy={112 + Math.sin(rad) * 26.5}
                            r="5"
                            fill={`url(#${metalId})`}
                            stroke="#0f172a"
                            strokeWidth="1.1"
                          />
                        );
                      })}
                      {/* Shaft end face centered inside inner race */}
                      <circle
                        cx="155"
                        cy="112"
                        r="11"
                        fill={`url(#${ironId})`}
                        stroke="#0f172a"
                        strokeWidth="1.4"
                      />
                      <circle cx="155" cy="112" r="3" fill="#cbd5e1" />
                    </g>
                    {/* Split elastomer gasket line between cap and housing */}
                    <line
                      x1="60"
                      y1="112"
                      x2="250"
                      y2="112"
                      stroke="#d97706"
                      strokeWidth="2.6"
                      strokeDasharray="6 2"
                    />
                    {/* Chamber & gasket labels */}
                    <text
                      x="155"
                      y="156"
                      textAnchor="middle"
                      fontSize="8.8"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill="#78350f"
                    >
                      LUBE SUMP (1 bar)
                    </text>
                    <rect
                      x="100"
                      y="24"
                      width="110"
                      height="16"
                      rx="3"
                      fill="#0f766e"
                    />
                    <text
                      x="155"
                      y="35"
                      textAnchor="middle"
                      fontSize="8.3"
                      fontFamily="monospace"
                      fontWeight="800"
                      fill="#ffffff"
                    >
                      OIL COVER GASKET
                    </text>
                  </g>

                  {/* Tiny oil drip weeping from split gasket seam into pan */}
                  <circle
                    cx="155"
                    cy={Math.min(198, dripY)}
                    r="4.5"
                    fill="#d97706"
                  />
                  <path
                    d="M 96 200 L 106 212 H 204 L 214 200 Z"
                    fill="#cbd5e1"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="114"
                    y="204"
                    width="82"
                    height="6"
                    rx="3"
                    fill="#d97706"
                    opacity="0.75"
                  />

                  {/* Right summary box */}
                  <rect
                    x="278"
                    y="72"
                    width="144"
                    height="84"
                    rx="8"
                    fill="#ffffff"
                    stroke="#0d9488"
                    strokeWidth="2"
                  />
                  <text
                    x="350"
                    y="98"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#0f766e"
                  >
                    NO SAFETY THREAT
                  </text>
                  <text
                    x="350"
                    y="118"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fill="#334155"
                  >
                    S=3 O=10 D=6
                  </text>
                  <text
                    x="350"
                    y="138"
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="#475569"
                  >
                    Housekeeping only
                  </text>

                  <rect
                    x="284"
                    y="174"
                    width="132"
                    height="32"
                    rx="6"
                    fill="#0f172a"
                  />
                  <text
                    x="350"
                    y="194"
                    textAnchor="middle"
                    fontSize="10.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#5eead4"
                  >
                    RPN 180 • AP = L
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Right verdict column */}
          <div className="space-y-3 lg:col-span-5">
            <div
              className={`rounded-lg border-s-4 bg-white p-4 shadow-sm dark:bg-slate-800/85 ${
                isValve ? 'border-rose-600' : 'border-teal-600'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-extrabold ${
                    isValve
                      ? 'text-rose-700 dark:text-rose-400'
                      : 'text-teal-700 dark:text-teal-400'
                  }`}
                >
                  {isValve
                    ? isAr
                      ? 'أولوية سلامة مطلقة #1'
                      : 'Priority #1 — Life Safety'
                    : isAr
                      ? 'أولوية ثانوية مجدولة'
                      : 'Secondary — Scheduled Repair'}
                </span>
                <span
                  dir="ltr"
                  className="rounded bg-[#0f172a] px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                >
                  {isValve ? 'S=10 O=2 D=3' : 'S=3 O=10 D=6'}
                </span>
              </div>

              <p className="!mb-0 !mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {isValve
                  ? isAr
                    ? `عندما يلتصق صمام الأمان بسبب الترسبات الكلسية، يتصاعد الضغط الداخلي فوق حد التصميم (20 بار) بلا أي مخرج، فيحدث انفجار كارثي يهدد الأرواح. الرقم ${60} لا يُبرر أبداً تأجيله.`
                    : `When scale seizes the relief valve closed, steam pressure climbs past the 20 bar MAWP with no escape path, risking a lethal rupture. A score of 60 never justifies delay.`
                  : isAr
                    ? 'تسريب الزيت البسيط يتكرر كل أسبوع فيرفع O إلى 10 وRPN إلى 180، لكن طاقته الكامنة منخفضة (ضغط جوي، لا خطر حريق أو توقف)، فيُجدول في العمرة القادمة.'
                    : 'Frequent weeping pushes O to 10 and RPN to 180, yet energy is minimal (ambient pressure, no fire or shutdown risk), so it waits cleanly for the planned outage.'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-300 bg-white/80 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              <strong className="font-bold text-slate-900 dark:text-white">
                {isAr ? 'القاعدة الذهبية: ' : 'Golden Rule: '}
              </strong>
              {isAr
                ? 'لا تفرز جدول FMEA أبداً حسب أكبر رقم RPN؛ افرزه أولاً حسب أعلى شدة (9 أو 10) ثم تصنيف AP = H.'
                : 'Never sort an FMEA sheet by highest RPN alone; sort first by Severity 9–10 and AP = H.'}
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
