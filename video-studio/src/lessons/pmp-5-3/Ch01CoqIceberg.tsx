import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01CoqIceberg: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const rightEnter = spring({ frame: frame - 26, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="تكلفة الجودة (CoQ): الاستثمار في الوقاية أرخص 10x من الفشل!"
      statusLabel="COST OF QUALITY"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 5.3 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* LEFT: COST OF CONFORMANCE (PREVENTION + APPRAISAL) */}
          <g opacity={leftEnter}>
            <text x={295} y={55} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
              تكلفة المطابقة (Conformance): $10k
            </text>
            {/* Small neat cost bars */}
            <rect x={140} y={285} width={110} height={90} rx={6} fill={PMP_THEME.emerald} />
            <text x={195} y={335} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC}>
              الوقاية (تدريب)
            </text>
            <rect x={275} y={310} width={110} height={65} rx={6} fill="#38BDF8" />
            <text x={330} y={348} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC}>
              التقييم (فحص)
            </text>

            <CartoonCharacter x={470} y={308} scale={0.95} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={445} y={145} w={180} text="منعنا العيب قبل وقوعه!" color="#064E3B" bg="#ECFDF5" />

            <text x={295} y={422} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
              استثمار ذكي: تدريب، توثيق، ومراجعات مبكرة
            </text>
          </g>

          <line x1={595} y1={45} x2={595} y2={375} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* RIGHT: COST OF NON-CONFORMANCE (INTERNAL + EXTERNAL FAILURE) */}
          <g opacity={rightEnter}>
            <text x={900} y={55} textAnchor="middle" fill="#EF4444" fontSize={21} fontWeight={900} fontFamily={IBM_ARABIC}>
              تكلفة عدم المطابقة (Failure): $150k+
            </text>
            {/* Towering Red Failure Bars */}
            <rect x={670} y={185} width={128} height={190} rx={6} fill="#D97706" />
            <text x={734} y={285} textAnchor="middle" fill="#0F172A" fontSize={13} fontWeight={900} fontFamily={IBM_ARABIC}>
              فشل داخلي (إعادة)
            </text>
            <rect x={812} y={100} width={132} height={275} rx={6} fill="#EF4444" />
            <text x={878} y={235} textAnchor="middle" fill="#FFF" fontSize={13} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              فشل خارجي (استدعاء!)
            </text>

            <CartoonCharacter x={1045} y={308} scale={0.95} role="stakeholder" mood="angry" facing="left" />
            <CartoonSpeechBubble x={1035} y={145} w={180} text="منتج معيب وخسارة سمعة!" color="#DC2626" bg="#FEF2F2" />

            <text x={900} y={422} textAnchor="middle" fill="#FCA5A5" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الفشل الخارجي (عند العميل) هو الأعلى تكلفة والأخطر!
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
