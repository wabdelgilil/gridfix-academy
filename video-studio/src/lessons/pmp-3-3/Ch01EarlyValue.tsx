import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01EarlyValue: React.FC = () => {
  const frame = useCurrentFrame();
  const vanX = interpolate(frame, [20, 140, 220], [180, 620, 960], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <ExecutiveBoardFrame
      title="تسليم القيمة المبكر (Incremental Value Stream)"
      statusLabel="EARLY VALUE"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 3.3 // 01"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* TOP LANE: BIG BANG (WAITING 12 MONTHS FOR 1 GIANT SHIPMENT) */}
          <line x1={80} y1={145} x2={1120} y2={145} stroke="#475569" strokeWidth={4} strokeDasharray="10,6" />
          <text x={240} y={62} textAnchor="middle" fill="#94A3B8" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التسليم التقليدي (Big Bang): انتظار سنة كاملة!
          </text>
          {/* Locked Cargo at Month 0 */}
          <rect x={110} y={85} width={110} height={60} rx={6} fill="#1E293B" stroke="#64748B" strokeWidth={2.5} />
          <text x={165} y={120} textAnchor="middle" fill="#94A3B8" fontSize={13} fontFamily={IBM_MONO}>
            MONTH 12...
          </text>
          {/* Waiting Customer at End */}
          <CartoonCharacter x={1020} y={85} scale={0.82} role="stakeholder" mood="worried" facing="left" />
          <CartoonSpeechBubble x={860} y={55} w={175} text="لم نستفد شيئاً بعد!" color="#DC2626" bg="#FEF2F2" tail="right" />

          {/* BOTTOM LANE: INCREMENTAL MVP RELEASES DELIVERING VALUE EVERY 2 MONTHS */}
          <line x1={80} y1={355} x2={1120} y2={355} stroke={PMP_THEME.emerald} strokeWidth={5} />
          <text x={260} y={215} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={19} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            الإطلاق التدريجي (MVP): عائد فوري عند كل محطة!
          </text>

          {/* 3 Customer Stations receiving MVP Drops & Returning ROI Coins */}
          {[
            { x: 340, m: 'شهر 2 (MVP 1)', v: '+$$', show: frame > 55 },
            { x: 660, m: 'شهر 4 (MVP 2)', v: '+$$$', show: frame > 125 },
            { x: 980, m: 'شهر 6 (MVP 3)', v: '+$$$$', show: frame > 195 },
          ].map((st, i) => (
            <g key={i} transform={`translate(${st.x}, 290)`}>
              <CartoonCharacter x={0} y={0} scale={0.82} role="stakeholder" mood={st.show ? 'happy' : 'focused'} facing="left" holding="tablet" />
              <text x={0} y={92} textAnchor="middle" fill={PMP_THEME.emerald} fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
                {st.m}
              </text>
              {st.show && (
                <g transform="translate(0, -76)">
                  <circle cx={0} cy={0} r={20} fill={PMP_THEME.gold} />
                  <text x={0} y={5} textAnchor="middle" fill="#0F172A" fontSize={12} fontWeight={900} fontFamily={IBM_MONO}>
                    {st.v}
                  </text>
                </g>
              )}
            </g>
          ))}

          {/* Moving Agile Delivery Van */}
          <g transform={`translate(${vanX}, 322)`}>
            <rect x={-48} y={-28} width={68} height={36} rx={5} fill={PMP_THEME.emerald} />
            <path d="M 20 -16 H 42 L 50 8 H 20 Z" fill="#A7F3D0" />
            <circle cx={-28} cy={12} r={8} fill="#0F172A" stroke="#FFF" strokeWidth={2} />
            <circle cx={34} cy={12} r={8} fill="#0F172A" stroke="#FFF" strokeWidth={2} />
          </g>

          <text x={600} y={442} textAnchor="middle" fill={PMP_THEME.warRoomText} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            تسليم القيمة على دفعات مبكرة يولّد عائداً فورياً ويسمح بتعديل المسار من رأي العميل!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
