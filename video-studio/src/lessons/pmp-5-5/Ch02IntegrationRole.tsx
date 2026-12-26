import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EditorialSheet } from '../../design/EditorialSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02IntegrationRole: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const gearRot = (frame * 1.1) % 360;
  const bob = Math.sin(frame * 0.08) * 2;

  const nodes = [
    { name: 'النطاق (Scope)', x: 480, y: 80, color: '#0284C7' },
    { name: 'الجدول (Schedule)', x: 930, y: 80, color: '#D97706' },
    { name: 'التكلفة (Cost)', x: 1005, y: 215, color: '#15803D' },
    { name: 'الجودة (Quality)', x: 930, y: 315, color: '#7C3AED' },
    { name: 'المخاطر (Risk)', x: 480, y: 315, color: '#DC2626' },
  ];

  return (
    <EditorialSheet
      courseCode="PMP 2026"
      chapterTitle="ما هو التكامل (Integration)؟ توحيد كل الخطط في مرجع واحد"
      figureCode="FIG 5.5 // INTEGRATION ENGINE"
      sheetLabel="PMP 5.5 // 02 / 05"
      referenceNote="PMBOK 8TH EDITION • ECO 2026"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Drafting Desk Backdrop */}
          <rect x={45} y={295} width={285} height={85} rx={10} fill="#CBD5E1" stroke="#64748B" strokeWidth={2} />
          <CartoonCharacter x={185} y={258} bob={bob} scale={0.96} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={185} y={96} w={235} text="أنا مسؤول عن الصورة الكاملة!" color="#065F46" bg="#D1FAE5" />

          {/* Central Rotating Integration Hub */}
          <g opacity={enter}>
            {/* Connector Spokes */}
            {nodes.map((n) => (
              <line key={`l-${n.name}`} x1={740} y1={210} x2={n.x} y2={n.y} stroke="#475569" strokeWidth={3} strokeDasharray="8,5" />
            ))}

            {/* Rotating Gear */}
            <g transform={`translate(740, 210) rotate(${gearRot})`}>
              <circle cx={0} cy={0} r={68} fill="#0F172A" stroke={PMP_THEME.emerald} strokeWidth={5} />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <rect key={a} x={-10} y={-80} width={20} height={18} rx={3} fill={PMP_THEME.emerald} transform={`rotate(${a})`} />
              ))}
            </g>
            <circle cx={740} cy={210} r={54} fill="#0F172A" />
            <text x={740} y={205} textAnchor="middle" fill={PMP_THEME.gold} fontSize={14} fontWeight={900} fontFamily={IBM_MONO}>
              INTEGRATION
            </text>
            <text x={740} y={226} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الخطة الموحدة
            </text>

            {/* Satellite Subsidiary Plans */}
            {nodes.map((n) => (
              <g key={n.name} transform={`translate(${n.x - 85}, ${n.y - 26})`}>
                <rect x={0} y={0} width={170} height={52} rx={10} fill="#FFFFFF" stroke={n.color} strokeWidth={3} />
                <rect x={0} y={0} width={14} height={52} rx={4} fill={n.color} />
                <text x={92} y={32} textAnchor="middle" fill="#0F172A" fontSize={15} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                  {n.name}
                </text>
              </g>
            ))}
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            التكامل يعني مواءمة كل الخطط الفرعية والخطوط الأساسية في قرار واحد موثق
          </text>
        </svg>
      </div>
    </EditorialSheet>
  );
};
