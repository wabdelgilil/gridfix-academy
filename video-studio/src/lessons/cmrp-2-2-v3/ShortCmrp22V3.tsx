import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, StampSlam } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';

const SHORT_CAPTIONS = [
  { start: 0, end: 260, ar: 'تسريب زيت خفيف واخد RPN = 180… وصمام غلاية ملتصق واخد 60 بس!', en: 'Minor oil drip scores RPN 180… seized boiler PSV scores only 60!' },
  { start: 260, end: 520, ar: 'لو رتبت بالأكبر رقمياً: هتسيب الغلاية وتصلح تنقيط الزيت!', en: 'Sort by highest RPN alone: you skip the boiler and fix the drip!' },
  { start: 520, end: 840, ar: 'القاعدة الذهبية في AIAG-VDA: الشدة (9 أو 10) تتصدر فوراً!', en: 'AIAG-VDA rule: Severity 9 or 10 ALWAYS leads first!' },
  { start: 840, end: 1120, ar: 'صمام الأمان (S=10) أولوية عالية H… والزيت (S=3) منخفضة L!', en: 'Boiler PSV (S=10) is AP = HIGH… Oil drip (S=3) is AP = LOW!' },
  { start: 1120, end: 1350, ar: 'جرّب جدول FMEA التفاعلي مجاناً على academy.gridfix.net', en: 'Try the free FMEA Table at academy.gridfix.net' },
];

const FLIP_FRAME = 540;

