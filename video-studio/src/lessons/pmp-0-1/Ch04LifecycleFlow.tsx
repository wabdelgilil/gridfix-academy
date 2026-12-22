import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME } from '../../design/tokens';

export const Ch04LifecycleFlow: React.FC = () => {
  const frame = useCurrentFrame();

  const activeIdx = Math.min(4, Math.floor(interpolate(frame, [15, 290], [0, 5], { extrapolateRight: 'clamp' })));
  const glassSweep = Math.sin(frame * 0.08) * 14;

  const phases = [
    { name: '1. البدء', desc: 'توقيع الميثاق' },
    { name: '2. التخطيط', desc: 'خرائط ومخططات' },
    { name: '3. التنفيذ', desc: 'بناء المخرج' },
    { name: '4. التحكّم', desc: 'فحص وضبط' },
    { name: '5. الإغلاق', desc: 'تسليم المفتاح' },
  ];

  return (
    <PmpDossierSheet
      title="مراحل المشروع الخمس — من الفكرة إلى تسليم المفتاح"
      sectionTag="ILLUSTRATED LIFECYCLE // 5 PHASES"
      sheetLabel="SCENE 04 / 05"
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '26px 36px', justifyContent: 'center', gap: 24 }}>
        <div style={{ display: 'flex', gap: 18, alignItems: 'stretch' }}>
          {phases.map((p, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            const accent = isActive ? PMP_THEME.gold : isDone ? PMP_THEME.emeraldDeep : '#94A3B8';

            return (
              <div
                key={p.name}
                style={{
                  flex: 1,
                  border: `2.5px solid ${accent}`,
                  backgroundColor: isActive ? '#FEF3C7' : isDone ? '#ECFDF5' : '#FFFFFF',
                  transform: `scale(${isActive ? 1.05 : 1})`,
                  padding: '18px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <svg viewBox="0 0 100 100" style={{ width: 96, height: 96, direction: 'ltr' }}>
                  {idx === 0 && (
                    /* Charter Scroll + Official Wax Seal & Ribbon */
                    <g>
                      <rect x="18" y="14" width="60" height="72" rx="6" fill="#FFFFFF" stroke={accent} strokeWidth="4" />
                      <line x1="30" y1="30" x2="66" y2="30" stroke="#64748B" strokeWidth="4" />
                      <line x1="30" y1="43" x2="66" y2="43" stroke="#64748B" strokeWidth="4" />
                      <path d="M 30 58 Q 42 52 50 60" fill="none" stroke="#064E3B" strokeWidth="3" />
                      <polygon points="58,76 64,92 68,84 74,92 72,76" fill="#B45309" />
                      <circle cx="65" cy="70" r="13" fill="#D97706" stroke="#FEF3C7" strokeWidth="2" />
                      <text x="65" y="75" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="bold">✓</text>
                    </g>
                  )}
                  {idx === 1 && (
                    /* Architectural Blueprint + T-Square Ruler */
                    <g>
                      <rect x="14" y="18" width="72" height="58" fill="#0284C7" opacity="0.2" stroke={accent} strokeWidth="3.5" />
                      <line x1="14" y1="38" x2="86" y2="38" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
                      <line x1="40" y1="18" x2="40" y2="76" stroke={accent} strokeWidth="2" strokeDasharray="4 4" />
                      <rect x="20" y="54" width="60" height="14" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" transform="rotate(-14 50 61)" />
                    </g>
                  )}
                  {idx === 2 && (
                    /* Crane Hook Lifting Roof Truss onto Building */
                    <g>
                      <rect x="22" y="48" width="56" height="38" fill={accent} />
                      <rect x="31" y="56" width="13" height="13" fill="#BAE6FD" />
                      <rect x="56" y="56" width="13" height="13" fill="#BAE6FD" />
                      <line x1="50" y1="8" x2="50" y2="28" stroke="#D97706" strokeWidth="4" />
                      <path d="M 45 28 Q 50 38 56 32" fill="none" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
                      <polygon points="18,48 50,34 82,48" fill="#F59E0B" />
                    </g>
                  )}
                  {idx === 3 && (
                    /* Magnifying Glass Inspecting Quality Gauge */
                    <g transform={`translate(${isActive ? glassSweep * 0.25 : 0}, 0)`}>
                      <circle cx="44" cy="44" r="24" fill="#FFFFFF" stroke={accent} strokeWidth="5" />
                      <line x1="62" y1="62" x2="84" y2="84" stroke={accent} strokeWidth="7" strokeLinecap="round" />
                      <polyline points="32,45 41,54 57,36" fill="none" stroke="#10B981" strokeWidth="5" />
                    </g>
                  )}
                  {idx === 4 && (
                    /* Golden Key Handover */
                    <g>
                      <circle cx="32" cy="48" r="16" fill="none" stroke="#D97706" strokeWidth="6" />
                      <circle cx="32" cy="48" r="6" fill="#F59E0B" />
                      <line x1="48" y1="48" x2="86" y2="48" stroke="#D97706" strokeWidth="6" />
                      <line x1="70" y1="48" x2="70" y2="62" stroke="#D97706" strokeWidth="5" />
                      <line x1="82" y1="48" x2="82" y2="58" stroke="#D97706" strokeWidth="5" />
                    </g>
                  )}
                </svg>

                <div style={{ fontSize: 21, fontWeight: 900, color: PMP_THEME.ink }}>{p.name}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: PMP_THEME.inkMuted }}>{p.desc}</div>
              </div>
            );
          })}
        </div>

        <div
          style={{
            borderRight: `5px solid ${PMP_THEME.emeraldDeep}`,
            backgroundColor: '#FFFFFF',
            padding: '16px 24px',
            fontSize: 20,
            fontWeight: 700,
            color: PMP_THEME.ink,
            textAlign: 'center',
          }}
        >
          توقيع الميثاق ← رسم الخطة ← بناء المخرج ← الفحص المستمر ← تسليم المفتاح للقيمة
        </div>
      </div>
    </PmpDossierSheet>
  );
};
