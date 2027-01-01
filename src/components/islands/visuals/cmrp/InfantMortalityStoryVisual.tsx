import { useEffect, useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface InfantMortalityStoryVisualProps {
  lang?: 'ar' | 'en';
}

type CulpritKey = 'all' | 'align' | 'grease' | 'dust';

interface SceneCopy {
  short: string;
  title: string;
  caption: string;
  badge: string;
  badgeColor: string;
}

const VOLUTE_BOLT_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const IMPELLER_VANE_ANGLES = [0, 60, 120, 180, 240, 300];
const SKID_ANCHOR_XS = [28, 166, 336, 496];

interface PumpSkidIds {
  skidTop: string;
  skidFront: string;
  shaft: string;
  casing: string;
  volute: string;
  pipe: string;
  sealCool: string;
  sealWarn: string;
  sealFail: string;
  ball: string;
  brass: string;
  heatGlow: string;
  oilPuddle: string;
}

interface PumpSkidProps {
  ids: PumpSkidIds;
  mode: 'healthy' | 'overhaul' | 'errors' | 'failed';
  culprit: CulpritKey;
  isAr: boolean;
}

/**
 * Shared 3D metallic cutaway centrifugal pump skid assembly.
 * Coordinates live in a local 560x245 frame aligned so motor feet,
 * seal support, bearing pedestal, and volute foot sit flush on y = 204.
 */
function PumpSkidAssembly({ ids, mode, culprit, isAr }: PumpSkidProps) {
  const isHealthy = mode === 'healthy';
  const isOverhaul = mode === 'overhaul';
  const isErrors = mode === 'errors';
  const isFailed = mode === 'failed';

  const showAlignErr = isErrors && (culprit === 'all' || culprit === 'align');
  const showGreaseErr = isErrors && (culprit === 'all' || culprit === 'grease');
  const showDustErr = isErrors && (culprit === 'all' || culprit === 'dust');

  const coverShiftX = isOverhaul ? 54 : 0;
  const shaftOffsetY = showAlignErr ? 5 : 0;
  const impellerSpinning = isHealthy || isErrors;

  const sealCavityFill = isFailed
    ? `url(#${ids.sealFail})`
    : isOverhaul
      ? `url(#${ids.sealWarn})`
      : `url(#${ids.sealCool})`;

  const sealStroke = isFailed ? '#dc2626' : isOverhaul ? '#d97706' : '#059669';

  const spiderColor = isHealthy
    ? '#10b981'
    : showAlignErr
      ? '#ef4444'
      : isFailed
        ? '#dc2626'
        : '#eab308';

  const motorLabel = isAr ? 'المحرك الكهربائي' : 'Electric Motor';

  return (
    <g>
      {/* Ambient floor shadow beneath baseplate skid */}
      <ellipse cx="265" cy="235" rx="254" ry="8.5" fill="rgba(15,23,42,0.18)" />

      {/* 3D Chamfered Steel Baseplate Skid */}
      <polygon
        points="18,204 510,204 524,212 6,212"
        fill={`url(#${ids.skidTop})`}
        stroke="#0f172a"
        strokeWidth="1.2"
      />
      <rect
        x="6"
        y="212"
        width="518"
        height="16"
        rx="2"
        fill={`url(#${ids.skidFront})`}
        stroke="#0f172a"
        strokeWidth="1.4"
      />
      <line
        x1="8"
        y1="213.5"
        x2="522"
        y2="213.5"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.2"
      />
      {SKID_ANCHOR_XS.map((bx) => (
        <g key={bx}>
          <rect
            x={bx - 5}
            y="216"
            width="10"
            height="7"
            rx="1.5"
            fill="#cbd5e1"
            stroke="#0f172a"
            strokeWidth="1"
          />
          <line
            x1={bx - 2.5}
            y1="219.5"
            x2={bx + 2.5}
            y2="219.5"
            stroke="#334155"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* 1. Reused 3D Ribbed Electric Motor (feet flush at y = 204, shaft center y = 161.5) */}
      <svg
        x={10}
        y={78}
        width={190}
        height={150}
        viewBox="0 0 380 300"
        overflow="visible"
        style={{ direction: 'ltr' }}
      >
        <RibbedMotorUnitSvg
          failed={isFailed}
          label={motorLabel}
          className="h-full w-full"
        />
      </svg>

      {/* Drive Shaft — motor side */}
      <rect
        x="154"
        y="154.5"
        width="32"
        height="14"
        rx="1.2"
        fill={`url(#${ids.shaft})`}
        stroke="#0f172a"
        strokeWidth="1.3"
      />

      {/* Drive Shaft — pump side (visibly offset during misalignment error) */}
      <g
        transform={`translate(0, ${shaftOffsetY})`}
        style={{ transition: 'transform 0.3s ease' }}
      >
        <rect
          x="194"
          y="154.5"
          width="222"
          height="14"
          rx="1.2"
          fill={`url(#${ids.shaft})`}
          stroke="#0f172a"
          strokeWidth="1.3"
        />
      </g>

      {/* Misalignment dashed centerlines & warning ring at jaw coupling */}
      {showAlignErr && (
        <g aria-hidden="true">
          <line
            x1="146"
            y1="161.5"
            x2="232"
            y2="161.5"
            stroke="#0284c7"
            strokeWidth="1.4"
            strokeDasharray="4 3"
          />
          <line
            x1="146"
            y1="166.5"
            x2="232"
            y2="166.5"
            stroke="#dc2626"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <circle
            cx="190"
            cy="164"
            r="26"
            fill="none"
            stroke="#dc2626"
            strokeWidth="2"
            opacity="0.45"
            className="gf-beacon-ping-alert"
          />
        </g>
      )}

      {/* 2. Flexible Jaw Coupling */}
      <g>
        {/* Left coupling hub */}
        <rect
          x="170"
          y="142"
          width="15"
          height="39"
          rx="2.5"
          fill={`url(#${ids.casing})`}
          stroke="#0f172a"
          strokeWidth="1.4"
        />
        {/* Elastomeric spider insert */}
        <rect
          x="185"
          y={showAlignErr ? 148 : 145.5}
          width="10"
          height="32"
          rx="1.5"
          fill={spiderColor}
          stroke="#0f172a"
          strokeWidth="1.2"
        />
        {[151, 158, 165, 172].map((jy) => (
          <line
            key={jy}
            x1="185"
            y1={showAlignErr ? jy + 2.5 : jy}
            x2="195"
            y2={showAlignErr ? jy + 2.5 : jy}
            stroke="#0f172a"
            strokeWidth="1.3"
            opacity="0.55"
          />
        ))}
        {/* Right coupling hub (shifted/tilted in misalignment scene) */}
        <g
          transform={
            showAlignErr
              ? 'translate(0, 5) rotate(3.2 202 161.5)'
              : 'translate(0, 0)'
          }
          style={{ transition: 'transform 0.3s ease' }}
        >
          <rect
            x="195"
            y="142"
            width="15"
            height="39"
            rx="2.5"
            fill={`url(#${ids.casing})`}
            stroke={showAlignErr ? '#dc2626' : '#0f172a'}
            strokeWidth={showAlignErr ? '2' : '1.4'}
          />
          <circle cx="202.5" cy="149" r="2.1" fill="#0f172a" />
          <circle cx="202.5" cy="174" r="2.1" fill="#0f172a" />
        </g>
        <circle cx="177.5" cy="149" r="2.1" fill="#0f172a" />
        <circle cx="177.5" cy="174" r="2.1" fill="#0f172a" />
      </g>

      {/* 3. Cutaway Mechanical Seal Chamber */}
      <g>
        {/* Support foot flush on baseplate */}
        <rect
          x="250"
          y="194"
          width="30"
          height="10"
          rx="1"
          fill={`url(#${ids.skidFront})`}
          stroke="#0f172a"
          strokeWidth="1.2"
        />
        {/* Outer machined housing */}
        <rect
          x="224"
          y="128"
          width="82"
          height="66"
          rx="5"
          fill={`url(#${ids.casing})`}
          stroke="#0f172a"
          strokeWidth="1.6"
        />
        {/* Left bolted gland plate */}
        <rect
          x="218"
          y="132"
          width="8"
          height="58"
          rx="2"
          fill="#94a3b8"
          stroke="#0f172a"
          strokeWidth="1.2"
        />
        {[140, 182].map((gy) => (
          <rect
            key={gy}
            x="214"
            y={gy - 2.5}
            width="13"
            height="5"
            rx="1"
            fill="#334155"
            stroke="#0f172a"
            strokeWidth="0.9"
          />
        ))}
        {/* Cutaway fluid cavity */}
        <rect
          x="232"
          y="135"
          width="66"
          height="52"
          rx="3.5"
          fill={sealCavityFill}
          stroke={sealStroke}
          strokeWidth="1.8"
        />
        {/* Shaft segment inside seal chamber */}
        <rect
          x="227"
          y="154.5"
          width="76"
          height="14"
          fill={`url(#${ids.shaft})`}
          stroke="#0f172a"
          strokeWidth="1.1"
        />
        {/* Seal compression spring coils */}
        {[238, 243, 248, 253].map((sx) => (
          <g key={sx}>
            <line
              x1={sx}
              y1="148"
              x2={sx + 3}
              y2="154"
              stroke="#1e293b"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <line
              x1={sx}
              y1="175"
              x2={sx + 3}
              y2="169"
              stroke="#1e293b"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>
        ))}
        {/* Primary rotary & stationary seal faces */}
        <rect
          x="259"
          y="140"
          width="7"
          height="43"
          rx="1.5"
          fill={isFailed ? '#7f1d1d' : '#0f172a'}
          stroke="#f8fafc"
          strokeWidth="0.9"
        />
        <rect
          x="267"
          y="140"
          width="7"
          height="43"
          rx="1.5"
          fill={isFailed ? '#dc2626' : '#0284c7'}
          stroke="#f8fafc"
          strokeWidth="0.9"
        />
      </g>

      {/* Dark leaking oil / fluid puddle beneath mechanical seal on Scene 4 */}
      {isFailed && (
        <g aria-hidden="true">
          <path
            d="M 265 196 Q 270 205 265 210 Q 260 205 265 196 Z"
            fill="#1f2937"
            stroke="#0f172a"
            strokeWidth="0.8"
          />
          <path
            d="M 265 217 Q 269 224 265 228 Q 261 224 265 217 Z"
            fill="#374151"
            stroke="#0f172a"
            strokeWidth="0.7"
          />
          <ellipse
            cx="265"
            cy="236"
            rx="44"
            ry="7.5"
            fill={`url(#${ids.oilPuddle})`}
          />
          <ellipse
            cx="255"
            cy="234.5"
            rx="16"
            ry="2.2"
            fill="rgba(148,163,184,0.38)"
          />
          <path
            d="M 248 232 Q 243 224 249 216"
            fill="none"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
            className="gf-smoke-rise"
          />
        </g>
      )}

      {/* 4. Bearing Pedestal Housing (with over-grease cutaway & open cap for dust) */}
      <g>
        {/* Pedestal mounting foot flush on skid */}
        <rect
          x="324"
          y="192"
          width="52"
          height="12"
          rx="1"
          fill={`url(#${ids.skidFront})`}
          stroke="#0f172a"
          strokeWidth="1.3"
        />
        {/* Thermal glow behind bearing housing in over-grease or breakdown */}
        {(showGreaseErr || isFailed) && (
          <ellipse
            cx="350"
            cy="161.5"
            rx={isFailed ? 52 : 42}
            ry={isFailed ? 46 : 36}
            fill={`url(#${ids.heatGlow})`}
            className="gf-pulse-heat"
          />
        )}
        {/* Main machined bearing pedestal */}
        <rect
          x="316"
          y="132"
          width="68"
          height="60"
          rx="5"
          fill={`url(#${ids.casing})`}
          stroke={showGreaseErr ? '#ea580c' : isFailed ? '#dc2626' : '#0f172a'}
          strokeWidth={showGreaseErr || isFailed ? '2.2' : '1.6'}
        />

        {/* Over-greased orange chamber cutaway (Scene 3) */}
        {showGreaseErr ? (
          <g>
            <rect
              x="322"
              y="138"
              width="34"
              height="48"
              rx="3"
              fill="#ea580c"
              stroke="#7c2d12"
              strokeWidth="1.4"
            />
            {/* Stuffed steel balls inside thick orange grease */}
            {[146, 161.5, 177].map((by) => (
              <circle
                key={by}
                cx="339"
                cy={by}
                r="6"
                fill={`url(#${ids.ball})`}
                stroke="#431407"
                strokeWidth="1"
              />
            ))}
            {/* Trapped-heat wavy lines above bearing block */}
            {[326, 339, 352].map((hx, idx) => (
              <path
                key={hx}
                d={`M ${hx} 129 Q ${hx - 4} 123 ${hx} 118 Q ${hx + 4} 113 ${hx} 107`}
                fill="none"
                stroke="#ea580c"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.88"
                className={
                  idx % 2 === 0 ? 'gf-smoke-rise' : 'gf-smoke-rise-delay'
                }
              />
            ))}
          </g>
        ) : (
          <>
            {[144, 160, 176].map((ry) => (
              <line
                key={ry}
                x1="324"
                y1={ry}
                x2="376"
                y2={ry}
                stroke={isFailed ? '#7f1d1d' : '#1e293b'}
                strokeWidth="2.4"
                opacity={isFailed ? '0.6' : '0.45'}
              />
            ))}
          </>
        )}

        {/* Oil sight glass */}
        <circle
          cx="364"
          cy="177"
          r="7"
          fill="#0f172a"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        <path
          d="M 358 177 A 6 6 0 0 0 370 177 Z"
          fill={isFailed ? '#7f1d1d' : showGreaseErr ? '#ea580c' : '#eab308'}
        />

        {/* Open bearing inspection cap + falling dust particles (Scene 3 dust) */}
        {showDustErr && (
          <g>
            {/* Open slot revealing ball bearings */}
            <rect
              x="358"
              y="130"
              width="22"
              height="9"
              rx="1.5"
              fill="#0f172a"
              stroke="#475569"
              strokeWidth="1.1"
            />
            {[363, 369, 375].map((bx) => (
              <circle
                key={bx}
                cx={bx}
                cy="135"
                r="2.8"
                fill={`url(#${ids.ball})`}
              />
            ))}
            {/* Tilted flipped-open metal cap */}
            <rect
              x="375"
              y="120"
              width="16"
              height="5"
              rx="1"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="1.1"
              transform="rotate(-28 375 125)"
            />
            {/* Falling dust & grit specks */}
            {[
              { x: 361, y: 112, r: 2.1, d: '0s' },
              { x: 367, y: 106, r: 2.5, d: '0.35s' },
              { x: 373, y: 115, r: 1.9, d: '0.7s' },
              { x: 364, y: 121, r: 2.2, d: '1.05s' },
            ].map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y}
                r={p.r}
                fill="#78350f"
                stroke="#fef3c7"
                strokeWidth="0.5"
                className="gf-dust"
                style={{ animationDelay: p.d }}
              />
            ))}
          </g>
        )}

        {/* Active failure rising smoke wisps above hot bearing housing */}
        {isFailed && (
          <g aria-hidden="true">
            <path
              d="M 338 128 Q 328 108 340 90 Q 350 74 340 56"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="4.8"
              strokeLinecap="round"
              className="gf-smoke-rise"
            />
            <path
              d="M 358 126 Q 368 106 356 88 Q 346 72 358 54"
              fill="none"
              stroke="#f97316"
              strokeWidth="3.2"
              strokeLinecap="round"
              className="gf-smoke-rise-delay"
            />
          </g>
        )}
      </g>

      {/* 5. Sculpted 3D Spiral Centrifugal Pump Volute */}
      <g>
        {/* Top flanged discharge riser (OUT) */}
        <rect
          x="426"
          y="58"
          width="30"
          height="58"
          fill={`url(#${ids.pipe})`}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        <rect
          x="418"
          y="50"
          width="46"
          height="9"
          rx="2"
          fill="#cbd5e1"
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        {[425, 457].map((fx) => (
          <rect
            key={fx}
            x={fx - 2}
            y="46"
            width="4"
            height="5"
            fill="#334155"
          />
        ))}
        {/* Discharge flow arrow (OUT) */}
        {isFailed ? (
          <g aria-hidden="true">
            <path
              d="M 433 26 L 449 42 M 449 26 L 433 42"
              stroke="#dc2626"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <text
              x="441"
              y="18"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="800"
              fill="#dc2626"
            >
              NO FLOW
            </text>
          </g>
        ) : (
          <g aria-hidden="true">
            <path
              d="M 434 38 L 441 28 L 448 38 M 441 28 V 44"
              fill="none"
              stroke={isHealthy ? '#059669' : '#0284c7'}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="441"
              y="20"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="800"
              fill={isHealthy ? '#047857' : '#0369a1'}
            >
              OUT
            </text>
          </g>
        )}

        {/* Volute support foot flush on skid */}
        <polygon
          points="414,192 468,192 476,204 406,204"
          fill={`url(#${ids.skidFront})`}
          stroke="#0f172a"
          strokeWidth="1.4"
        />

        {/* Collar joining bearing pedestal to pump volute */}
        <rect
          x="384"
          y="122"
          width="16"
          height="78"
          rx="3"
          fill={`url(#${ids.casing})`}
          stroke="#0f172a"
          strokeWidth="1.5"
        />

        {/* Horizontal suction nozzle (IN) */}
        <rect
          x="472"
          y="146"
          width="38"
          height="31"
          rx="2"
          fill={`url(#${ids.pipe})`}
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        <rect
          x="508"
          y="138"
          width="9"
          height="47"
          rx="2"
          fill="#cbd5e1"
          stroke="#0f172a"
          strokeWidth="1.5"
        />
        {[145, 178].map((fy) => (
          <rect
            key={fy}
            x="516"
            y={fy - 2}
            width="4.5"
            height="4"
            fill="#334155"
          />
        ))}
        {/* Suction flow chevron (IN) */}
        {isFailed ? (
          <g aria-hidden="true">
            <path
              d="M 526 155 L 540 169 M 540 155 L 526 169"
              stroke="#dc2626"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        ) : (
          <g aria-hidden="true">
            <path
              d="M 538 155 L 528 161.5 L 538 168 M 528 161.5 H 548"
              fill="none"
              stroke={isHealthy ? '#059669' : '#0284c7'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="538"
              y="146"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="monospace"
              fontWeight="800"
              fill={isHealthy ? '#047857' : '#0369a1'}
            >
              IN
            </text>
          </g>
        )}

        {/* Sculpted outer spiral volute body */}
        <path
          d="M 396 161.5 A 45 45 0 1 1 441 206.5 L 441 203 H 401 Q 391 186 396 161.5 Z"
          fill={`url(#${ids.volute})`}
          stroke="#0f172a"
          strokeWidth="1.8"
        />

        {/* Cutaway impeller cavity (always exposed cleanly inside volute) */}
        <circle
          cx="441"
          cy="161.5"
          r="30"
          fill="#0b1220"
          stroke="#475569"
          strokeWidth="1.6"
        />

        {/* Curved spinning impeller vanes (view-box origin prevents swinging) */}
        <g
          className={impellerSpinning ? 'gf-spin' : undefined}
          style={{
            transformBox: 'view-box',
            transformOrigin: '441px 161.5px',
          }}
        >
          {IMPELLER_VANE_ANGLES.map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg} 441 161.5)`}
              d="M 441 161.5 Q 452 144 467 137 Q 459 158 441 161.5 Z"
              fill={isFailed ? '#991b1b' : `url(#${ids.shaft})`}
              stroke="#0f172a"
              strokeWidth="0.9"
            />
          ))}
          <circle
            cx="441"
            cy="161.5"
            r="7.2"
            fill={`url(#${ids.brass})`}
            stroke="#0f172a"
            strokeWidth="1.2"
          />
        </g>

        {/* Dashed alignment guide lines when front cover is unbolted (Scene 2) */}
        {isOverhaul && (
          <g aria-hidden="true">
            {[-35, 0, 35].map((dy) => (
              <line
                key={dy}
                x1="441"
                y1={161.5 + dy}
                x2={441 + coverShiftX}
                y2={161.5 + dy}
                stroke="#d97706"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
            ))}
          </g>
        )}

        {/* Volute front bolted cover ring with 8 hex flange bolts */}
        <g transform={`translate(${coverShiftX}, 0)`}>
          <circle
            cx="441"
            cy="161.5"
            r="40"
            fill={isOverhaul ? 'rgba(51,65,85,0.22)' : 'none'}
            stroke={isOverhaul ? '#d97706' : '#0f172a'}
            strokeWidth="2"
            strokeDasharray={isOverhaul ? '5 3' : undefined}
          />
          <circle
            cx="441"
            cy="161.5"
            r="39"
            fill="none"
            stroke="#334155"
            strokeWidth="6"
            opacity={isOverhaul ? '0.88' : '0.92'}
          />
          <circle
            cx="441"
            cy="161.5"
            r="32"
            fill="none"
            stroke="rgba(226,232,240,0.45)"
            strokeWidth="1.2"
          />
          {VOLUTE_BOLT_ANGLES.map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const bx = 441 + Math.cos(rad) * 35.5;
            const by = 161.5 + Math.sin(rad) * 35.5;
            return (
              <polygon
                key={deg}
                points={`${bx + 3.4},${by} ${bx + 1.7},${by + 3} ${bx - 1.7},${by + 3} ${bx - 3.4},${by} ${bx - 1.7},${by - 3} ${bx + 1.7},${by - 3}`}
                fill={isOverhaul && deg === 315 ? '#fbbf24' : '#e2e8f0'}
                stroke="#0f172a"
                strokeWidth="1"
              />
            );
          })}

          {/* Open-end brushed steel wrench locked RIGHT ON the top-right hex bolt (Scene 2) */}
          {isOverhaul && (
            <g transform="translate(466, 136) rotate(-52)">
              {/* Wrench shaft */}
              <rect
                x="5"
                y="-5"
                width="62"
                height="10"
                rx="3.5"
                fill={`url(#${ids.shaft})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              {/* Open jaw gripping the hex bolt at (0,0) */}
              <path
                d="M 12 -9 L -4 -9 L -7 -3 L 3 -3 L 3 3 L -7 3 L -4 9 L 12 9 Z"
                fill={`url(#${ids.shaft})`}
                stroke="#0f172a"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Ring end at far tip */}
              <circle
                cx="67"
                cy="0"
                r="8.5"
                fill={`url(#${ids.shaft})`}
                stroke="#0f172a"
                strokeWidth="1.5"
              />
              <circle
                cx="67"
                cy="0"
                r="4"
                fill="#F7F5F0"
                stroke="#0f172a"
                strokeWidth="1.1"
              />
            </g>
          )}
        </g>
      </g>
    </g>
  );
}

