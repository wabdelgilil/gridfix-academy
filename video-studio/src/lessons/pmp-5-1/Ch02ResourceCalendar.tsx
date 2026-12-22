import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ResourceCalendar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="تقويم الموارد (Resource Calendar) — منع تعارض الجداول"
      sectionTag="RESOURCE AVAILABILITY"
      sheetLabel="PMP 5.1 // 02 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* Calendar Grid */}
          <rect x={120} y={60} width={650} height={310} rx={12} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
          <rect x={120} y={60} width={650} height={54} rx={12} fill={PMP_THEME.emeraldDeep} />
          <text x={445} y={94} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
            تقويم توافر الفريق والمعدات (Resource Calendar)
          </text>

          {[
            { d: 'SUN', st: 'AVAILABLE ✓', c: '#ECFDF5', tc: PMP_THEME.emeraldDeep },
            { d: 'MON', st: 'CRANE BUSY', c: '#FEF3C7', tc: '#B45309' },
            { d: 'TUE', st: 'HOLIDAY ✕', c: '#FEF2F2', tc: '#DC2626' },
            { d: 'WED', st: 'AVAILABLE ✓', c: '#ECFDF5', tc: PMP_THEME.emeraldDeep },
          ].map((day, idx) => (
            <g key={day.d} transform={`translate(${150 + idx * 152}, 140)`}>
              <rect width={136} height={195} rx={8} fill={day.c} stroke={day.tc} strokeWidth={2} />
              <text x={68} y={36} textAnchor="middle" fill="#0F172A" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
                {day.d}
              </text>
              <text x={68} y={115} textAnchor="middle" fill={day.tc} fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                {day.st}
              </text>
            </g>
          ))}

          <CartoonCharacter x={955} y={295} scale={1.1} role="pm" mood="happy" facing="left" holding="clipboard" />
          <CartoonSpeechBubble x={955} y={135} w={215} text="لا تجدول عملاً في يوم الإجازة!" color="#064E3B" bg="#ECFDF5" />

          <text x={600} y={428} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            تقويم الموارد يحدد أوقات توافر كل مهندس ومعدة — وهو مدخل أساسي لحساب مدة الجدول!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
