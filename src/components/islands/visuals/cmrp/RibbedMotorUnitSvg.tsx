import { useId } from 'react';

interface RibbedMotorUnitSvgProps {
  /** Whether the motor unit has failed */
  failed: boolean;
  /** Accessible unit label (e.g., "Pump P-1") */
  label: string;
  /** Additional CSS classes for sizing */
  className?: string;
}

const COOLING_FIN_YS = [118, 134, 150, 166, 182, 198, 214];
const SHAFT_STRIPE_YS = [138, 150, 162, 174, 186, 198];

/**
 * Reusable 3D ribbed electric motor SVG modeled on CriticalMotorVisual.
 * Generates unique gradient/clipPath IDs per instance to prevent collisions
 * when multiple units render inside the same document.
 */
export default function RibbedMotorUnitSvg({
  failed,
  label,
  className = 'h-auto w-full max-w-[160px]',
}: RibbedMotorUnitSvgProps) {
  // React 19 useId may include colons; strip them for universal SVG url(#...) compatibility
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const bodyRunId = `${uid}-body-run`;
  const bodyFailId = `${uid}-body-fail`;
  const steelId = `${uid}-steel`;
  const shaftSteelId = `${uid}-shaft`;
  const hubRunId = `${uid}-hub-run`;
  const hubFailId = `${uid}-hub-fail`;
  const heatGlowId = `${uid}-heat`;
  const shaftClipId = `${uid}-shaft-clip`;

  return (
    <svg
      viewBox="0 0 380 300"
      className={className}
      style={{ direction: 'ltr' }}
      role="img"
      aria-label={`${label} - ${failed ? 'Failed' : 'Running'}`}
    >
      <defs>
        <linearGradient id={bodyRunId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="25%" stopColor="#1482DB" />
          <stop offset="75%" stopColor="#08467d" />
          <stop offset="100%" stopColor="#041e38" />
        </linearGradient>

        <linearGradient id={bodyFailId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="28%" stopColor="#dc2626" />
          <stop offset="75%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#35080f" />
        </linearGradient>

        <linearGradient id={steelId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="45%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <linearGradient id={shaftSteelId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="35%" stopColor="#94a3b8" />
          <stop offset="70%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        <radialGradient id={hubRunId} cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="55%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </radialGradient>

        <radialGradient id={hubFailId} cx="45%" cy="40%" r="62%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="50%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </radialGradient>

        <radialGradient id={heatGlowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ef4444" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
        </radialGradient>

        <clipPath id={shaftClipId}>
          <rect x="288" y="152" width="46" height="30" rx="2" />
        </clipPath>
      </defs>

      {/* Ground elliptical drop shadow */}
      <ellipse cx="182" cy="256" rx="132" ry="12" fill="rgba(15,23,42,0.26)" />

      {/* Rising vector heat/smoke wisps on failure (no emojis) */}
      {failed && (
        <g aria-hidden="true">
          <path
            d="M 272 106 Q 262 88 274 72 Q 286 58 276 42"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="5"
            strokeLinecap="round"
            className="gf-smoke-rise"
          />
          <path
            d="M 284 112 Q 294 94 282 78 Q 270 64 282 46"
            fill="none"
            stroke="#f97316"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="gf-smoke-rise-delay"
          />
        </g>
      )}

      {/* Main motor assembly: gentle micro-hum when running, one-shot stall jolt on trip */}
      <g
        key={failed ? 'fail' : 'run'}
        className={failed ? 'gf-wobble-once' : 'gf-motor-hum'}
      >
        {/* Mounting feet */}
        <rect
          x="82"
          y="230"
          width="38"
          height="22"
          rx="2"
          fill={`url(#${steelId})`}
          stroke="#0f172a"
          strokeWidth="2"
        />
        <rect
          x="218"
          y="230"
          width="38"
          height="22"
          rx="2"
          fill={`url(#${steelId})`}
          stroke="#0f172a"
          strokeWidth="2"
        />
        {/* Anchor bolts */}
        <rect x="92" y="246" width="18" height="4" rx="1" fill="#0f172a" />
        <rect x="228" y="246" width="18" height="4" rx="1" fill="#0f172a" />

        {/* Rear metal fan cowl */}
        <path
          d="M 46 112 Q 26 112 26 165 Q 26 218 46 218 L 76 218 L 76 112 Z"
          fill={`url(#${steelId})`}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
        {/* Fan cowl louver slots */}
        {[134, 152, 170, 188, 204].map((y) => (
          <line
            key={y}
            x1="36"
            y1={y}
            x2="58"
            y2={y}
            stroke="rgba(15,23,42,0.52)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ))}

        {/* Ribbed 3D motor stator body with smooth state crossfade */}
        <rect
          x="74"
          y="102"
          width="190"
          height="130"
          rx="9"
          fill={`url(#${bodyRunId})`}
          stroke="#0f172a"
          strokeWidth="2.4"
        />
        <rect
          x="74"
          y="102"
          width="190"
          height="130"
          rx="9"
          fill={`url(#${bodyFailId})`}
          stroke="#0f172a"
          strokeWidth="2.4"
          style={{
            opacity: failed ? 1 : 0,
            transition: 'opacity 320ms ease',
          }}
        />
        {/* Specular highlight band for 3D metallic sheen */}
        <line
          x1="84"
          y1="109"
          x2="254"
          y2="109"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Cooling fins */}
        {COOLING_FIN_YS.map((y) => (
          <g key={y}>
            <line
              x1="82"
              y1={y}
              x2="256"
              y2={y}
              stroke="rgba(4,20,38,0.62)"
              strokeWidth="4.2"
            />
            <line
              x1="82"
              y1={y - 2.5}
              x2="256"
              y2={y - 2.5}
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1.2"
            />
          </g>
        ))}

        {/* Top terminal box */}
        <rect
          x="136"
          y="70"
          width="66"
          height="34"
          rx="3"
          fill={`url(#${steelId})`}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
        <rect
          x="133"
          y="64"
          width="72"
          height="8"
          rx="2"
          fill="#cbd5e1"
          stroke="#0f172a"
          strokeWidth="1.8"
        />
        {/* Cable gland stub */}
        <rect
          x="160"
          y="56"
          width="18"
          height="9"
          rx="1.5"
          fill="#475569"
          stroke="#0f172a"
          strokeWidth="1.6"
        />

        {/* Front bearing housing / endshield flange */}
        <rect
          x="264"
          y="114"
          width="24"
          height="106"
          rx="3"
          fill={`url(#${steelId})`}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
        {/* Flange bolts */}
        {[128, 167, 206].map((y) => (
          <circle
            key={y}
            cx="276"
            cy={y}
            r="2.8"
            fill="#0f172a"
            opacity="0.7"
          />
        ))}

        {/* Thermal hotspot glow on bearing housing when failed */}
        {failed && (
          <ellipse
            cx="276"
            cy="167"
            rx="28"
            ry="44"
            fill={`url(#${heatGlowId})`}
            className="gf-pulse-heat"
          />
        )}

        {/* Steel rotating shaft */}
        <rect
          x="288"
          y="152"
          width="46"
          height="30"
          rx="2"
          fill={`url(#${shaftSteelId})`}
          stroke="#0f172a"
          strokeWidth="2"
        />

        {/* Animated shaft rotation bands clipped to shaft cylinder */}
        <g clipPath={`url(#${shaftClipId})`}>
          <g className={failed ? undefined : 'gf-shaft-scroll'}>
            {SHAFT_STRIPE_YS.map((y) => (
              <line
                key={y}
                x1="288"
                y1={y}
                x2="334"
                y2={y}
                stroke={
                  failed ? 'rgba(127,29,29,0.5)' : 'rgba(255,255,255,0.48)'
                }
                strokeWidth="2.4"
              />
            ))}
          </g>
        </g>

        {/* Front coupling / impeller rotor disc */}
        <circle
          cx="340"
          cy="167"
          r="26"
          fill={failed ? `url(#${hubFailId})` : `url(#${hubRunId})`}
          stroke="#0f172a"
          strokeWidth="2.2"
        />
        <circle
          cx="340"
          cy="167"
          r="20"
          fill="none"
          stroke={failed ? 'rgba(254,202,202,0.45)' : 'rgba(148,163,184,0.45)'}
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />

        {failed ? (
          <g aria-hidden="true">
            <path
              d="M 329 156 L 351 178 M 351 156 L 329 178"
              stroke="#fef08a"
              strokeWidth="4.6"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g className="gf-spin-fast" aria-hidden="true">
            {/* Invisible bounding circle keeps fill-box rotation centered on (340, 167) */}
            <circle cx="340" cy="167" r="24" fill="none" />
            <line
              x1="340"
              y1="147"
              x2="340"
              y2="187"
              stroke="#e2e8f0"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="320"
              y1="167"
              x2="360"
              y2="167"
              stroke="#e2e8f0"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle
              cx="340"
              cy="167"
              r="5.5"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="1.6"
            />
          </g>
        )}

        {/* Vibration sensor point with pulsing status beacon */}
        <g aria-hidden="true">
          <circle
            cx="276"
            cy="122"
            r="9"
            fill={failed ? '#ef4444' : '#22c55e'}
            opacity="0.4"
            className={failed ? 'gf-beacon-ping-alert' : 'gf-beacon-ping'}
          />
          <circle
            cx="276"
            cy="122"
            r="7"
            fill={failed ? '#ef4444' : '#16a34a'}
            stroke="#ffffff"
            strokeWidth="2"
          />
          <circle
            cx="276"
            cy="122"
            r="2.4"
            fill={failed ? '#fef08a' : '#dcfce7'}
          />
        </g>
      </g>
    </svg>
  );
}
