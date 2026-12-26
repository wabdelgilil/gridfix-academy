import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01TrainingVsAdoption: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const b1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const hTrain = interpolate(b1, [0, 1], [0, 200]);
  const hUse1 = interpolate(b1, [0, 1], [0, 90]);
  const hUse2 = interpolate(b2, [0, 1], [0, 180]);

  return (
    <ExecutiveBoardFrame title="التغيير المؤسسي: 80% حضروا التدريب، لكن 36% فقط استخدموا النظام!" statusLabel="ORG CHANGE & ADOPTION" statusColor={PMP_THEME.gold} sheetLabel="PMP 9.3 // 01 / 03">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={340} y1={345} x2={930} y2={345} stroke="#475569" strokeWidth={3} />
          <line x1={340} y1={95} x2={340} y2={345} stroke="#475569" strokeWidth={3} />

          <rect x={400} y={345 - hTrain} width={105} height={hTrain} rx={6} fill="#38BDF8" />
          <text x={452} y={335 - hTrain} textAnchor="middle" fill="#7DD3FC" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>80% (60)</text>
          <text x={452} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>حضور التدريب</text>

          <rect x={580} y={345 - hUse1} width={105} height={hUse1} rx={6} fill="#DC2626" />
          <text x={632} y={335 - hUse1} textAnchor="middle" fill="#FCA5A5" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>36% (27)</text>
          <text x={632} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>استخدام فعلي (إكسل!)</text>

          <rect x={760} y={345 - hUse2} width={105} height={hUse2} rx={6} fill={PMP_THEME.emerald} />
          <text x={812} y={335 - hUse2} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>72% (54)</text>
          <text x={812} y={376} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>مع 4 أبطال تغيير</text>

          <CartoonCharacter x={165} y={278} scale={0.94} role="stakeholder" mood="worried" facing="right" holding="none" />
          <CartoonCharacter x={1035} y={278} scale={0.96} role="pm" mood="happy" facing="left" holding="megaphone" />
          <CartoonSpeechBubble x={1020} y={118} w={230} text="قِس السلوك لا عدد الحضور!" color="#065F46" bg="#D1FAE5" />
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            مقاومة التغيير إشارة لمشكلة لم تُحل؛ عالجها بأبطال التغيير والرعاية التنفيذية
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
