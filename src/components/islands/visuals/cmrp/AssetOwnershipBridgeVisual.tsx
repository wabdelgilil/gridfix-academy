import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface AssetOwnershipBridgeVisualProps {
  lang?: 'ar' | 'en';
}

type BridgeMode = 'silos' | 'shared';

export default function AssetOwnershipBridgeVisual({
  lang = 'ar',
}: AssetOwnershipBridgeVisualProps) {
  const [mode, setMode] = useState<BridgeMode>('shared');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const skyGradId = `${uid}-sky`;
  const riverGradId = `${uid}-river`;
  const opsIslandId = `${uid}-ops`;
  const maintIslandId = `${uid}-maint`;
  const skidGradId = `${uid}-skid`;
  const steelGradId = `${uid}-steel`;
  const voluteRiskId = `${uid}-vol-risk`;
  const voluteSafeId = `${uid}-vol-safe`;

  const isSilos = mode === 'silos';
  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'جسر الشراكة: التشغيل والصيانة فوق نهر الأعطال'
            : 'Ownership Bridge: Operations & Maintenance Over the Failure Gap'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          {isSilos ? 'Silo Wall' : 'TPM / ODR Bridge'}
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 286"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? isSilos
                ? 'جزر متباعدة بين التشغيل والصيانة وسقوط المضخة في النهر بسبب جدار اللوم'
                : 'جسر معلق متين يربط جزيرتي التشغيل والصيانة مع ركائز الملكية المشتركة'
              : isSilos
                ? 'Separated Operations and Maintenance islands with a blame wall causing plant assets to drop into the gap'
                : 'Sturdy suspension bridge locking Operations and Maintenance together with shared TPM asset ownership pillars'
          }
        >
          <defs>
            <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isSilos ? '#F4EDE4' : '#EEF6F8'} />
              <stop offset="100%" stopColor="#FAF7F0" />
            </linearGradient>

            <linearGradient id={riverGradId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isSilos ? '#94A3B8' : '#38BDF8'}
                stopOpacity="0.45"
              />
              <stop
                offset="100%"
                stopColor={isSilos ? '#475569' : '#0284C7'}
                stopOpacity="0.65"
              />
            </linearGradient>

            <linearGradient id={opsIslandId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>

            <linearGradient id={maintIslandId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#075985" />
            </linearGradient>

            <linearGradient id={skidGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="45%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            <linearGradient id={steelGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="55%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>

            <radialGradient id={voluteRiskId} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="45%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>

            <radialGradient id={voluteSafeId} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="45%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </radialGradient>
          </defs>

          {/* Sky backdrop */}
          <rect width="760" height="286" fill={`url(#${skyGradId})`} />

          {/* Sun disc */}
          <circle
            cx={isSilos ? 660 : 380}
            cy="52"
            r="26"
            fill={isSilos ? '#E2E8F0' : '#FDE68A'}
            opacity="0.7"
          />

          {/* River channel */}
          <rect
            x="0"
            y="216"
            width="760"
            height="70"
            fill={`url(#${riverGradId})`}
          />
          <path
            d="M 210 232 Q 260 226 310 232 T 410 232 T 510 232 T 600 232"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            opacity="0.55"
          />
          <path
            d="M 235 256 Q 285 250 335 256 T 435 256 T 535 256"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            opacity="0.4"
          />

          {/* Left Island: Operations */}
          <g>
            <path
              d="M 0 156 L 208 156 L 228 286 L 0 286 Z"
              fill={`url(#${opsIslandId})`}
            />
            <rect x="0" y="148" width="208" height="14" rx="4" fill="#F59E0B" />
            <text
              x="104"
              y="186"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="900"
              style={arabicTextStyle}
            >
              {isAr ? 'التشغيل (Ops)' : 'Operations'}
            </text>
            <text
              x="104"
              y="206"
              textAnchor="middle"
              fill="#FEF3C7"
              fontSize="9.8"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {isSilos
                ? isAr
                  ? '«أنا أشغّل فقط!»'
                  : '"I just run it!"'
                : isAr
                  ? 'فحص يومي + ODR'
                  : 'Daily checks + ODR'}
            </text>
          </g>

          {/* Right Island: Maintenance */}
          <g>
            <path
              d="M 552 156 L 760 156 L 760 286 L 532 286 Z"
              fill={`url(#${maintIslandId})`}
            />
            <rect
              x="552"
              y="148"
              width="208"
              height="14"
              rx="4"
              fill="#38BDF8"
            />
            <text
              x="656"
              y="186"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="14"
              fontWeight="900"
              style={arabicTextStyle}
            >
              {isAr ? 'الصيانة (Maint)' : 'Maintenance'}
            </text>
            <text
              x="656"
              y="206"
              textAnchor="middle"
              fill="#E0F2FE"
              fontSize="9.8"
              fontWeight="700"
              style={arabicTextStyle}
            >
              {isSilos
                ? isAr
                  ? '«أنت السبب في العطل!»'
                  : '"You broke it!"'
                : isAr
                  ? 'موثوقية + دعم فني'
                  : 'Reliability + coaching'}
            </text>
          </g>

          {/* Bridge towers */}
          <rect x="196" y="76" width="16" height="76" rx="3" fill="#334155" />
          <rect x="548" y="76" width="16" height="76" rx="3" fill="#334155" />
          <circle cx="204" cy="74" r="5" fill="#F59E0B" />
          <circle cx="556" cy="74" r="5" fill="#38BDF8" />

          {isSilos ? (
            <g>
              {/* Broken bridge halves drooping into the gap */}
              <path
                d="M 212 152 L 306 184 L 302 194 L 208 162 Z"
                fill="#64748B"
                stroke="#334155"
                strokeWidth="1.2"
              />
              <path
                d="M 548 152 L 454 184 L 458 194 L 552 162 Z"
                fill="#64748B"
                stroke="#334155"
                strokeWidth="1.2"
              />

              {/* Red blame wall pillars */}
              <rect
                x="218"
                y="92"
                width="12"
                height="58"
                rx="2"
                fill="#BE123C"
              />
              <rect
                x="530"
                y="92"
                width="12"
                height="58"
                rx="2"
                fill="#BE123C"
              />

              {/* Falling mini 3D ribbed motor + spiral centrifugal pump skid */}
              <g transform="translate(380, 196) rotate(22)">
                {/* Chamfered steel baseplate skid (bottom at y=0, top at y=-6) */}
                <polygon
                  points="-52,-6 52,-6 56,-2 56,0 -56,0 -56,-2"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Scaled 3D ribbed motor (scale=0.17, feet flush at y=-6, shaft cy=-20.45) */}
                <g transform="translate(-58, -48.84)">
                  <svg width="64.6" height="51" viewBox="0 0 380 300">
                    <RibbedMotorUnitSvg
                      failed={true}
                      label="Dropped Pump Motor"
                      className="h-full w-full"
                    />
                  </svg>
                </g>
                {/* Continuous shaft */}
                <rect
                  x="-1"
                  y="-22.6"
                  width="31"
                  height="4.3"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Bearing pedestal flush at y=-6 */}
                <path
                  d="M 7 -26 L 16 -26 L 16 -12 L 19 -6 L 4 -6 L 7 -12 Z"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Pump support foot flush at y=-6 */}
                <rect
                  x="23"
                  y="-11"
                  width="13"
                  height="5"
                  rx="0.8"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />
                {/* Vertical discharge nozzle & flange (OUT) */}
                <rect
                  x="31"
                  y="-41"
                  width="8"
                  height="13"
                  fill={`url(#${voluteRiskId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="28"
                  y="-43.8"
                  width="14"
                  height="3"
                  rx="0.7"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />
                {/* Horizontal suction nozzle & flange (IN) */}
                <rect
                  x="41"
                  y="-24.8"
                  width="9"
                  height="8.6"
                  fill={`url(#${voluteRiskId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="49.5"
                  y="-27.5"
                  width="3"
                  height="14"
                  rx="0.7"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />
                {/* 3D spiral centrifugal pump volute cutaway */}
                <path
                  d="M 31 -34 C 38.5 -33.5, 43.2 -27.5, 42.6 -20.45 C 42 -13, 36 -8.2, 28.8 -8.6 C 21.5 -9, 17 -14.5, 17.4 -21.5 C 17.8 -28.5, 23 -33.8, 31 -34 Z"
                  fill={`url(#${voluteRiskId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <circle
                  cx="30"
                  cy="-20.45"
                  r="8.8"
                  fill="#0f172a"
                  stroke="#fecdd3"
                  strokeWidth="0.8"
                />
                {/* Curved backward-swept impeller vanes (stalled) */}
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <path
                    key={deg}
                    d="M 30 -23 Q 34 -26.5 37.2 -24.2"
                    fill="none"
                    stroke="#fda4af"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    transform={`rotate(${deg} 30 -20.45)`}
                  />
                ))}
                <circle
                  cx="30"
                  cy="-20.45"
                  r="2.6"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.7"
                />
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={30 + 11.1 * Math.cos(rad)}
                      cy={-20.45 + 11.1 * Math.sin(rad)}
                      r="1"
                      fill="#f1f5f9"
                      stroke="#0f172a"
                      strokeWidth="0.45"
                    />
                  );
                })}
                <text
                  x="0"
                  y="-52"
                  textAnchor="middle"
                  fill="#9F1239"
                  fontSize="9.5"
                  fontWeight="900"
                  style={arabicTextStyle}
                >
                  {isAr ? 'أصل مهمل' : 'DROPPED ASSET'}
                </text>
              </g>

              {/* Splash droplets */}
              <circle cx="352" cy="222" r="4" fill="#FFFFFF" opacity="0.9" />
              <circle cx="408" cy="220" r="5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="380" cy="228" r="3" fill="#FFFFFF" opacity="0.9" />

              {/* Floating "Not My Job" pill */}
              <rect
                x="306"
                y="74"
                width="148"
                height="28"
                rx="14"
                fill="#FFF1F2"
                stroke="#BE123C"
                strokeWidth="1.6"
              />
              <text
                x="380"
                y="91.5"
                textAnchor="middle"
                fill="#9F1239"
                fontSize="10.5"
                fontWeight="900"
                style={arabicTextStyle}
              >
                {isAr ? '«دي مش شغلانتي!»' : '"Not My Job!"'}
              </text>
            </g>
          ) : (
            <g>
              {/* Suspension main cable */}
              <path
                d="M 204 74 Q 380 156 556 74"
                fill="none"
                stroke="#0F172A"
                strokeWidth="3.2"
              />

              {/* Vertical hanger cables */}
              {[256, 306, 356, 404, 454, 504].map((hx) => {
                const norm = (hx - 380) / 176;
                const cableY = 115 - norm * norm * 41;
                return (
                  <line
                    key={hx}
                    x1={hx}
                    y1={cableY}
                    x2={hx}
                    y2="148"
                    stroke="#334155"
                    strokeWidth="1.6"
                  />
                );
              })}

              {/* Sturdy locked bridge deck */}
              <rect
                x="208"
                y="148"
                width="344"
                height="16"
                rx="4"
                fill="#059669"
                stroke="#065F46"
                strokeWidth="1.8"
              />

              {/* Two joint TPM/OEE support pillars down into riverbed */}
              <rect
                x="304"
                y="164"
                width="16"
                height="62"
                fill="#065F46"
                rx="2"
              />
              <rect
                x="440"
                y="164"
                width="16"
                height="62"
                fill="#065F46"
                rx="2"
              />
              <text
                x="312"
                y="246"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="8.8"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                TPM
              </text>
              <text
                x="448"
                y="246"
                textAnchor="middle"
                fill="#0F172A"
                fontSize="8.8"
                fontWeight="800"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                OEE
              </text>

              {/* Safe steady 3D ribbed motor + spiral centrifugal pump skid flush on bridge deck (y=148) */}
              <g transform="translate(380, 148)">
                {/* Chamfered steel baseplate skid (bottom flush at y=0 / deck y=148) */}
                <polygon
                  points="-52,-6 52,-6 56,-2 56,0 -56,0 -56,-2"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                {/* Scaled 3D ribbed motor (scale=0.17, feet flush at y=-6, shaft cy=-20.45) */}
                <g transform="translate(-58, -48.84)">
                  <svg width="64.6" height="51" viewBox="0 0 380 300">
                    <RibbedMotorUnitSvg
                      failed={false}
                      label="Shared Pump Motor"
                      className="h-full w-full"
                    />
                  </svg>
                </g>
                {/* Continuous shaft */}
                <rect
                  x="-1"
                  y="-22.6"
                  width="31"
                  height="4.3"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Bearing pedestal flush at y=-6 */}
                <path
                  d="M 7 -26 L 16 -26 L 16 -12 L 19 -6 L 4 -6 L 7 -12 Z"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                {/* Pump support foot flush at y=-6 */}
                <rect
                  x="23"
                  y="-11"
                  width="13"
                  height="5"
                  rx="0.8"
                  fill={`url(#${steelGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />
                {/* Vertical discharge nozzle & flange (OUT) */}
                <rect
                  x="31"
                  y="-41"
                  width="8"
                  height="13"
                  fill={`url(#${voluteSafeId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="28"
                  y="-43.8"
                  width="14"
                  height="3"
                  rx="0.7"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />
                {/* Horizontal suction nozzle & flange (IN) */}
                <rect
                  x="41"
                  y="-24.8"
                  width="9"
                  height="8.6"
                  fill={`url(#${voluteSafeId})`}
                  stroke="#0f172a"
                  strokeWidth="0.9"
                />
                <rect
                  x="49.5"
                  y="-27.5"
                  width="3"
                  height="14"
                  rx="0.7"
                  fill={`url(#${skidGradId})`}
                  stroke="#0f172a"
                  strokeWidth="0.8"
                />
                {/* 3D spiral centrifugal pump volute cutaway */}
                <path
                  d="M 31 -34 C 38.5 -33.5, 43.2 -27.5, 42.6 -20.45 C 42 -13, 36 -8.2, 28.8 -8.6 C 21.5 -9, 17 -14.5, 17.4 -21.5 C 17.8 -28.5, 23 -33.8, 31 -34 Z"
                  fill={`url(#${voluteSafeId})`}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <circle
                  cx="30"
                  cy="-20.45"
                  r="8.8"
                  fill="#0f172a"
                  stroke="#a7f3d0"
                  strokeWidth="0.8"
                />
                {/* Curved backward-swept impeller vanes (running) */}
                <g
                  className="gf-spin-fast"
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '30px -20.45px',
                  }}
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M 30 -23 Q 34 -26.5 37.2 -24.2"
                      fill="none"
                      stroke="#6ee7b7"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      transform={`rotate(${deg} 30 -20.45)`}
                    />
                  ))}
                  <circle
                    cx="30"
                    cy="-20.45"
                    r="2.6"
                    fill={`url(#${skidGradId})`}
                    stroke="#0f172a"
                    strokeWidth="0.7"
                  />
                </g>
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={30 + 11.1 * Math.cos(rad)}
                      cy={-20.45 + 11.1 * Math.sin(rad)}
                      r="1"
                      fill="#f1f5f9"
                      stroke="#0f172a"
                      strokeWidth="0.45"
                    />
                  );
                })}
                <rect
                  x="-54"
                  y="-74"
                  width="108"
                  height="22"
                  rx="11"
                  fill="#ECFDF5"
                  stroke="#059669"
                  strokeWidth="1.4"
                />
                <text
                  x="0"
                  y="-59.5"
                  textAnchor="middle"
                  fill="#065F46"
                  fontSize="9.5"
                  fontWeight="900"
                  style={arabicTextStyle}
                >
                  {isAr ? 'أصل مشترك مستقر' : 'SHARED ASSET'}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Minimal airy control strip */}
      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('silos')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                isSilos
                  ? 'bg-rose-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-rose-50 hover:text-rose-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'جدار اللوم (Silos)' : 'Blame Wall (Silos)'}
            </button>
            <button
              type="button"
              onClick={() => setMode('shared')}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors motion-reduce:transition-none ${
                !isSilos
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? 'ملكية مشتركة (TPM)' : 'Shared Ownership (TPM)'}
            </button>
          </div>
          <span
            dir="ltr"
            className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300"
          >
            SMRP • ODR & Shared KPIs
          </span>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isSilos
            ? isAr
              ? 'عندما تُفصل أهداف الإنتاج عن الصيانة ينهار الجسر، ويسقط الأصل في فجوة اللوم المتبادل.'
              : 'When Ops and Maintenance chase conflicting targets, the bridge drops and critical assets fall into the blame gap.'
            : isAr
              ? 'توحيد المؤشرات (OEE والسلامة) وبرامج ODR يثبّت الجسر، فيصبح الأصل مسؤولية مشتركة للفريقين.'
              : 'Shared KPIs (OEE and safety) plus ODR lock the suspension bridge so both teams co-own every critical asset.'}
        </figcaption>
      </div>
    </figure>
  );
}
