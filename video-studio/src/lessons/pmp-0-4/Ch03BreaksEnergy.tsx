import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME } from '../../design/tokens';

export const Ch03BreaksEnergy: React.FC = () => {
  const frame = useCurrentFrame();
  const focusLevel = interpolate(frame, [0, 180, 360], [45, 96, 92], { extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame title="لماذا لا تتخطى استراحتي الـ 10 دقائق؟" statusLabel="FOCUS RECHARGE" statusColor={PMP_THEME.emerald} sheetLabel="PMP 0.4 // 03 / 05">
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', gap: 32, alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 420 260" style={{ width: 420, height: 260, direction: 'ltr' }}>
          <rect x="60" y="55" width="280" height="145" rx="14" fill="#0F172A" stroke="#10B981" strokeWidth="5" />
          <rect x="340" y="102" width="18" height="52" fill="#94A3B8" />
          <rect x="74" y="69" width={(focusLevel / 100) * 252} height="117" rx="8" fill={focusLevel > 70 ? '#10B981' : '#F59E0B'} />
          <text x="200" y="138" textAnchor="middle" fill="#FFF" fontSize="34" fontWeight="bold">
            {Math.round(focusLevel)}% تركيز
          </text>
        </svg>
        <div style={{ flex: 1, fontSize: 23, fontWeight: 700, color: PMP_THEME.warRoomText, lineHeight: 1.6 }}>
          الـ 10 دقائق بعد كل 60 سؤالاً مجانية من وقت الامتحان! اشرب ماءً وحرّك جسمك لتدخل الجولة التالية بتركيز كامل.
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
