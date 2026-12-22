import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME } from '../../design/tokens';

export const Ch02DegreePaths: React.FC = () => {
  const frame = useCurrentFrame();
  const stackA = interpolate(frame, [20, 220], [0, 36], { extrapolateRight: 'clamp' });
  const stackB = interpolate(frame, [60, 300], [0, 60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet title="مقارنة مساري الخبرة: 36 شهراً مقابل 60 شهراً" sectionTag="EXPERIENCE PATHS" sheetLabel="PMP 0.2 // 02 / 05">
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', gap: 32, alignItems: 'center' }}>
        <svg viewBox="0 0 920 360" style={{ width: '100%', height: 360, direction: 'ltr' }}>
          <line x1="80" y1="290" x2="840" y2="290" stroke="#0F172A" strokeWidth="3.5" />
          {/* 36 Months Bar */}
          <rect x="200" y={290 - stackA * 4} width="150" height={stackA * 4} fill="#064E3B" />
          <text x="275" y="275" textAnchor="middle" fill="#FFF" fontSize="22" fontWeight="bold">{Math.round(stackA)} شهراً</text>
          <text x="275" y="330" textAnchor="middle" fill={PMP_THEME.ink} fontSize="20" fontWeight="bold">🎓 بكالوريوس فأعلى (3 سنوات)</text>

          {/* 60 Months Bar */}
          <rect x="570" y={290 - stackB * 3.8} width="150" height={stackB * 3.8} fill="#D97706" />
          <text x="645" y="275" textAnchor="middle" fill="#FFF" fontSize="22" fontWeight="bold">{Math.round(stackB)} شهراً</text>
          <text x="645" y="330" textAnchor="middle" fill={PMP_THEME.ink} fontSize="20" fontWeight="bold">📜 دبلوم / ثانوي (5 سنوات)</text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
