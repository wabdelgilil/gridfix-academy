import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01VanityVsActionable: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const left = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const right = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="مؤشرات الأداء (KPIs): ركّز على 4 قرارات بدل 12 رقماً ميتاً"
      statusLabel="ACTIONABLE KPIs"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 7.4 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <line x1={595} y1={45} x2={595} y2={365} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />

          {/* Left: 12 Empty Activity Metrics */}
          <g opacity={left}>
            <text x={295} y={48} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              مؤشرات نشاط فارغة (12 مؤشراً بلا قرار)
            </text>
            <rect x={115} y={85} width={360} height={95} rx={10} fill="#1E293B" stroke="#EF4444" strokeWidth={2} />
            <text x={295} y={125} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              MEETINGS: 5 → 7 (SO WHAT?)
            </text>
            <text x={295} y={158} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              لا يوضح هل المشروع يتحسن أم لا!
            </text>
            <CartoonCharacter x={295} y={298} scale={0.9} role="pm" mood="worried" facing="right" holding="tablet" />
          </g>

          {/* Right: 4 Focused KPIs with Owner & Threshold */}
          <g opacity={right}>
            <text x={900} y={48} textAnchor="middle" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              لوحة 4 مؤشرات: مالك + عتبة + إجراء
            </text>
            <rect x={715} y={85} width={370} height={95} rx={10} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={900} y={125} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              DECISION CYCLE: 10d → 6d
            </text>
            <text x={900} y={158} textAnchor="middle" fill="#A7F3D0" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              عتبة الإنذار: &gt; 8 أيام ← تحليل فوري
            </text>
            <CartoonCharacter x={900} y={298} scale={0.95} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={1010} y={205} w={170} text="كل رقم له قرار!" color="#065F46" bg="#D1FAE5" />
          </g>

          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            اسأل عن كل مؤشر: «إذا تغيّر هذا الرقم، ماذا سأفعل؟» — إن لم يوجد إجراء، احذفه!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
