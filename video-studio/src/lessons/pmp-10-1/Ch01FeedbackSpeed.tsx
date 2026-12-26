import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01FeedbackSpeed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const left = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const right = spring({ frame: frame - 42, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame title="عقلية Agile: تقليص زمن التعلم من 6 أسابيع إلى سبرنت واحد (وفر 10k$)" statusLabel="AGILE MINDSET" statusColor={PMP_THEME.emerald} sheetLabel="PMP 10.1 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />
          <line x1={595} y1={45} x2={595} y2={365} stroke="#334155" strokeWidth={2} strokeDasharray="8,6" />
          <g opacity={left}>
            <text x={295} y={48} textAnchor="middle" fill="#FCA5A5" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>طقوس بلا عقلية: تأخر 6 أسابيع (-10k$)</text>
            <CartoonCharacter x={295} y={298} scale={0.94} role="dev" mood="worried" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={295} y={132} w={235} text="نتجاهل ملاحظة العميل للنهاية!" color="#991B1B" bg="#FEE2E2" />
          </g>
          <g opacity={right}>
            <text x={900} y={48} textAnchor="middle" fill="#A7F3D0" fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>رشاقة حقيقية: تعديل كل أسبوعين (+10k$)</text>
            <CartoonCharacter x={900} y={298} scale={0.96} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={900} y={132} w={245} text="ملاحظة العميل تغيّر الأولوية فوراً!" color="#065F46" bg="#D1FAE5" />
          </g>
          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            قِس الرشاقة بزمن التعلم: إذا لم تتغير الأولويات بعد ملاحظة العميل فالرشاقة شكلية فقط!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