export const ShortCmrp22V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isApMode = frame >= FLIP_FRAME;
  const flipP = beatProgress(frame, FLIP_FRAME, 34);
  const stampP = beatSpring(frame, FLIP_FRAME + 32, fps, { damping: 14, stiffness: 180, mass: 0.8 });

  const activeCaption =
    SHORT_CAPTIONS.find((c) => frame >= c.start && frame < c.end) ??
    SHORT_CAPTIONS[SHORT_CAPTIONS.length - 1];

  const bg = isApMode ? SCADA.bg : EDITORIAL.paper;
  const ink = isApMode ? SCADA.text : EDITORIAL.ink;
  const muted = isApMode ? SCADA.muted : EDITORIAL.inkMuted;
  const grid = isApMode ? SCADA.grid : EDITORIAL.grid;
  const accent = isApMode ? SCADA.emerald : EDITORIAL.redline;
  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });

  // Card positions swap vertically on flip
  const leakY = 480 + flipP * 260;
  const valveY = 740 - flipP * 260;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bg,
        color: ink,
        fontFamily: IBM_ARABIC,
        direction: lang === 'ar' ? 'rtl' : 'ltr',
        backgroundImage: `
          linear-gradient(to right, ${grid} 1px, transparent 1px),
          linear-gradient(to bottom, ${grid} 1px, transparent 1px)
        `,
        backgroundSize: '44px 44px',
        padding: '84px 48px 220px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
      }}
    >
      {/* Top Safe Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `2px solid ${isApMode ? SCADA.border : EDITORIAL.rule}`,
          paddingBottom: 18,
        }}
      >
        <span
          style={{
            backgroundColor: accent,
            color: '#FFFFFF',
            fontFamily: IBM_MONO,
            fontSize: 22,
            fontWeight: 800,
            padding: '8px 18px',
            borderRadius: 8,
          }}
        >
          CMRP 2.2 // FMEA
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 21, fontWeight: 700, color: muted }}>
          {BRAND_COPY.platformUrl}
        </span>
      </div>

      {/* Center Animated Stage */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 984 1140" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Top Cartoon Hook */}
          <rect
            x={14}
            y={20}
            width={956}
            height={380}
            rx={22}
            fill={isApMode ? '#171A21' : '#FBF9F5'}
            stroke={accent}
            strokeWidth={3}
          />
          <SvgBiText lang={lang} x={492} y={76} textAnchor="middle" fill={accent} fontSize={34} fontWeight={800}>
            {isApMode
              ? lang === 'ar' ? 'معيار AP يقلب الأولوية لحماية الأرواح!' : 'AP FLIPS PRIORITY TO SAVE LIVES!'
              : lang === 'ar' ? 'أشهر فخ في امتحان CMRP!' : 'FAMOUS CMRP EXAM TRAP!'}
          </SvgBiText>

          <CartoonCharacter
            x={210}
            y={302}
            scale={1.36}
            role="pm"
            mood={isApMode ? 'happy' : 'worried'}
            facing="right"
            holding="clipboard"
          />
          <CartoonCharacter
            x={774}
            y={302}
            scale={1.36}
            role="worker"
            mood={isApMode ? 'happy' : 'worried'}
            facing="left"
            hasHardhat={true}
            holding="wrench"
          />
          <CartoonSpeechBubble
            x={492}
            y={170}
            w={370}
            text={
              isApMode
                ? lang === 'ar' ? 'الشدة 10 تتصدر دائماً!' : 'Severity 10 ALWAYS leads!'
                : lang === 'ar' ? 'مين نصلّح الأول؟' : 'Which one do we fix FIRST?'
            }
            color={isApMode ? '#059669' : '#BE123C'}
            bg={isApMode ? '#ECFDF5' : '#FFF1F2'}
          />

          {/* Card A: Minor Oil Drip (RPN 180, S=3, AP=L) */}
          <g transform={`translate(18, ${leakY})`}>
            <rect
              x={0}
              y={0}
              width={948}
              height={196}
              rx={18}
              fill={isApMode ? '#171A21' : '#F0F9FF'}
              stroke={isApMode ? '#64748B' : '#0369A1'}
              strokeWidth={3.5}
            />
            <rect x={24} y={28} width={186} height={140} rx={14} fill="#0F172A" />
            <text x={117} y={76} textAnchor="middle" fill="#94A3B8" fontSize={20} fontWeight={700} fontFamily={IBM_MONO}>
              3 × 10 × 6
            </text>
            <text x={117} y={136} textAnchor="middle" fill="#38BDF8" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
              180
            </text>
            <SvgBiText lang={lang} x={914} y={76} textAnchor="end" fill={isApMode ? '#CBD5E1' : '#0F172A'} fontSize={34} fontWeight={800}>
              {lang === 'ar' ? 'تسريب جوان زيت خفيف' : 'Minor Oil Cover Drip'}
            </SvgBiText>
            <text x={240} y={142} fill={isApMode ? '#34D399' : '#0369A1'} fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
              S = 3 • AP = LOW
            </text>
            {isApMode && (
              <StampSlam
                x={728}
                y={136}
                width={290}
                rotate={-4}
                text={lang === 'ar' ? 'أولوية منخفضة L' : 'LOW PRIORITY'}
                color="#10B981"
                bg="rgba(6,78,59,0.95)"
                fontSize={23}
                fontFamily={IBM_ARABIC}
                progress={stampP}
                rtl={lang === 'ar'}
              />
            )}
          </g>

          {/* Card B: Seized Boiler PSV (RPN 60, S=10, AP=H) */}
          <g transform={`translate(18, ${valveY})`}>
            <rect
              x={0}
              y={0}
              width={948}
              height={196}
              rx={18}
              fill={isApMode ? '#4C0519' : '#FFF1F2'}
              stroke="#F43F5E"
              strokeWidth={4.5}
            />
            <rect x={24} y={28} width={186} height={140} rx={14} fill="#0F172A" stroke="#F43F5E" strokeWidth={2} />
            <text x={117} y={76} textAnchor="middle" fill="#FDA4AF" fontSize={20} fontWeight={700} fontFamily={IBM_MONO}>
              10 × 2 × 3
            </text>
            <text x={117} y={136} textAnchor="middle" fill="#FB7185" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
              60
            </text>
            <SvgBiText lang={lang} x={914} y={76} textAnchor="end" fill={isApMode ? '#FFFFFF' : '#881337'} fontSize={34} fontWeight={800}>
              {lang === 'ar' ? 'صمام أمان غلاية ملتصق' : 'Seized Boiler PSV'}
            </SvgBiText>
            <text x={240} y={142} fill="#FB7185" fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
              S = 10 • AP = HIGH
            </text>
            {isApMode && (
              <StampSlam
                x={728}
                y={136}
                width={290}
                rotate={-4}
                text={lang === 'ar' ? 'يتصدر فوراً #1!' : 'PRIORITY #1!'}
                color="#F43F5E"
                bg="rgba(15,23,42,0.95)"
                fontSize={23}
                fontFamily={IBM_ARABIC}
                progress={stampP}
                rtl={lang === 'ar'}
              />
            )}
          </g>
        </svg>
      </div>

      {/* Mobile-Safe Caption Pill */}
      <div
        style={{
          backgroundColor: '#0F172A',
          border: `2.5px solid ${accent}`,
          borderRadius: 18,
          padding: '22px 28px',
          textAlign: 'center',
          fontSize: 33,
          fontWeight: 800,
          lineHeight: 1.45,
          color: '#FFFFFF',
        }}
      >
        {lang === 'ar' ? activeCaption.ar : activeCaption.en}
      </div>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          backgroundColor: 'rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ width: `${progressPct}%`, height: '100%', backgroundColor: accent }} />
      </div>
    </AbsoluteFill>
  );
};
