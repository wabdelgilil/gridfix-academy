import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03QuestionTypes2026: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { icon: '📊', title: 'Case Sets & Tables', sub: 'حالة واحدة + جدول أرقام + 2–3 أسئلة', delay: 15 },
    { icon: '☑️', title: 'Multi-Select (Choose TWO)', sub: 'اختيار إجابتين أو أكثر بدقة', delay: 55 },
    { icon: '🔗', title: 'Matching Pairs', sub: 'توصيل المفهوم بالموقف الصحيح', delay: 95 },
    { icon: '📈', title: 'Graphic / EVM / Burnup', sub: 'قراءة منحنى أو مخطط مباشرة', delay: 135 },
  ];

  return (
    <ExecutiveBoardFrame
      title="أنماط أسئلة امتحان PMP 2026 الجديدة"
      statusLabel="2026 FORMATS"
      statusColor={PMP_THEME.goldBright}
      sheetLabel="PMP 0.3 // 03"
    >
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          padding: '32px 48px',
          alignContent: 'center',
        }}
      >
        {items.map((it) => {
          const s = spring({ frame: frame - it.delay, fps, config: SPRING_CRISP });
          return (
            <div
              key={it.title}
              style={{
                opacity: s,
                transform: `scale(${0.92 + 0.08 * s})`,
                border: `2px solid ${PMP_THEME.emerald}`,
                backgroundColor: PMP_THEME.warRoomPanel,
                padding: '26px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
              }}
            >
              <span style={{ fontSize: 48 }}>{it.icon}</span>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: PMP_THEME.goldBright }}>
                  {it.title}
                </div>
                <div style={{ fontSize: 18, color: PMP_THEME.warRoomText, marginTop: 6 }}>
                  {it.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ExecutiveBoardFrame>
  );
};
