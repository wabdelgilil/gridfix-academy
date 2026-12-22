import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01HookEvm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const timePct = Math.round(interpolate(frame, [15, 95], [0, 60], { extrapolateRight: 'clamp' }));
  const cashPct = Math.round(interpolate(frame, [25, 105], [0, 60], { extrapolateRight: 'clamp' }));
  const workPct = Math.round(interpolate(frame, [45, 135], [0, 38], { extrapolateRight: 'clamp' }));
  const gapReveal = spring({ frame: frame - 125, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="إدارة القيمة المكتسبة (EVM) — الخدعة البصرية في التقارير"
      statusLabel="LIVE DIAGNOSTIC"
      statusColor={gapReveal > 0.3 ? PMP_THEME.crimson : PMP_THEME.goldBright}
      sheetLabel="PMP 4.3 // 01 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={380} x2={1160} y2={380} stroke="#334155" strokeWidth={4} />

          {/* LEFT: PM HOLDING THE ILLUSION REPORT ("TIME 60% & CASH 60%") */}
          <CartoonCharacter x={125} y={312} scale={1.0} role="pm" mood={gapReveal > 0.4 ? 'worried' : 'happy'} facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={155} y={150} w={215} text="التقرير يقول: أنجزنا 60%!" color="#0369A1" bg="#E0F2FE" />

          {/* 3 Racing Progress Bars in Center */}
          <g transform="translate(260, 115)">
            {[
              { lbl: 'الزمن المنقضي (Time)', pct: timePct, c: '#38BDF8', y: 0 },
              { lbl: 'الميزانية المصروفة (AC)', pct: cashPct, c: PMP_THEME.gold, y: 82 },
              { lbl: 'الإنجاز الفعلي (EV)', pct: workPct, c: gapReveal > 0.4 ? '#EF4444' : PMP_THEME.emerald, y: 164 },
            ].map((b, i) => (
              <g key={i} transform={`translate(0, ${b.y})`}>
                <text x={0} y={-8} fill={b.c} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                  {b.lbl}
                </text>
                <rect x={0} y={4} width={440} height={30} rx={6} fill="#1E293B" stroke="#334155" strokeWidth={2} />
                <rect x={4} y={8} width={Math.max(0, (b.pct / 100) * 432)} height={22} rx={4} fill={b.c} />
                <text x={456} y={26} fill={b.c} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
                  {b.pct}%
                </text>
              </g>
            ))}
          </g>

          {/* RIGHT: HALF-BUILT SITE EXPOSING THE REALITY GAP (-22%!) */}
          <g transform="translate(950, 0)">
            {/* Planned 10-Floor Outline (Dashed) */}
            <rect x={-90} y={95} width={180} height={285} fill="none" stroke="#475569" strokeWidth={3} strokeDasharray="8,6" />
            <text x={0} y={80} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
              PLANNED: 60%
            </text>
            {/* Actual Built Floors (Only 38%!) */}
            <rect x={-86} y={268} width={172} height={112} fill="#064E3B" stroke={PMP_THEME.emerald} strokeWidth={3} />
            <text x={0} y={328} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={900} fontFamily={IBM_MONO}>
              BUILT: 38%
            </text>

            {/* Red Reality Gap Bracket */}
            <g opacity={gapReveal}>
              <line x1={110} y1={170} x2={110} y2={268} stroke="#EF4444" strokeWidth={5} />
              <text x={125} y={225} fill="#EF4444" fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>
                -22% GAP!
              </text>
            </g>

            <CartoonCharacter x={-135} y={312} scale={0.92} role="worker" mood="worried" facing="right" holding="wrench" />
          </g>

          <text x={600} y={432} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الدرس الذهبي: صرف 60% من المال والوقت لا يعني أبداً أنك أنجزت 60% من العمل!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
