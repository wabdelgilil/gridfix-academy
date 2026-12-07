import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch03HalfIntervalRule: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const formulaS = spring({ frame, fps, config: SPRING_CRISP });
  const goodStart = subBeats?.good ?? Math.floor(durationInFrames * 0.48);
  const isGoodPhase = frame >= goodStart;

  const badCursorX = interpolate(frame, [25, goodStart - 20], [90, 820], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });
  const goodCursorX = interpolate(frame, [goodStart + 10, durationInFrames - 30], [90, 820], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });

  return (
    <EditorialSheet
      courseCode="CMRP 1.2"
      chapterTitle="قاعدة نصف الفاصل (P-F / 2): لماذا نقسم على 2؟"
      figureCode="FIG 2.2"
      sheetLabel="SHEET 03 / 07"
      referenceNote="WORKED EXAMPLE: 30-DAY FAN BEARING"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px 46px',
          gap: 20,
        }}
      >
        {/* Top Formula Strip */}
        <div
          style={{
            border: `2px solid ${EDITORIAL.ink}`,
            backgroundColor: '#FFFFFF',
            padding: '20px 34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: formulaS,
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: EDITORIAL.brandBlue }}>
              INSPECTION FREQUENCY RULE
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 4 }}>
              مثال مروحة السحب: الفاصل الزمني <span style={{ fontFamily: IBM_MONO, color: EDITORIAL.brandBlue }}>30 يوماً</span> ← تردد الفحص الأمثل <span style={{ fontFamily: IBM_MONO, color: EDITORIAL.emerald }}>≤ 15 يوماً</span>
            </div>
          </div>
          <div
            style={{
              direction: 'ltr',
              fontFamily: IBM_MONO,
              fontSize: 34,
              fontWeight: 700,
              backgroundColor: EDITORIAL.paper,
              border: `1.5px solid ${EDITORIAL.ink}`,
              padding: '12px 24px',
              color: EDITORIAL.brandBlue,
            }}
          >
            T_inspect ≤ (P-F) / 2
          </div>
        </div>

        {/* Scenario A: BAD 45-Day Rounds (Missed Failure!) */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${!isGoodPhase ? EDITORIAL.redline : EDITORIAL.rule}`,
            borderRightWidth: 6,
            padding: '20px 28px',
            opacity: isGoodPhase ? 0.55 : 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.redline }}>
              ✕ خطأ شائع: الفحص كل 45 يوماً (أطول من الفاصل 30 يوماً)
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 700, color: EDITORIAL.redline }}>
              RESULT: UNDETECTED COLLAPSE!
            </span>
          </div>

          <svg width="100%" height="150" viewBox="0 0 920 150" style={{ direction: 'ltr' }}>
            <line x1="70" y1="90" x2="860" y2="90" stroke={EDITORIAL.ink} strokeWidth="3" />
            {/* Failure window (Day 5 to Day 35) falling completely BETWEEN Day 0 and Day 45! */}
            <rect x="170" y="55" width="440" height="70" fill="rgba(217, 72, 15, 0.14)" stroke={EDITORIAL.redline} strokeWidth="2" strokeDasharray="5 5" />
            <text x="390" y="44" textAnchor="middle" fill={EDITORIAL.redline} fontSize="15" fontFamily={IBM_MONO} fontWeight="700">
              P (DAY 5) ────── 30-DAY FAILURE WINDOW ────── F COLLAPSE (DAY 35)
            </text>
            {/* Inspection Round Markers: Day 0 and Day 45 */}
            {[
              { x: 90, label: 'ROUND 1 (DAY 0)' },
              { x: 750, label: 'ROUND 2 (DAY 45 — TOO LATE!)' },
            ].map((r) => (
              <g key={r.label}>
                <line x1={r.x} y1="60" x2={r.x} y2="122" stroke={EDITORIAL.ink} strokeWidth="3" />
                <circle cx={r.x} cy="90" r="8" fill={EDITORIAL.ink} />
                <text x={r.x} y="142" textAnchor="middle" fill={EDITORIAL.ink} fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                  {r.label}
                </text>
              </g>
            ))}
            {/* Moving time cursor */}
            <line x1={badCursorX} y1="20" x2={badCursorX} y2="130" stroke={EDITORIAL.redline} strokeWidth="2.5" />
          </svg>
        </div>

        {/* Scenario B: GOOD 15-Day Rounds (P-F / 2 catches fault & leaves 15 Net Days!) */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${isGoodPhase ? EDITORIAL.emerald : EDITORIAL.rule}`,
            borderRightWidth: 6,
            padding: '20px 28px',
            opacity: isGoodPhase ? 1 : 0.45,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 22, fontWeight: 700, color: EDITORIAL.emerald }}>
              ✓ القاعدة الصحيحة: الفحص كل 15 يوماً (P-F / 2)
            </span>
            <span style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 700, color: EDITORIAL.emerald }}>
              CAUGHT AT DAY 15 → 20 SAFE PLANNING DAYS LEFT!
            </span>
          </div>

          <svg width="100%" height="150" viewBox="0 0 920 150" style={{ direction: 'ltr' }}>
            <line x1="70" y1="90" x2="860" y2="90" stroke={EDITORIAL.ink} strokeWidth="3" />
            {/* Safe Net P-F Window highlighted in Emerald */}
            <rect x="310" y="55" width="300" height="70" fill="rgba(21, 128, 61, 0.16)" stroke={EDITORIAL.emerald} strokeWidth="2" />
            <text x="460" y="44" textAnchor="middle" fill={EDITORIAL.emerald} fontSize="15" fontFamily={IBM_MONO} fontWeight="700">
              DETECTED AT ROUND 2 → NET P-F PLANNING WINDOW (PLANNED REPAIR)
            </text>
            {[
              { x: 90, label: 'DAY 0', caught: false },
              { x: 310, label: 'DAY 15 (DETECTED!)', caught: true },
              { x: 530, label: 'DAY 30 (FIXED)', caught: false },
              { x: 750, label: 'DAY 45', caught: false },
            ].map((r) => (
              <g key={r.label}>
                <line x1={r.x} y1="60" x2={r.x} y2="122" stroke={r.caught ? EDITORIAL.emerald : EDITORIAL.brandBlue} strokeWidth="3" />
                <circle cx={r.x} cy="90" r={r.caught ? 10 : 7} fill={r.caught ? EDITORIAL.emerald : EDITORIAL.brandBlue} />
                <text x={r.x} y="142" textAnchor="middle" fill={r.caught ? EDITORIAL.emerald : EDITORIAL.ink} fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                  {r.label}
                </text>
              </g>
            ))}
            {isGoodPhase && (
              <line x1={goodCursorX} y1="20" x2={goodCursorX} y2="130" stroke={EDITORIAL.emerald} strokeWidth="2.5" />
            )}
          </svg>
        </div>
      </div>
    </EditorialSheet>
  );
};
