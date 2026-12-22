import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_MONO, PMP_THEME } from '../../design/tokens';

export const Ch01DomainsPie: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [15, 130], [0, 1], { extrapolateRight: 'clamp' });
  const rocketRise = interpolate(frame, [140, 220], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Circumference of r=90 is 565.5
  const c = 565.5;
  const seg1 = c * 0.41 * sweep; // Process 41%
  const seg2 = c * 0.33 * sweep; // People 33%
  const seg3 = c * 0.26 * sweep; // Business 26%

  return (
    <ExecutiveBoardFrame
      title="خريطة ECO يوليو 2026 — توزيع الـ 180 سؤالاً"
      statusLabel="3 DOMAINS • 26 TASKS"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 0.3 // 01"
    >
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', gap: 36, alignItems: 'center' }}>
        {/* Left: Animated SVG Donut Chart */}
        <svg viewBox="0 0 320 320" style={{ width: 360, height: 360, direction: 'ltr' }}>
          <circle cx="160" cy="160" r="90" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="42" />
          {/* Process 41% */}
          <circle
            cx="160"
            cy="160"
            r="90"
            fill="none"
            stroke="#10B981"
            strokeWidth="42"
            strokeDasharray={`${seg1} ${c}`}
            transform="rotate(-90 160 160)"
          />
          {/* People 33% */}
          <circle
            cx="160"
            cy="160"
            r="90"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="42"
            strokeDasharray={`${seg2} ${c}`}
            strokeDashoffset={-seg1}
            transform="rotate(-90 160 160)"
          />
          {/* Business Environment 26% */}
          <circle
            cx="160"
            cy="160"
            r="90"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="42"
            strokeDasharray={`${seg3} ${c}`}
            strokeDashoffset={-(seg1 + seg2)}
            transform="rotate(-90 160 160)"
          />
          <text x="160" y="155" textAnchor="middle" fill="#F8FAFC" fontSize="28" fontWeight="bold">
            180
          </text>
          <text x="160" y="182" textAnchor="middle" fill="#94A3B8" fontSize="15">
            سؤالاً
          </text>
        </svg>

        {/* Right: 3 Visual Domain Rows + 8% -> 26% Surge */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[
            { name: 'العمليات (Process)', pct: '41%', qs: '74 سؤالاً', c: PMP_THEME.emerald, note: '10 مهام' },
            { name: 'الأفراد (People)', pct: '33%', qs: '59 سؤالاً', c: '#38BDF8', note: '8 مهام' },
            { name: 'بيئة الأعمال (Business)', pct: '26%', qs: '47 سؤالاً', c: PMP_THEME.goldBright, note: '8 مهام (قفزت من 8%!)' },
          ].map((d) => (
            <div
              key={d.name}
              style={{
                borderRight: `6px solid ${d.c}`,
                backgroundColor: PMP_THEME.warRoomPanel,
                padding: '16px 22px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: d.c }}>{d.name}</div>
                <div style={{ fontSize: 16, color: PMP_THEME.warRoomMuted, marginTop: 4 }}>{d.note}</div>
              </div>
              <div style={{ textAlign: 'left', fontFamily: IBM_MONO, direction: 'ltr' }}>
                <div style={{ fontSize: 32, fontWeight: 800, color: '#FFF' }}>{d.pct}</div>
                <div style={{ fontSize: 14, color: d.c }}>{d.qs}</div>
              </div>
            </div>
          ))}

          <div
            style={{
              opacity: rocketRise,
              backgroundColor: PMP_THEME.goldSoft,
              border: `1.5px solid ${PMP_THEME.goldBright}`,
              padding: '12px 20px',
              fontSize: 18,
              fontWeight: 700,
              color: PMP_THEME.goldBright,
            }}
          >
            🚀 قفزة 2026 الكبرى: بيئة الأعمال (ESG + GenAI + المنافع) ارتفعت من 8% إلى 26%!
          </div>
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
