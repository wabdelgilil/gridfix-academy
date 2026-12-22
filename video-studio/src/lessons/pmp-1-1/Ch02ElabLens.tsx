import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ElabLens: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [60, 520], [0.55, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const showOR = spring({ frame: frame - 510, fps, config: SPRING_CRISP });
  const showDoor = spring({ frame: frame - 555, fps, config: SPRING_CRISP });
  const showExit = spring({ frame: frame - 600, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="التفصيل التدريجي (Progressive Elaboration) — من فكرة عامة لمخطط دقيق"
      sectionTag="PROGRESSIVE ELABORATION"
      sheetLabel="PMP 1.1 // 02 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <defs>
            <linearGradient id="goldBezel3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <clipPath id="lensClip3">
              <circle cx={600} cy={205} r={162} />
            </clipPath>
          </defs>

          {/* LEFT: DAY-1 HIGH-LEVEL VISION */}
          <CartoonCharacter x={135} y={295} scale={0.98} role="pm" mood="happy" facing="right" holding="clipboard" />
          <CartoonSpeechBubble x={175} y={135} w={215} text="الهدف: مستشفى لـ 200 مريض" color="#0369A1" bg="#E0F2FE" />

          {/* RIGHT: DOCTORS & NURSES CO-DESIGNING DETAILS */}
          <CartoonCharacter x={1065} y={295} scale={0.98} role="stakeholder" mood="happy" facing="left" shirtColor="#FFFFFF" holding="tablet" />
          <CartoonSpeechBubble x={1015} y={135} w={215} text="نحتاج باباً بعرض مترين!" color="#064E3B" bg="#ECFDF5" />

          {/* CENTER: GOLDEN ZOOM LENS REVEALING HOSPITAL BLUEPRINT DETAILS */}
          <line x1={715} y1={315} x2={815} y2={400} stroke="#475569" strokeWidth={24} strokeLinecap="round" />
          <line x1={715} y1={315} x2={815} y2={400} stroke="url(#goldBezel3)" strokeWidth={14} strokeLinecap="round" />

          <circle cx={600} cy={205} r={164} fill="#0B1320" />
          <g clipPath="url(#lensClip3)">
            <g transform={`translate(600, 205) scale(${zoom}) translate(-600, -205)`}>
              {/* Blueprint Grid */}
              {[105, 155, 205, 255, 305].map((gy) => (
                <line key={gy} x1={420} y1={gy} x2={780} y2={gy} stroke="rgba(56,189,248,0.22)" strokeWidth={1.5} />
              ))}
              {/* Hospital Floorplan */}
              <rect x={465} y={95} width={270} height={220} fill="rgba(16,185,129,0.14)" stroke={PMP_THEME.emerald} strokeWidth={4} />
              <line x1={465} y1={205} x2={735} y2={205} stroke="#38BDF8" strokeWidth={3} />
              <line x1={600} y1={95} x2={600} y2={315} stroke="#38BDF8" strokeWidth={3} />

              {/* 1. Operating Room (45.6s) */}
              <g opacity={showOR}>
                <rect x={480} y={115} width={105} height={70} rx={4} fill="rgba(56,189,248,0.25)" stroke="#38BDF8" strokeWidth={2} />
                <text x={532} y={155} textAnchor="middle" fill="#FFF" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
                  غرفة عمليات
                </text>
              </g>

              {/* 2. Wide 2.0m Door (46.8s) */}
              <g opacity={showDoor}>
                <rect x={630} y={196} width={75} height={18} rx={3} fill={PMP_THEME.gold} />
                <text x={667} y={175} textAnchor="middle" fill={PMP_THEME.gold} fontSize={15} fontWeight={900} fontFamily={IBM_ARABIC}>
                  عرض الباب 2م ✓
                </text>
              </g>

              {/* 3. Evacuation Path (48.2s) */}
              <g opacity={showExit}>
                <path d="M 520 260 H 690" stroke={PMP_THEME.emerald} strokeWidth={5} strokeDasharray="8,4" />
                <polygon points="690,250 712,260 690,270" fill={PMP_THEME.emerald} />
                <text x={600} y={242} textAnchor="middle" fill="#A7F3D0" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC}>
                  مسار الإخلاء ➔
                </text>
              </g>
            </g>
          </g>
          <circle cx={600} cy={205} r={164} fill="none" stroke="url(#goldBezel3)" strokeWidth={12} />

          <text x={600} y={435} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            نبدأ بالهدف الكبير، وبنفصّل الخطة تدريجياً كل ما نقعد مع المعنيين وتزيد المعلومات!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
