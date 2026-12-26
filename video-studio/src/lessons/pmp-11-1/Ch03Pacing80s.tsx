import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03Pacing80s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="إدارة الوقت في المحاكي: تكتيك الـ 80 ثانية والـ Flag الأحمر" statusLabel="PACING STRATEGY" statusColor={PMP_THEME.gold} sheetLabel="PMP 11.1 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={180} y={295} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="tablet" />
          <CartoonSpeechBubble x={185} y={125} w={230} text="لا تبقَ أكثر من 90 ثانية في سؤال!" color="#991B1B" bg="#FEE2E2" />
          <g opacity={enter}>
            <rect x={360} y={105} width={760} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={740} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>3 ROUNDS × 60 Q + TWO 10-MIN BREAKS</text>
            <text x={740} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>ارفع الراية (Flag) للسؤال الصعب ← اضمن السهل ← عُد في النهاية</text>
            <text x={740} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>الوقت المتبقي تحسّن من 4 إلى 11 دقيقة للمراجعة</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            أجرِ المحاكي بظروف الامتحان الحقيقية: بدون مراجع وبإيقاع 80 ثانية للسؤال
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
