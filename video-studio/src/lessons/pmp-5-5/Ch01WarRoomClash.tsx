import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01WarRoomClash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mkt = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const fin = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const qa = spring({ frame: frame - 76, fps, config: SPRING_CRISP });
  const bob1 = Math.sin(frame * 0.1) * 2.5;
  const bob2 = Math.cos(frame * 0.09) * 2.5;
  const pulse = interpolate((frame % 50) / 50, [0, 0.5, 1], [0.45, 1, 0.45]);

  return (
    <ExecutiveBoardFrame
      title="لغز التكامل: ثلاث إدارات، ثلاثة مطالب متعارضة!"
      statusLabel="WAR ROOM CONFLICT"
      statusColor={PMP_THEME.gold}
      sheetLabel="PMP 5.5 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Room Backdrop: Wall Panel & Panoramic Window */}
          <rect x={40} y={24} width={1120} height={340} rx={14} fill="#0F172A" stroke="#1E293B" strokeWidth={3} />
          <rect x={75} y={48} width={290} height={150} rx={8} fill="#1E293B" stroke="#334155" strokeWidth={2} />
          <line x1={220} y1={48} x2={220} y2={198} stroke="#334155" strokeWidth={2} />
          <line x1={75} y1={123} x2={365} y2={123} stroke="#334155" strokeWidth={2} />
          {/* City Skyline silhouettes in window */}
          <rect x={95} y={135} width={28} height={63} fill="#0F172A" />
          <rect x={132} y={110} width={35} height={88} fill="#0F172A" />
          <rect x={178} y={145} width={26} height={53} fill="#0F172A" />
          <rect x={245} y={120} width={36} height={78} fill="#0F172A" />
          <rect x={295} y={140} width={45} height={58} fill="#0F172A" />

          {/* Wall Monitor in Center */}
          <rect x={430} y={44} width={340} height={110} rx={10} fill="#020617" stroke="#334155" strokeWidth={3} />
          <circle cx={452} cy={64} r={5} fill="#EF4444" opacity={pulse} />
          <text x={600} y={70} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
            INTEGRATION ALERT // CONFLICT
          </text>
          <text x={600} y={102} textAnchor="middle" fill="#E2E8F0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التسويق (+40k$) × المالية (+25k$) × الجودة (-60k$)
          </text>
          <rect x={470} y={122} width={260} height={10} rx={5} fill="#1E293B" />
          <rect x={470} y={122} width={170} height={10} rx={5} fill="#EF4444" opacity={pulse} />

          {/* Characters around Conference Table */}
          <g opacity={mkt}>
            <CartoonCharacter x={185} y={268} bob={bob1} scale={0.92} role="stakeholder" mood="angry" facing="right" holding="megaphone" />
            <CartoonSpeechBubble x={185} y={115} w={235} text="أطلق بدري أسبوعين (+40k$ مبيعات)!" color="#7C2D12" bg="#FFEDD5" />
          </g>

          <g opacity={fin}>
            <CartoonCharacter x={455} y={268} bob={bob2} scale={0.92} role="sponsor" mood="worried" facing="right" holding="tablet" />
            <CartoonSpeechBubble x={455} y={115} w={230} text="أخّر أسبوعاً للسيولة (+25k$ وفر)!" color="#1E3A8A" bg="#DBEAFE" />
          </g>

          <g opacity={qa}>
            <CartoonCharacter x={1015} y={268} bob={bob1} scale={0.92} role="worker" mood="worried" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={985} y={115} w={255} text="بدون أسبوع اختبار (15k$) سنخسر 60k$!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* PM in Command */}
          <CartoonCharacter x={740} y={268} bob={bob2 * 0.6} scale={0.98} role="pm" mood="focused" facing="left" holding="key" />

          {/* Foreground Conference Table */}
          <rect x={120} y={322} width={960} height={24} rx={8} fill="#334155" stroke="#475569" strokeWidth={2} />
          <rect x={160} y={346} width={28} height={30} fill="#1E293B" />
          <rect x={1012} y={346} width={28} height={30} fill="#1E293B" />
          {/* Laptops & Blueprint on Table */}
          <polygon points="240,322 285,322 275,302 230,302" fill="#0F172A" stroke="#38BDF8" strokeWidth={1.5} />
          <rect x={700} y={310} width={70} height={12} rx={3} fill="#FDE68A" />
          <polygon points="910,322 955,322 965,302 920,302" fill="#0F172A" stroke="#EF4444" strokeWidth={1.5} />

          {/* Floor */}
          <line x1={40} y1={376} x2={1160} y2={376} stroke="#334155" strokeWidth={4} />

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            مدير المشروع في المنتصف: كيف توازن بين التسويق والمالية والجودة دون قرار عشوائي؟
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