export default function InfantMortalityStoryVisual({
  lang = 'ar',
}: InfantMortalityStoryVisualProps) {
  const [scene, setScene] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [culprit, setCulprit] = useState<CulpritKey>('all');
  const isAr = lang === 'ar';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const scadaId = `${uid}-scada`;
  const ids: PumpSkidIds = {
    skidTop: `${uid}-skid-top`,
    skidFront: `${uid}-skid-front`,
    shaft: `${uid}-shaft`,
    casing: `${uid}-casing`,
    volute: `${uid}-volute`,
    pipe: `${uid}-pipe`,
    sealCool: `${uid}-seal-cool`,
    sealWarn: `${uid}-seal-warn`,
    sealFail: `${uid}-seal-fail`,
    ball: `${uid}-ball`,
    brass: `${uid}-brass`,
    heatGlow: `${uid}-heat`,
    oilPuddle: `${uid}-oil`,
  };

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setScene((prev) => (prev + 1) % 4);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const scenes: SceneCopy[] = isAr
    ? [
        {
          short: '1. سليمة 100%',
          title: 'السنة 5: المضخة تعمل بكفاءة تامة',
          caption:
            'بعد خمس سنوات من التشغيل الهادئ: الاهتزاز منخفض (0.9 mm/s)، الحرارة طبيعية (48°C)، والتدفق منتظم بلا أي تسريب.',
          badge: 'الحالة: سليمة تماماً',
          badgeColor:
            'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700',
        },
        {
          short: '2. الفك بالجدول',
          title: 'العمرة السنوية: فك مضخة سليمة بلا سبب',
          caption:
            'بحلول موعد الجدول الزمني فُتح غطاء الحلزون واستُبدلت قطع سليمة؛ تكلفت العمرة 185,000 جنيه وتوقف 36 ساعة ولم يُعثر على أي عطل.',
          badge: 'تكلفة العمرة: 185,000 جنيه',
          badgeColor:
            'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700',
        },
        {
          short: '3. 3 أخطاء خفية',
          title: 'أثناء إعادة التجميع: ثلاثة أخطاء بشرية غير مقصودة',
          caption:
            'ثلاث إصابات خفية تسللت لحظة التجميع: انحراف عمود 0.35 مم عند القارنة، زيادة شحم تحبس الحرارة بالمحمل، وغبار يدخل الكراسي المفتوحة.',
          badge: 'أعطال مستحثة بالصيانة',
          badgeColor:
            'bg-blue-100 text-[#0c5ba0] border-blue-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700',
        },
        {
          short: '4. انهيار بعد 11 يوم',
          title: 'النتيجة بعد 11 يوماً فقط من إعادة التشغيل',
          caption:
            'سخن بيت المحمل وانهار مانع التسرب وتسرّب الزيت مع ارتفاع الاهتزاز إلى 6.4 mm/s والحرارة إلى 94.2°C — هذا جوهر وفيات الرضع (النمط F — 68%).',
          badge: 'توقف اضطراري: Pattern F',
          badgeColor:
            'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-700',
        },
      ]
    : [
        {
          short: '1. Healthy',
          title: 'Year 5: The pump is running smoothly',
          caption:
            'Five years of calm service: low vibration (0.9 mm/s), cool bearing temperature (48°C), and steady leak-free flow.',
          badge: 'Status: Healthy 100%',
          badgeColor:
            'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700',
        },
        {
          short: '2. Dismantle',
          title: 'Calendar overhaul: opening a healthy pump',
          caption:
            'When Year 5 arrived, the crew unbolted the volute cover and replaced healthy parts — 185,000 EGP and 36 hours stopped with zero faults found.',
          badge: 'Cost: 185,000 EGP',
          badgeColor:
            'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700',
        },
        {
          short: '3. 3 Errors',
          title: 'During reassembly: three hidden human errors',
          caption:
            'Three maintenance-induced defects slipped in: 0.35 mm coupling misalignment, over-greasing trapping heat, and grit entering the open bearing.',
          badge: 'Maintenance-Induced Defects',
          badgeColor:
            'bg-blue-100 text-[#0c5ba0] border-blue-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700',
        },
        {
          short: '4. Day 11 Fail',
          title: 'Result: bearing failure just 11 days after restart',
          caption:
            'Bearing heat spiked to 94.2°C, vibration jumped to 6.4 mm/s, and the seal leaked dark oil — Infant Mortality (Pattern F — 68%) in action.',
          badge: 'Emergency Stop: Pattern F',
          badgeColor:
            'bg-rose-100 text-rose-900 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-700',
        },
      ];

  const current = scenes[scene];
  const dim = (key: Exclude<CulpritKey, 'all'>) =>
    culprit === 'all' || culprit === key ? 1 : 0.25;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#D9480F] dark:text-[#fb923c]">
            {isAr
              ? 'FIG 1.2 // قصة مصورة في 4 مشاهد'
              : 'FIG 1.2 // 4-Scene Visual Story'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'كيف تُتلف العمرة غير المبررة مضخة سليمة؟'
              : 'How an unnecessary overhaul ruins a healthy pump'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setAutoPlay((prev) => !prev)}
          className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-bold transition motion-reduce:transition-none ${
            autoPlay
              ? 'border-[#D9480F] bg-[#D9480F] text-white'
              : 'border-slate-400 bg-white text-slate-800 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100'
          }`}
        >
          {autoPlay
            ? isAr
              ? 'إيقاف العرض التلقائي'
              : 'Stop Auto-Play'
            : isAr
              ? 'تشغيل القصة تلقائياً'
              : 'Auto-Play Story'}
        </button>
      </div>

      <div className="grid grid-cols-2 border-b border-slate-300 sm:grid-cols-4 dark:border-slate-700">
        {scenes.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setScene(idx);
            }}
            className={`cursor-pointer border-b-2 px-3 py-2.5 text-center text-xs font-bold transition motion-reduce:transition-none ${
              scene === idx
                ? 'border-[#D9480F] bg-white text-[#D9480F] dark:bg-slate-800 dark:text-[#fb923c]'
                : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400'
            }`}
          >
            {s.short}
          </button>
        ))}
      </div>

      <div className="p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h4 className="!m-0 text-sm font-bold text-slate-900 sm:text-base dark:text-slate-100">
            {current.title}
          </h4>
          <span
            className={`rounded border px-2.5 py-0.5 text-[11px] font-bold ${current.badgeColor}`}
          >
            {current.badge}
          </span>
        </div>

        <div className="overflow-hidden rounded-md border border-slate-300 bg-[#F7F5F0] p-2.5 shadow-inner dark:border-slate-700 dark:bg-slate-950/60">
          <svg
            viewBox="0 0 720 290"
            className="mx-auto h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={current.title}
          >
            <defs>
              <pattern
                id={gridId}
                width="20"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 20 0 L 0 0 0 20"
                  fill="none"
                  stroke="rgba(100,116,139,0.14)"
                  strokeWidth="0.7"
                />
              </pattern>

              <linearGradient
                id={ids.skidTop}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient
                id={ids.skidFront}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#475569" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={ids.shaft} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="30%" stopColor="#cbd5e1" />
                <stop offset="68%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id={ids.casing} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="45%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <radialGradient id={ids.volute} cx="38%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="32%" stopColor="#475569" />
                <stop offset="76%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <linearGradient id={ids.pipe} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="40%" stopColor="#f1f5f9" />
                <stop offset="75%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient
                id={ids.sealCool}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#d1fae5" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
              <linearGradient
                id={ids.sealWarn}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fef3c7" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
              <linearGradient
                id={ids.sealFail}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fecaca" />
                <stop offset="55%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
              <radialGradient id={ids.ball} cx="32%" cy="28%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#1e293b" />
              </radialGradient>
              <radialGradient id={ids.brass} cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#854d0e" />
              </radialGradient>
              <radialGradient id={ids.heatGlow} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.82" />
                <stop offset="55%" stopColor="#f97316" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
              </radialGradient>
              <radialGradient id={ids.oilPuddle} cx="45%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#334155" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#0f172a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0.7" />
              </radialGradient>
              <linearGradient id={scadaId} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#090d14" />
              </linearGradient>
            </defs>

            {/* Engineering drafting grid */}
            <rect
              x="0"
              y="0"
              width="720"
              height="290"
              fill={`url(#${gridId})`}
            />

            {/* SCENE 1: HEALTHY 100% */}
            {scene === 0 && (
              <g>
                <g transform="translate(4, 24) scale(0.92)">
                  <PumpSkidAssembly
                    ids={ids}
                    mode="healthy"
                    culprit="all"
                    isAr={isAr}
                  />
                </g>

                {/* Crisp dark-bezel healthy LED status badge */}
                <rect
                  x="522"
                  y="56"
                  width="184"
                  height="168"
                  rx="10"
                  fill={`url(#${scadaId})`}
                  stroke="#059669"
                  strokeWidth="2.4"
                />
                <rect
                  x="534"
                  y="70"
                  width="160"
                  height="20"
                  rx="4"
                  fill="#052e16"
                />
                <circle cx="546" cy="80" r="4" fill="#22c55e" />
                <text
                  x="620"
                  y="83.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#4ade80"
                >
                  STATUS: OK • YEAR 5
                </text>

                <rect
                  x="534"
                  y="98"
                  width="160"
                  height="46"
                  rx="4"
                  fill="#020617"
                  stroke="#1e293b"
                  strokeWidth="1"
                />
                <path
                  d="M 542 121 Q 556 112 570 121 T 598 121 T 626 121 T 654 121 T 686 121"
                  fill="none"
                  stroke="#22c55e"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />

                <text
                  x="574"
                  y="170"
                  textAnchor="middle"
                  fontSize="14"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#4ade80"
                >
                  0.9 mm/s
                </text>
                <text
                  x="656"
                  y="170"
                  textAnchor="middle"
                  fontSize="14"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#38bdf8"
                >
                  48°C
                </text>
                <text
                  x="574"
                  y="187"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  VIB
                </text>
                <text
                  x="656"
                  y="187"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  TEMP
                </text>

                <rect
                  x="534"
                  y="196"
                  width="160"
                  height="18"
                  rx="3"
                  fill="#064e3b"
                />
                <text
                  x="614"
                  y="208.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#a7f3d0"
                >
                  NORMAL OPERATION
                </text>
              </g>
            )}

            {/* SCENE 2: CALENDAR OVERHAUL (UNBOLTED COVER + WRENCH + INVOICE) */}
            {scene === 1 && (
              <g>
                {/* Left YEAR 5 Calendar Card */}
                <rect
                  x="16"
                  y="74"
                  width="108"
                  height="136"
                  rx="8"
                  fill="#cbd5e1"
                />
                <rect
                  x="12"
                  y="68"
                  width="108"
                  height="136"
                  rx="8"
                  fill="#fffbeb"
                  stroke="#d97706"
                  strokeWidth="2"
                />
                <rect
                  x="12"
                  y="68"
                  width="108"
                  height="30"
                  rx="6"
                  fill="#d97706"
                />
                {[30, 52, 74, 96].map((rx) => (
                  <rect
                    key={rx}
                    x={rx}
                    y="60"
                    width="5.5"
                    height="14"
                    rx="2.75"
                    fill={`url(#${ids.shaft})`}
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                ))}
                <text
                  x="66"
                  y="87"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  CALENDAR PM
                </text>
                <text
                  x="66"
                  y="134"
                  textAnchor="middle"
                  fontSize="21"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#92400e"
                >
                  YEAR 5
                </text>
                <rect
                  x="22"
                  y="152"
                  width="88"
                  height="22"
                  rx="4"
                  fill="#dc2626"
                />
                <text
                  x="66"
                  y="166.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  OPEN PUMP
                </text>
                <text
                  x="66"
                  y="191"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill="#78350f"
                >
                  BY SCHEDULE
                </text>

                {/* Center Opened / Unbolted 3D Pump Skid */}
                <g transform="translate(128, 60) scale(0.71)">
                  <PumpSkidAssembly
                    ids={ids}
                    mode="overhaul"
                    culprit="all"
                    isAr={isAr}
                  />
                </g>

                {/* Right Dark Invoice Card */}
                <rect
                  x="552"
                  y="58"
                  width="156"
                  height="168"
                  rx="10"
                  fill={`url(#${scadaId})`}
                  stroke="#dc2626"
                  strokeWidth="2.4"
                />
                <rect
                  x="564"
                  y="72"
                  width="132"
                  height="18"
                  rx="3"
                  fill="#450a0a"
                />
                <text
                  x="630"
                  y="84.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#fca5a5"
                >
                  OVERHAUL INVOICE
                </text>
                <text
                  x="630"
                  y="124"
                  textAnchor="middle"
                  fontSize="21"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ef4444"
                >
                  185,000 EGP
                </text>
                <line
                  x1="566"
                  y1="138"
                  x2="694"
                  y2="138"
                  stroke="#334155"
                  strokeWidth="1"
                />
                <text
                  x="630"
                  y="160"
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#f8fafc"
                >
                  36h STOP
                </text>
                <text
                  x="630"
                  y="177"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  PLANNED OUTAGE
                </text>
                <rect
                  x="564"
                  y="192"
                  width="132"
                  height="20"
                  rx="4"
                  fill="#450a0a"
                  stroke="#b91c1c"
                  strokeWidth="1"
                />
                <text
                  x="630"
                  y="205.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#fca5a5"
                >
                  ZERO FAULTS
                </text>
              </g>
            )}

            {/* SCENE 3: 3 HIDDEN ERRORS (MISALIGNMENT, OVER-GREASING, DUST & DIRT) */}
            {scene === 2 && (
              <g>
                {/* Full reassembled 3D pump skid anchored below the 3 leader pills */}
                <g transform="translate(36, 48) scale(0.89)">
                  <PumpSkidAssembly
                    ids={ids}
                    mode="errors"
                    culprit={culprit}
                    isAr={isAr}
                  />
                </g>

                {/* Non-overlapping top leader pills & connector lines */}
                {/* Error 1: Misalignment at Jaw Coupling -> skid local (190,164) -> world (205,194) */}
                <g
                  opacity={dim('align')}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <polyline
                    points="116,52 116,66 205,66 205,168"
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx="205"
                    cy="170"
                    r="9.5"
                    fill="#dc2626"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x="205"
                    y="173.5"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    1
                  </text>
                  <rect
                    x="14"
                    y="12"
                    width="206"
                    height="40"
                    rx="7"
                    fill="#fef2f2"
                    stroke="#dc2626"
                    strokeWidth="1.8"
                  />
                  <text
                    x="117"
                    y="29"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#991b1b"
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? '1. خطأ المحاذاة' : '1. Misalignment'}
                  </text>
                  <text
                    x="117"
                    y="44"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#dc2626"
                  >
                    0.35 mm OFFSET
                  </text>
                </g>

                {/* Error 2: Over-greasing at Bearing Housing -> skid local (339,138) -> world (338,171) */}
                <g
                  opacity={dim('grease')}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <polyline
                    points="339,52 339,66 330,66 330,140"
                    fill="none"
                    stroke="#ea580c"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx="330"
                    cy="142"
                    r="9.5"
                    fill="#ea580c"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x="330"
                    y="145.5"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    2
                  </text>
                  <rect
                    x="236"
                    y="12"
                    width="206"
                    height="40"
                    rx="7"
                    fill="#fff7ed"
                    stroke="#ea580c"
                    strokeWidth="1.8"
                  />
                  <text
                    x="339"
                    y="29"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#9a3412"
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? '2. زيادة الشحم' : '2. Over-greasing'}
                  </text>
                  <text
                    x="339"
                    y="44"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#c2410c"
                  >
                    TRAPPED HEAT
                  </text>
                </g>

                {/* Error 3: Dust & Dirt entering open bearing cap -> skid local (369,130) -> world (364,164) */}
                <g
                  opacity={dim('dust')}
                  style={{ transition: 'opacity 0.25s ease' }}
                >
                  <polyline
                    points="564,52 564,66 372,66 372,140"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx="372"
                    cy="142"
                    r="9.5"
                    fill="#334155"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x="372"
                    y="145.5"
                    textAnchor="middle"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#ffffff"
                  >
                    3
                  </text>
                  <rect
                    x="458"
                    y="12"
                    width="248"
                    height="40"
                    rx="7"
                    fill="#f8fafc"
                    stroke="#475569"
                    strokeWidth="1.8"
                  />
                  <text
                    x="582"
                    y="29"
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill="#1e293b"
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? '3. دخول التراب' : '3. Dust & Dirt'}
                  </text>
                  <text
                    x="582"
                    y="44"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#475569"
                  >
                    OPEN BEARING
                  </text>

                  {/* Circular detail zoom badge showing open raceway + grit particles */}
                  <line
                    x1="373"
                    y1="158"
                    x2="582"
                    y2="188"
                    stroke="#475569"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx="628"
                    cy="184"
                    r="52"
                    fill="#ffffff"
                    stroke="#334155"
                    strokeWidth="2.4"
                  />
                  <text
                    x="628"
                    y="150"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="800"
                    fill="#334155"
                  >
                    4× DETAIL
                  </text>
                  <path
                    d="M 594 188 A 34 34 0 0 0 662 188"
                    fill="none"
                    stroke={`url(#${ids.casing})`}
                    strokeWidth="10"
                  />
                  <path
                    d="M 594 188 A 34 34 0 0 0 662 188"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                  {[606, 628, 650].map((bx, i) => (
                    <circle
                      key={bx}
                      cx={bx}
                      cy={i === 1 ? 200 : 193}
                      r="8"
                      fill={`url(#${ids.ball})`}
                      stroke="#0f172a"
                      strokeWidth="1.2"
                    />
                  ))}
                  {[608, 620, 634, 646].map((dx, i) => (
                    <circle
                      key={dx}
                      cx={dx}
                      cy={164 + (i % 2) * 5}
                      r={2.6}
                      fill="#78350f"
                      className="gf-dust"
                      style={{ animationDelay: `${i * 0.35}s` }}
                    />
                  ))}
                  <text
                    x="628"
                    y="222"
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill="#78350f"
                  >
                    GRIT
                  </text>
                </g>
              </g>
            )}

            {/* SCENE 4: DAY 11 BREAKDOWN */}
            {scene === 3 && (
              <g>
                <g transform="translate(4, 24) scale(0.92)">
                  <PumpSkidAssembly
                    ids={ids}
                    mode="failed"
                    culprit="all"
                    isAr={isAr}
                  />
                </g>

                {/* Right Dark Alarm Readout Card */}
                <rect
                  x="522"
                  y="56"
                  width="184"
                  height="168"
                  rx="10"
                  fill={`url(#${scadaId})`}
                  stroke="#dc2626"
                  strokeWidth="2.8"
                />
                <rect
                  x="534"
                  y="70"
                  width="160"
                  height="20"
                  rx="4"
                  fill="#450a0a"
                />
                <circle
                  cx="546"
                  cy="80"
                  r="4"
                  fill="#ef4444"
                  className="gf-beacon-ping-alert"
                />
                <text
                  x="620"
                  y="83.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#fca5a5"
                >
                  DAY 11: FAILED
                </text>

                <rect
                  x="534"
                  y="98"
                  width="160"
                  height="46"
                  rx="4"
                  fill="#020617"
                  stroke="#7f1d1d"
                  strokeWidth="1"
                />
                <path
                  d="M 542 121 L 552 103 L 564 139 L 576 102 L 588 139 L 600 104 L 612 138 L 624 103 L 636 139 L 648 106 L 660 135 L 674 114 L 686 126"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <text
                  x="574"
                  y="170"
                  textAnchor="middle"
                  fontSize="14"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#ef4444"
                >
                  6.4 mm/s
                </text>
                <text
                  x="656"
                  y="170"
                  textAnchor="middle"
                  fontSize="14"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#fb923c"
                >
                  94.2°C
                </text>
                <text
                  x="574"
                  y="187"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  VIB
                </text>
                <text
                  x="656"
                  y="187"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fill="#94a3b8"
                >
                  TEMP
                </text>

                <rect
                  x="534"
                  y="196"
                  width="160"
                  height="18"
                  rx="3"
                  fill="#7f1d1d"
                />
                <text
                  x="614"
                  y="208.5"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight="800"
                  fill="#fef2f2"
                >
                  EMERGENCY STOP
                </text>
              </g>
            )}
          </svg>
        </div>

        {scene === 2 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                ['all', isAr ? 'اعرض الثلاثة معاً' : 'Show all 3'],
                ['align', isAr ? '1. خطأ المحاذاة' : '1. Misalignment'],
                ['grease', isAr ? '2. زيادة الشحم' : '2. Over-greasing'],
                ['dust', isAr ? '3. دخول التراب' : '3. Dust & dirt'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCulprit(key)}
                className={`cursor-pointer rounded border px-3 py-1 text-xs font-bold transition motion-reduce:transition-none ${
                  culprit === key
                    ? 'border-[#1482DB] bg-[#1482DB] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#1482DB] dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <p className="!mb-0 !mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {current.caption}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-300/80 pt-3 dark:border-slate-700">
          <button
            type="button"
            disabled={scene === 0}
            onClick={() => {
              setAutoPlay(false);
              setScene((s) => Math.max(0, s - 1));
            }}
            className="cursor-pointer rounded border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-800 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {isAr ? 'المشهد السابق' : 'Previous'}
          </button>
          <span
            className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400"
            dir="ltr"
          >
            SCENE {scene + 1} / 4
          </span>
          <button
            type="button"
            disabled={scene === 3}
            onClick={() => {
              setAutoPlay(false);
              setScene((s) => Math.min(3, s + 1));
            }}
            className="cursor-pointer rounded border border-[#1482DB] bg-[#1482DB] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f6fc0] disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
          >
            {isAr ? 'المشهد التالي' : 'Next'}
          </button>
        </div>
      </div>
    </figure>
  );
}
