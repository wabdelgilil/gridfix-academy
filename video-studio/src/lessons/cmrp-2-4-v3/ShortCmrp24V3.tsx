import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import { beatSpring, StampSlam } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';

const SHORT_CAPTIONS = [
  { start: 0, end: 260, ar: 'عشر طلمبات متطابقة… واحدة بتضرب بعد 200 ساعة!', en: '10 identical pumps… one fails at 200 hours!' },
  { start: 260, end: 520, ar: 'المدير بيقول: نعمل عمرة للكل كل 6 شهور! استنى لحظة!', en: 'Manager says: overhaul all every 6 months! Hold on!' },
  { start: 520, end: 820, ar: 'عند β أقل من 1 (وفيات رضع): العمرة بالزمن تضاعف الأعطال!', en: 'Below β = 1 (infant mortality): PM doubles failures!' },
  { start: 820, end: 1120, ar: 'فقط عند β أكبر من 1 (تآكل): بدّل قبل عمر B10 بأمان!', en: 'Only above β = 1 (wear-out): replace safely near B10!' },
  { start: 1120, end: 1350, ar: 'جرّب مستكشف ويبول مجاناً على academy.gridfix.net', en: 'Try the free Weibull Explorer at academy.gridfix.net' },
];

export const ShortCmrp24V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isWeibull = frame >= 520;
  const isWearOut = frame >= 820;
  const stampP = beatSpring(frame, 850, fps, { damping: 14, stiffness: 180, mass: 0.8 });

  const activeCaption =
    SHORT_CAPTIONS.find((c) => frame >= c.start && frame < c.end) ??
    SHORT_CAPTIONS[SHORT_CAPTIONS.length - 1];

  const bg = isWeibull ? SCADA.bg : EDITORIAL.paper;
  const ink = isWeibull ? SCADA.text : EDITORIAL.ink;
  const muted = isWeibull ? SCADA.muted : EDITORIAL.inkMuted;
  const grid = isWeibull ? SCADA.grid : EDITORIAL.grid;
  const accent = isWearOut ? SCADA.emerald : isWeibull ? '#F43F5E' : EDITORIAL.brandBlue;

  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });

  const rows = [
    {
      beta: 'β = 0.65',
      titleAr: 'وفيات الرضع (تركيب)',
      titleEn: 'Infant Mortality',
      verdictAr: 'العمرة بالزمن ضارة!',
      verdictEn: 'Time PM HARMFUL!',
      color: '#F43F5E',
      path: 'M 20 18 Q 52 72 130 82 L 240 86',
      active: isWeibull && !isWearOut,
    },
    {
      beta: 'β = 1.05',
      titleAr: 'فشل عشوائي أسي',
      titleEn: 'Random Failure',
      verdictAr: 'مراقبة CBM أو RTF',
      verdictEn: 'CBM or Class C RTF',
      color: '#F59E0B',
      path: 'M 20 52 L 240 52',
      active: false,
    },
    {
      beta: 'β = 3.8',
      titleAr: 'تآكل مرتبط بالعمر',
      titleEn: 'Wear-Out Cliff',
      verdictAr: 'بدّل عند عمر B10!',
      verdictEn: 'Replace near B10!',
      color: '#10B981',
      path: 'M 20 84 L 124 80 Q 178 68 240 16',
      active: isWearOut,
    },
  ];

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
          borderBottom: `2px solid ${isWeibull ? SCADA.border : EDITORIAL.rule}`,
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
          CMRP 2.4 // WEIBULL
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 21, fontWeight: 700, color: muted }}>
          {BRAND_COPY.platformUrl}
        </span>
      </div>

      {/* Main Visual Stage */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 984 1140" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Top Cartoon Banner */}
          <rect
            x={14}
            y={20}
            width={956}
            height={380}
            rx={22}
            fill={isWeibull ? '#171A21' : '#FBF9F5'}
            stroke={accent}
            strokeWidth={3}
          />
          <SvgBiText lang={lang} x={492} y={76} textAnchor="middle" fill={accent} fontSize={34} fontWeight={800}>
            {isWeibull
              ? lang === 'ar' ? 'معامل بيتا (β) يكشف السر!' : 'BETA (β) REVEALS THE TRUTH!'
              : lang === 'ar' ? 'نعمل عمرة لكل الطلمبات؟' : 'OVERHAUL ALL 10 PUMPS?'}
          </SvgBiText>

          <CartoonCharacter
            x={210}
            y={308}
            scale={1.36}
            role="pm"
            mood={isWearOut ? 'happy' : isWeibull ? 'worried' : 'focused'}
            facing="right"
            holding="clipboard"
          />
          <CartoonSpeechBubble
            x={475}
            y={144}
            w={310}
            text={
              isWearOut
                ? lang === 'ar' ? 'بدّل قبل B10 بس!' : 'Replace at B10!'
                : lang === 'ar' ? 'العمرة هنا خطأ!' : 'Check β first!'
            }
            color="#0F766E"
            bg="#ECFDF5"
          />
          <CartoonCharacter
            x={785}
            y={308}
            scale={1.36}
            role="sponsor"
            mood={isWearOut ? 'focused' : 'angry'}
            facing="left"
            holding="none"
          />

          {/* Three Beta Curve Cards */}
          {rows.map((r, idx) => {
            const ry = 446 + idx * 224;
            return (
              <g key={r.beta} transform={`translate(18, ${ry})`}>
                <rect
                  x={0}
                  y={0}
                  width={948}
                  height={196}
                  rx={18}
                  fill={isWeibull ? '#171A21' : '#FFFFFF'}
                  stroke={r.color}
                  strokeWidth={r.active ? 5 : 2.5}
                />
                {/* Mini Hazard Curve Plot */}
                <g transform="translate(26, 44)">
                  <rect x={0} y={0} width={264} height={106} rx={10} fill="#0F172A" stroke="#334155" strokeWidth={1.5} />
                  <path d={r.path} fill="none" stroke={r.color} strokeWidth={6} strokeLinecap="round" />
                </g>

                <text x={324} y={64} fill={r.color} fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                  {r.beta}
                </text>
                <SvgBiText lang={lang} x={918} y={68} textAnchor="end" fill={isWeibull ? '#FFFFFF' : '#0F172A'} fontSize={32} fontWeight={800}>
                  {lang === 'ar' ? r.titleAr : r.titleEn}
                </SvgBiText>
                <SvgBiText lang={lang} x={918} y={134} textAnchor="end" fill={r.color} fontSize={28} fontWeight={800}>
                  {lang === 'ar' ? r.verdictAr : r.verdictEn}
                </SvgBiText>

                {r.active && isWearOut && (
                  <StampSlam
                    x={476}
                    y={132}
                    width={256}
                    rotate={-5}
                    text={lang === 'ar' ? 'η = 63.2% فشل' : 'η = 63.2% FAIL'}
                    color="#10B981"
                    bg="rgba(15,23,42,0.96)"
                    fontSize={22}
                    fontFamily={IBM_ARABIC}
                    progress={stampP}
                    rtl={lang === 'ar'}
                  />
                )}
              </g>
            );
          })}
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

      {/* Progress Hairline */}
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
