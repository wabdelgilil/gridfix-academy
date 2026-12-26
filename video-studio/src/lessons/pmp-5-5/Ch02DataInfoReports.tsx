import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02DataInfoReports: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const s2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const s3 = spring({ frame: frame - 78, fps, config: SPRING_CRISP });
  const packetX = interpolate((frame % 90) / 90, [0, 1], [230, 890]);
  const wheelRot = (frame * 3) % 360;
  const bob = Math.sin(frame * 0.09) * 2;

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="تدفق الأداء: من البيانات الخام إلى قرار الراعي"
      figureCode="FIG 5.5 // DATA → INFO → REPORTS"
      sheetLabel="PMP 5.5 // 04 / 05"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Industrial Conveyor Belt with Rotating Rollers */}
          <rect x={95} y={295} width={1010} height={24} rx={12} fill="#1E293B" stroke="#475569" strokeWidth={2.5} />
          {[140, 290, 440, 590, 740, 890, 1040].map((cx) => (
            <g key={cx} transform={`translate(${cx}, 307) rotate(${wheelRot})`}>
              <circle cx={0} cy={0} r={8} fill="#94A3B8" />
              <line x1={-6} y1={0} x2={6} y2={0} stroke="#0F172A" strokeWidth={2} />
            </g>
          ))}

          {/* Moving Data Packet on Belt */}
          <g transform={`translate(${packetX}, 266)`}>
            <rect x={-26} y={0} width={52} height={28} rx={6} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />
            <text x={0} y={18} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontWeight={900} fontFamily={IBM_MONO}>
              WPD
            </text>
          </g>

          {/* Stage 1: Raw Data from Site Worker */}
          <g opacity={s1}>
            <CartoonCharacter x={200} y={228} bob={bob} scale={0.92} role="worker" mood="focused" facing="right" holding="clipboard" />
            <CartoonSpeechBubble x={205} y={78} w={225} text="بيانات خام: أنجزنا 40% وصرفنا 50k$" color="#0F172A" bg="#E0F2FE" />
            <rect x={125} y={332} width={160} height={42} rx={8} fill="#0284C7" />
            <text x={205} y={358} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>1. DATA (خام)</text>
          </g>

          {/* Stage 2: Analyzer Machine + PM comparing vs Baseline */}
          <g opacity={s2}>
            <rect x={495} y={175} width={200} height={120} rx={12} fill="#0F172A" stroke="#D97706" strokeWidth={3} />
            <text x={595} y={205} textAnchor="middle" fill={PMP_THEME.gold} fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>PLAN COMPARATOR</text>
            <CartoonCharacter x={595} y={228} bob={bob * 0.7} scale={0.92} role="pm" mood="focused" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={595} y={78} w={245} text="مقارنة بالخطة: تأخر 10% وعجز 5k$" color="#7C2D12" bg="#FEF3C7" />
            <rect x={495} y={332} width={200} height={42} rx={8} fill="#D97706" />
            <text x={595} y={358} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>2. INFORMATION (محللة)</text>
          </g>

          {/* Stage 3: Executive Report to Sponsor */}
          <g opacity={s3}>
            <CartoonCharacter x={990} y={228} bob={bob} scale={0.94} role="sponsor" mood="happy" facing="left" holding="key" />
            <CartoonSpeechBubble x={985} y={78} w={230} text="تقرير تنفيذي واضح للقرار!" color="#065F46" bg="#D1FAE5" />
            <rect x={900} y={332} width={180} height={42} rx={8} fill={PMP_THEME.emerald} />
            <text x={990} y={358} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>3. REPORTS (للقرار)</text>
          </g>

          <text x={600} y={428} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            في الامتحان: البيانات تُجمع من التنفيذ ← تُحلل لمعلومات ← تُصاغ في تقارير للراعي
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
