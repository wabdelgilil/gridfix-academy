import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01WbsTree: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const baseSnap = spring({ frame: frame - 15, fps, config: SPRING_CRISP });
  const wallSnap = spring({ frame: frame - 55, fps, config: SPRING_CRISP });
  const roofSnap = spring({ frame: frame - 95, fps, config: SPRING_CRISP });
  const extraBounce = interpolate(frame, [130, 185, 230], [980, 720, 940], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="هيكل تجزئة العمل (WBS) وقاعدة الـ 100% — لا زيادة ولا نقص"
      statusLabel="100% RULE"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 3.1 // 01"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Ground Line */}
          <line x1={60} y1={375} x2={1140} y2={375} stroke="#334155" strokeWidth={4} />

          {/* ================= LEFT: 3 TEAM LEADS BUILDING MODULAR HOUSE (25% + 50% + 25% = 100%) ================= */}
          <CartoonCharacter x={145} y={310} scale={0.95} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={175} y={150} w={195} text="مجموع الأجزاء = 100%" color="#064E3B" bg="#ECFDF5" />

          {/* Complete Modular House Assembling Piece by Piece */}
          <g transform="translate(500, 0)">
            {/* Piece 1: Foundation (25%) */}
            <g transform={`translate(0, ${(1 - baseSnap) * 40})`} opacity={baseSnap}>
              <rect x={-140} y={325} width={280} height={50} rx={4} fill="#0284C7" stroke="#38BDF8" strokeWidth={2.5} />
              <text x={0} y={356} textAnchor="middle" fill="#FFF" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                1.1 الأساسات والتصميم (25%)
              </text>
            </g>

            {/* Piece 2: Walls & Structure (50%) */}
            <g transform={`translate(0, ${(1 - wallSnap) * -80})`} opacity={wallSnap}>
              <rect x={-130} y={195} width={260} height={130} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.emerald} strokeWidth={3} />
              <rect x={-90} y={225} width={45} height={50} rx={3} fill="#BAE6FD" />
              <rect x={45} y={225} width={45} height={50} rx={3} fill="#BAE68D" />
              <text x={0} y={305} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                1.2 البناء والهيكل (50%)
              </text>
            </g>

            {/* Piece 3: Roof & Testing (25%) */}
            <g transform={`translate(0, ${(1 - roofSnap) * -90})`} opacity={roofSnap}>
              <polygon points="-155,195 0,95 155,195" fill={PMP_THEME.gold} stroke="#78350F" strokeWidth={3} />
              <text x={0} y={172} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                1.3 السقف والاختبار (25%)
              </text>
            </g>

            {/* 100% Golden Shield over completed house */}
            {roofSnap > 0.8 && (
              <g transform="translate(0, 56)">
                <rect x={-85} y={-18} width={170} height={32} rx={16} fill={PMP_THEME.emerald} />
                <text x={0} y={4} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
                  TOTAL = 100% ✓
                </text>
              </g>
            )}
          </g>

          {/* ================= RIGHT: EXTRA UNPLANNED 10% PIECE BOUNCING OFF! ================= */}
          <g transform={`translate(${extraBounce}, 215)`}>
            <polygon points="-55,30 0,-30 55,30" fill="#EF4444" stroke="#7F1D1D" strokeWidth={3} />
            <text x={0} y={16} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              +10% EXTRA?
            </text>
          </g>
          <CartoonCharacter x={1035} y={310} scale={0.95} role="stakeholder" mood="worried" facing="left" />
          <CartoonSpeechBubble x={985} y={145} w={195} text="مرفوض! خارج الـ WBS" color="#DC2626" bg="#FEF2F2" />

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            قاعدة 100%: كل ما في المشروع يجب أن يكون داخل الـ WBS، وما ليس في الـ WBS لا يُنفَّذ!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
