import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookShaftBreak: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame: frame - 8, fps, config: { damping: 18 } });
  const shaftJitter = frame > 55 && frame < 115 ? Math.sin(frame * 1.4) * 3 : 0;
  const crackProgress = interpolate(frame, [95, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cyclePulse = interpolate(frame, [160, 210], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <EditorialSheet
      courseCode="CMRP 3.3"
      chapterTitle="التحسين المستمر والتحليل الجذري للأعطال (RCA)"
      figureCode="FIG 3.3.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="RECURRING FAILURE TRAP // PUMP P-204"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: 32,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 20}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'inline-block',
              alignSelf: 'flex-start',
              padding: '6px 14px',
              borderRadius: 6,
              backgroundColor: 'rgba(220, 38, 38, 0.1)',
              border: '1px solid rgba(220, 38, 38, 0.3)',
              color: EDITORIAL.redline,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            لغز العطل المتكرر // المضخة P-204
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 48,
              lineHeight: 1.2,
              fontWeight: 900,
              color: EDITORIAL.ink,
            }}
          >
            غيّرنا العمود المكسور…
            <br />
            <span style={{ color: EDITORIAL.redline }}>فانكسر مرة أخرى بعد 3 أسابيع!</span>
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: 25,
              lineHeight: 1.65,
              color: EDITORIAL.inkMuted,
            }}
          >
            استبدال القطعة التالفة يعيد الماكينة للعمل اليوم، لكنه يعالج <strong>العَرَض</strong> فقط ويترك <strong>الجذر</strong> حياً ليدمر القطعة الجديدة.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              marginTop: 8,
            }}
          >
            <div
              style={{
                padding: '16px 20px',
                borderRadius: 10,
                backgroundColor: '#FFFFFF',
                border: `1px solid ${EDITORIAL.rule}`,
              }}
            >
              <div style={{ fontSize: 16, color: EDITORIAL.inkMuted, fontWeight: 700 }}>تكلفة إصلاح العَرَض</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: EDITORIAL.redline, marginTop: 4 }}>تتكرر كل شهر</div>
            </div>
            <div
              style={{
                padding: '16px 20px',
                borderRadius: 10,
                backgroundColor: '#FFFFFF',
                border: `1px solid ${EDITORIAL.brandBlue}`,
                opacity: 0.4 + 0.6 * cyclePulse,
              }}
            >
              <div style={{ fontSize: 16, color: EDITORIAL.inkMuted, fontWeight: 700 }}>هدف التحليل الجذري (RCA)</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: EDITORIAL.brandBlue, marginTop: 4 }}>اختفاء العطل نهائياً</div>
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2px solid ${EDITORIAL.rule}`,
            padding: 28,
            boxShadow: '0 14px 34px rgba(15, 23, 42, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'monospace', fontSize: 16, fontWeight: 700, color: EDITORIAL.inkMuted }}>
              FORENSIC CUTAWAY // PUMP SHAFT
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 15,
                fontWeight: 800,
                color: crackProgress > 0.5 ? EDITORIAL.redline : EDITORIAL.amber,
              }}
            >
              {crackProgress > 0.5 ? 'SHAFT SHEARED!' : 'TORSION STRESS'}
            </span>
          </div>

          <svg viewBox="0 0 460 260" style={{ width: '100%', height: 'auto' }}>
            <rect x="25" y="170" width="410" height="55" rx="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
            <rect x="48" y="80" width="110" height="90" rx="8" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <text x="72" y="130" fill="#334155" fontSize="16" fontWeight="bold" fontFamily="monospace">
              MOTOR
            </text>

            <g transform={`translate(0, ${shaftJitter})`}>
              <rect x="158" y="110" width="105" height="24" fill="#64748B" />
              <rect
                x={263 + crackProgress * 10}
                y={110 + crackProgress * 6}
                width="95"
                height="24"
                fill="#475569"
              />
              {crackProgress > 0.1 && (
                <path
                  d="M 262 106 L 268 122 L 260 138"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="4"
                  strokeDasharray="40"
                  strokeDashoffset={40 * (1 - crackProgress)}
                />
              )}
            </g>

            <rect x="315" y="84" width="60" height="86" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
            <text x="323" y="130" fill="#991B1B" fontSize="13" fontWeight="bold" fontFamily="monospace">
              BEARING
            </text>
            <text x="325" y="150" fill="#DC2626" fontSize="13" fontWeight="bold" fontFamily="monospace">
              138°C!
            </text>

            <text x="195" y="205" fill="#1E293B" fontSize="15" fontWeight="bold" fontFamily="monospace">
              WEEK 1: REPLACED  ──▶  WEEK 4: BROKEN AGAIN
            </text>
          </svg>
        </div>
      </div>
    </EditorialSheet>
  );
};
