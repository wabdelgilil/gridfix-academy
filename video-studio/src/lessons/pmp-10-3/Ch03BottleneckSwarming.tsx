import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03BottleneckSwarming: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="ماذا تفعل عند تجاوز WIP Limit؟ أوقف البدء وعالج الاختناق!" statusLabel="SWARM BOTTLENECK" statusColor={PMP_THEME.gold} sheetLabel="PMP 10.3 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={295} bob={bob} scale={0.96} role="dev" mood="focused" facing="right" holding="wrench" />
          <CartoonSpeechBubble x={185} y={125} w={230} text="عمود الاختبار مزدحم! نساعد كلنا!" color="#92400E" bg="#FEF3C7" />
          <g opacity={enter}>
            <rect x={360} y={105} width={760} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={740} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>STOP STARTING → START FINISHING (SWARMING)</text>
            <text x={740} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>تخفيض WIP بـ 75% خفّض زمن الدورة من 12 إلى 6 أيام</text>
            <text x={740} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>20 مهمة/أسبوع × 6 أيام وفر = 120 يوم انتظار محمية!</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تعدد المهام (Multitasking) يدمّر الإنتاجية؛ ركّز على إنهاء العمل الجاري
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
