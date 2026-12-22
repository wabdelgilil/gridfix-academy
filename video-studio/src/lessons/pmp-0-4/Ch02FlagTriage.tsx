import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02FlagTriage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const beltShift = interpolate(frame, [130, 230], [0, 280], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const flagDrop = spring({ frame: frame - 90, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="تكتيك الراية (Flag & Move On) — لا تغرق في سؤال واحد!"
      sectionTag="EXAM TRIAGE // 90s LIMIT"
      sheetLabel="PMP 0.4 // 02"
    >
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 1000 400" style={{ width: '100%', height: 400, direction: 'ltr' }}>
          {/* Conveyor Line */}
          <rect x="60" y="290" width="880" height="18" rx="9" fill="#CBD5E1" />

          {/* Moving Question Cards */}
          {[
            { x: 160 - beltShift, label: 'Q14 ✓', color: '#064E3B', bg: '#ECFDF5' },
            { x: 430 - beltShift, label: 'Q15 (صعب)', color: '#DC2626', bg: '#FEF2F2', flagged: true },
            { x: 700 - beltShift, label: 'Q16 ✓', color: '#0284C7', bg: '#E0F2FE' },
            { x: 970 - beltShift, label: 'Q17 ✓', color: '#064E3B', bg: '#ECFDF5' },
          ].map((q) => (
            <g key={q.label} transform={`translate(${q.x}, 145)`}>
              <rect width="190" height="135" rx="10" fill={q.bg} stroke={q.color} strokeWidth="3.5" />
              <text x="95" y="76" textAnchor="middle" fill={q.color} fontSize="22" fontWeight="bold">
                {q.label}
              </text>
              {q.flagged && flagDrop > 0.1 && (
                <g transform={`translate(145, ${-40 + flagDrop * 25})`}>
                  <line x1="0" y1="0" x2="0" y2="55" stroke="#0F172A" strokeWidth="4" />
                  <polygon points="2,2 44,14 2,26" fill="#EF4444" />
                </g>
              )}
            </g>
          ))}

          <text x="500" y="365" textAnchor="middle" fill={PMP_THEME.ink} fontSize="21" fontWeight="bold">
            تجاوز السؤال 90 ثانية؟ علّمه براية حمراء وتابع فوراً لتأمين الـ 160 سؤالاً السهلة!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
