import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import { beatSpring, StampSlam } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';

const SHORT_CAPTIONS = [
  { start: 0, end: 260, ar: 'لو بطارية كاشف الدخان خلصت… هيفضل ساكت لحد الحريق!', en: 'Dead smoke alarm battery? Total silence until fire!' },
  { start: 260, end: 540, ar: 'نفس الفخ في صمامات الأمان PRV ومولدات الطوارئ!', en: 'Same trap in PRV safety valves & standby gensets!' },
  { start: 540, end: 860, ar: 'معادلة RCM: FFI = 2 × U × MTBF', en: 'RCM Formula: FFI = 2 × U × MTBF' },
  { start: 860, end: 1120, ar: 'عمر 120 شهراً وجاهزية 99% تعطي 2.4 شهر — نقرّب للأسفل لشهرين!', en: 'MTBF = 120 mo, A = 99% → 2.4 mo → Round DOWN to 2 mo!' },
  { start: 1120, end: 1350, ar: 'جرّب شجرة قرار RCM مجاناً على academy.gridfix.net', en: 'Try the free RCM Decision Tree at academy.gridfix.net' },
];

const FLIP_FRAME = 540;

export const ShortCmrp23V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isMathMode = frame >= FLIP_FRAME;
  const stampP = beatSpring(frame, FLIP_FRAME + 30, fps, { damping: 14, stiffness: 180, mass: 0.8 });

  const activeCaption =
    SHORT_CAPTIONS.find((c) => frame >= c.start && frame < c.end) ??
    SHORT_CAPTIONS[SHORT_CAPTIONS.length - 1];

  const bg = isMathMode ? SCADA.bg : EDITORIAL.paper;
  const ink = isMathMode ? SCADA.text : EDITORIAL.ink;
  const muted = isMathMode ? SCADA.muted : EDITORIAL.inkMuted;
  const grid = isMathMode ? SCADA.grid : EDITORIAL.grid;
  const accent = isMathMode ? SCADA.emerald : EDITORIAL.redline;
  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });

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
          borderBottom: `2px solid ${isMathMode ? SCADA.border : EDITORIAL.rule}`,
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
          CMRP 2.3 // RCM & FFI
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 21, fontWeight: 700, color: muted }}>
          {BRAND_COPY.platformUrl}
        </span>
      </div>

      {/* Center Animated Stage */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 984 1140" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Top Visual Panel */}
          <rect
            x={14}
            y={20}
            width={956}
            height={420}
            rx={22}
            fill={isMathMode ? '#171A21' : '#FBF9F5'}
            stroke={accent}
            strokeWidth={3.5}
          />
          <SvgBiText lang={lang} x={492} y={80} textAnchor="middle" fill={accent} fontSize={36} fontWeight={800}>
            {isMathMode
              ? lang === 'ar' ? 'الحل الهندسي: معادلة FFI' : 'RCM DEFENSE: FFI FORMULA'
              : lang === 'ar' ? 'خطر الأعطال المخفية الصامتة!' : 'THE HIDDEN FAILURE TRAP!'}
          </SvgBiText>

          <CartoonCharacter
            x={210}
            y={340}
            scale={1.4}
            role="pm"
            mood={isMathMode ? 'happy' : 'worried'}
            facing="right"
            holding="clipboard"
          />

          {/* Smoke Detector / PRV Icon */}
          <g transform="translate(590, 180)">
            <rect x={-110} y={-40} width={220} height={116} rx={18} fill="#0F172A" stroke={accent} strokeWidth={3} />
            <text x={0} y={8} textAnchor="middle" fill="#F8FAFC" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
              PRV-401
            </text>
            <SvgBiText lang={lang} x={0} y={50} textAnchor="middle" fill={isMathMode ? '#34D399' : '#FCA5A5'} fontSize={22} fontWeight={800}>
              {isMathMode
                ? lang === 'ar' ? 'اختبار FFT دوري' : 'Periodic FFT Test'
                : lang === 'ar' ? 'صفر إنذار!' : 'ZERO ALARM!'}
            </SvgBiText>
          </g>

          <CartoonSpeechBubble
            x={730}
            y={340}
            w={286}
            text={
              isMathMode
                ? lang === 'ar' ? 'قرّب للأسفل دائماً!' : 'Always round DOWN!'
                : lang === 'ar' ? 'متجمد في صمت!' : 'Frozen in silence!'
            }
            color={isMathMode ? '#0F766E' : '#BE123C'}
            bg={isMathMode ? '#ECFDF5' : '#FFF1F2'}
          />

          {/* Formula Card */}
          <rect x={14} y={480} width={956} height={240} rx={22} fill="#0F172A" stroke="#38BDF8" strokeWidth={3.5} />
          <text x={492} y={554} textAnchor="middle" fill="#38BDF8" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
            FFI = 2 × (1 − A) × MTBF
          </text>
          <text x={492} y={634} textAnchor="middle" fill="#FFFFFF" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
            2 × 0.01 × 120 = 2.4 mo
          </text>
          <SvgBiText lang={lang} x={492} y={692} textAnchor="middle" fill="#94A3B8" fontSize={25} fontWeight={700}>
            {lang === 'ar' ? 'صمام أمان: عمر 10 سنوات • جاهزية 99%' : 'Safety PRV: 10 yr MTBF • 99% target'}
          </SvgBiText>

          {/* Rounded Down Comparison */}
          <rect x={14} y={760} width={460} height={300} rx={20} fill="#064E3B" stroke="#10B981" strokeWidth={4} />
          <text x={244} y={842} textAnchor="middle" fill="#A7F3D0" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
            ROUND DOWN
          </text>
          <text x={244} y={928} textAnchor="middle" fill="#FFFFFF" fontSize={62} fontWeight={800} fontFamily={IBM_MONO}>
            2 mo
          </text>
          <SvgBiText lang={lang} x={244} y={1004} textAnchor="middle" fill="#34D399" fontSize={28} fontWeight={800}>
            {lang === 'ar' ? 'جاهزية 99.17% ✓' : '99.17% SAFE ✓'}
          </SvgBiText>

          <rect x={510} y={760} width={460} height={300} rx={20} fill="#450A0A" stroke="#EF4444" strokeWidth={4} />
          <text x={740} y={842} textAnchor="middle" fill="#FECACA" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
            ANNUAL TRAP
          </text>
          <text x={740} y={928} textAnchor="middle" fill="#FFFFFF" fontSize={62} fontWeight={800} fontFamily={IBM_MONO}>
            12 mo
          </text>
          <SvgBiText lang={lang} x={740} y={1004} textAnchor="middle" fill="#F87171" fontSize={28} fontWeight={800}>
            {lang === 'ar' ? 'جاهزية 95.0% ✕' : '95.0% FAIL ✕'}
          </SvgBiText>

          {isMathMode && (
            <StampSlam
              x={492}
              y={1092}
              width={440}
              rotate={-3}
              text={lang === 'ar' ? 'ممنوع RTF لأجهزة السلامة!' : 'NO RTF ON SAFETY GEAR!'}
              color="#EF4444"
              bg="rgba(15,23,42,0.96)"
              fontSize={24}
              fontFamily={IBM_ARABIC}
              progress={stampP}
              rtl={lang === 'ar'}
            />
          )}
        </svg>
      </div>

      {/* Synchronized Caption Pill */}
      <div
        style={{
          backgroundColor: '#0F172A',
          border: `2.5px solid ${accent}`,
          borderRadius: 18,
          padding: '22px 28px',
          textAlign: 'center',
          fontSize: 34,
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
