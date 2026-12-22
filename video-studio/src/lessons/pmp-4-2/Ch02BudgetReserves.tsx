import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02BudgetReserves: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 45, fps, config: SPRING_CRISP });
  const b3 = spring({ frame: frame - 85, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="مكونات الميزانية: خط الأساس مقابل احتياطي الطوارئ والإدارة"
      sectionTag="RESERVE ANALYSIS"
      sheetLabel="PMP 4.2 // 02 / 04"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={375} x2={1160} y2={375} stroke="#CBD5E1" strokeWidth={3} />

          {/* LEFT: PM'S OPEN BANK SAFE (BAC = WORK ESTIMATES + CONTINGENCY) */}
          <g opacity={b1}>
            {/* Safe Body */}
            <rect x={140} y={135} width={340} height={240} rx={12} fill="#064E3B" stroke="#0F172A" strokeWidth={4} />
            {/* Gold Coin Stacks inside Safe */}
            <g opacity={b1}>
              {[195, 255].map((cx) => (
                <g key={cx} transform={`translate(${cx}, 280)`}>
                  <ellipse cx={0} cy={0} rx={22} ry={8} fill="#38BDF8" />
                  <ellipse cx={0} cy={14} rx={22} ry={8} fill="#0284C7" />
                  <ellipse cx={0} cy={28} rx={22} ry={8} fill="#0369A1" />
                </g>
              ))}
              <text x={225} y={345} textAnchor="middle" fill="#BAE6FD" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
                تكلفة العمل ($800k)
              </text>
            </g>

            {/* Contingency Emergency Drawer inside PM Safe */}
            <g opacity={b2}>
              <rect x={320} y={195} width={135} height={115} rx={8} fill="#ECFDF5" stroke={PMP_THEME.gold} strokeWidth={3} />
              <text x={387} y={240} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC}>
                طوارئ ($100k)
              </text>
              <text x={387} y={266} textAnchor="middle" fill="#B45309" fontSize={11} fontWeight={800} fontFamily={IBM_MONO}>
                KNOWN RISKS
              </text>
            </g>

            <text x={310} y={115} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              خزنة مدير المشروع (BAC = $900k)
            </text>
            <CartoonCharacter x={535} y={308} scale={0.95} role="pm" mood="happy" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={535} y={145} w={185} text="الطوارئ ضمن صلاحيتي!" color="#064E3B" bg="#ECFDF5" />
          </g>

          {/* RIGHT: LOCKED SPONSOR VAULT (MANAGEMENT RESERVE = UNKNOWN-UNKNOWNS) */}
          <g opacity={b3}>
            <rect x={710} y={135} width={280} height={240} rx={12} fill="#78350F" stroke={PMP_THEME.gold} strokeWidth={4} />
            <circle cx={850} cy={245} r={42} fill="#451A03" stroke={PMP_THEME.gold} strokeWidth={4} />
            {/* Steel Padlock */}
            <rect x={834} y={238} width={32} height={24} rx={4} fill={PMP_THEME.gold} />
            <path d="M 840 238 V 228 A 10 10 0 0 1 860 228 V 238" fill="none" stroke={PMP_THEME.gold} strokeWidth={3.5} />
            <text x={850} y={325} textAnchor="middle" fill="#FEF08A" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
              مجهول غير متوقع ($100k)
            </text>
            <text x={850} y={115} textAnchor="middle" fill="#92400E" fontSize={20} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              احتياطي الإدارة (خارج BAC!)
            </text>

            <CartoonCharacter x={1065} y={308} scale={0.95} role="sponsor" mood="focused" facing="left" holding="key" />
            <CartoonSpeechBubble x={1055} y={145} w={180} text="المفتاح بيد الراعي فقط!" color="#92400E" bg="#FEF3C7" />
          </g>

          <text x={600} y={428} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            إجمالي الميزانية ($1M) = خط الأساس ($900k بيد المدير) + احتياطي الإدارة ($100k بمفتاح الراعي)!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
