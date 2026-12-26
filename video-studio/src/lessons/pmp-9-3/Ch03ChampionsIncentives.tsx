import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03ChampionsIncentives: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  return (
    <ExecutiveBoardFrame title="علاج الفجوة: 4 أبطال تغيير + رعاية تنفيذية = قفزة التبني لـ 72%" statusLabel="CHANGE CHAMPIONS" statusColor={PMP_THEME.emerald} sheetLabel="PMP 9.3 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={185} y={295} bob={bob} scale={0.96} role="sponsor" mood="happy" facing="right" holding="key" />
          <CartoonSpeechBubble x={190} y={125} w={230} text="رعاية تنفيذية + أبطال في الإدارات!" color="#065F46" bg="#D1FAE5" />
          <g opacity={enter}>
            <rect x={365} y={105} width={755} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={2.5} />
            <text x={742} y={148} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>KOTTER 8 STEPS + CHANGE MAP</text>
            <text x={742} y={198} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>4 أبطال تغيير (Champions) + ربط الحوافز بالنظام الجديد</text>
            <text x={742} y={245} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>إغلاق فجوة 44 نقطة مئوية: من 27 إلى 54 مستخدماً نشطاً</text>
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التغيير المؤسسي يعالج الجانب الإنساني؛ النظام الجديد لا ينجح إذا ظل الناس على القديم
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
