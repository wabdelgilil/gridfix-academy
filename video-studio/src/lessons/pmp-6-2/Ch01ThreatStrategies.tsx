import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01ThreatStrategies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const c2 = spring({ frame: frame - 32, fps, config: SPRING_CRISP });
  const c3 = spring({ frame: frame - 56, fps, config: SPRING_CRISP });
  const c4 = spring({ frame: frame - 80, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="استراتيجيات التهديدات الأربع: تجنّب، تخفيف، نقل، قبول"
      statusLabel="THREAT RESPONSES"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 6.2 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={360} x2={1160} y2={360} stroke="#334155" strokeWidth={4} />

          {/* 1. Avoid — Detour around danger */}
          <g opacity={c1}>
            <path d="M 75 235 Q 155 150, 235 235" fill="none" stroke={PMP_THEME.emerald} strokeWidth={5} />
            <polygon points="155,215 135,250 175,250" fill="#DC2626" />
            <CartoonCharacter x={155} y={295} scale={0.86} role="pm" mood="happy" facing="right" holding="clipboard" />
            <text x={155} y={400} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              1. تجنّب (Avoid)
            </text>
            <text x={155} y={426} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              غيّر الخطة وأزل السبب
            </text>
          </g>

          {/* 2. Mitigate — Shrink EMV $10k -> $2.5k */}
          <g opacity={c2}>
            <rect x={380} y={145} width={140} height={42} rx={8} fill="#7C2D12" stroke="#F59E0B" strokeWidth={2} />
            <text x={450} y={171} textAnchor="middle" fill="#FDE68A" fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              40% → 10% EMV
            </text>
            <CartoonCharacter x={450} y={295} scale={0.86} role="dev" mood="focused" facing="right" holding="tablet" />
            <text x={450} y={400} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              2. تخفيف (Mitigate)
            </text>
            <text x={450} y={426} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              مراجعات تقلل الاحتمال
            </text>
          </g>

          {/* 3. Transfer — Pass risk to 3rd party */}
          <g opacity={c3}>
            <CartoonCharacter x={700} y={295} scale={0.84} role="pm" mood="happy" facing="right" holding="key" />
            <path d="M 735 245 L 795 245" stroke="#38BDF8" strokeWidth={4} strokeDasharray="6,4" />
            <CartoonCharacter x={830} y={295} scale={0.84} role="sponsor" mood="focused" facing="left" holding="clipboard" />
            <text x={765} y={400} textAnchor="middle" fill="#38BDF8" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              3. نقل (Transfer)
            </text>
            <text x={765} y={426} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              تأمين أو عقد سعر ثابت
            </text>
          </g>

          {/* 4. Accept — Monitor with reserve */}
          <g opacity={c4}>
            <CartoonCharacter x={1045} y={295} scale={0.86} role="worker" mood="focused" facing="left" holding="none" />
            <CartoonSpeechBubble x={1045} y={145} w={180} text="نراقب باحتياطي!" color="#1E293B" bg="#E2E8F0" />
            <text x={1045} y={400} textAnchor="middle" fill="#E2E8F0" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              4. قبول (Accept)
            </text>
            <text x={1045} y={426} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              أرخص من تكلفة العلاج
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
