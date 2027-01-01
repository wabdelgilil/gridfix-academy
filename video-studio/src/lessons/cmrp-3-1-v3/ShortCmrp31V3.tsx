import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import { beatSpring, StampSlam } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';

const SHORT_CAPTIONS = [
  { start: 0, end: 260, ar: 'طريق 6 حارات ينتهي بكوبري حارة واحدة… توسيعه بيزيد الزحام بس!', en: '6 lanes into a 1-lane bridge… widening only grows the queue!' },
  { start: 260, end: 560, ar: 'في خط التعبئة: الغسيل 120، التعبئة 80، التغطية 110، التغليف 130', en: 'Bottling line: Wash 120, Fill 80, Cap 110, Pack 130' },
  { start: 560, end: 880, ar: 'صرفوا 200,000$ على الغسيل… المبيعات فضلت 80 والباقي تكدّس!', en: '$200k washer upgrade… sales stayed 80 and WIP flooded!' },
  { start: 880, end: 1140, ar: 'ساعة ضائعة على الاختناق = 24,000$ مفقودة من المصنع للأبد!', en: '1 hour lost at the bottleneck = $24,000 gone forever!' },
  { start: 1140, end: 1350, ar: 'جرّب محاكي الاختناق مجاناً على academy.gridfix.net', en: 'Try the free Bottleneck Simulator at academy.gridfix.net' },
];

const FLIP_FRAME = 540;

export const ShortCmrp31V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isWipFlood = frame >= FLIP_FRAME;
  const stampP = beatSpring(frame, FLIP_FRAME + 36, fps, { damping: 14, stiffness: 185, mass: 0.8 });

  const activeCaption =
    SHORT_CAPTIONS.find((c) => frame >= c.start && frame < c.end) ??
    SHORT_CAPTIONS[SHORT_CAPTIONS.length - 1];

  const bg = isWipFlood ? SCADA.bg : EDITORIAL.paper;
  const ink = isWipFlood ? SCADA.text : EDITORIAL.ink;
  const muted = isWipFlood ? SCADA.muted : EDITORIAL.inkMuted;
  const grid = isWipFlood ? SCADA.grid : EDITORIAL.grid;
  const accent = isWipFlood ? SCADA.amber : EDITORIAL.redline;
  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.linear,
  });

  const stations = [
    { name: lang === 'ar' ? '1. الغسيل' : '1. Wash', val: isWipFlood ? 160 : 120, col: isWipFlood ? '#F43F5E' : '#0284C7', note: isWipFlood ? '+$200k' : 'spare' },
    { name: lang === 'ar' ? '2. التعبئة (القيد)' : '2. Fill (LOCK)', val: 80, col: '#D97706', note: 'BOTTLENECK' },
    { name: lang === 'ar' ? '3. التغطية' : '3. Cap', val: 110, col: '#0284C7', note: 'act: 80' },
    { name: lang === 'ar' ? '4. التغليف' : '4. Pack', val: 130, col: '#0284C7', note: 'act: 80' },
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
          borderBottom: `2px solid ${isWipFlood ? SCADA.border : EDITORIAL.rule}`,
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
          CMRP 3.1 // TOC
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 21, fontWeight: 700, color: muted }}>
          {BRAND_COPY.platformUrl}
        </span>
      </div>

      {/* Center Animated Stage */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 984 1140" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Hero Headline Banner */}
          <rect
            x={14}
            y={24}
            width={956}
            height={226}
            rx={22}
            fill={isWipFlood ? '#171A21' : '#FBF9F5'}
            stroke={accent}
            strokeWidth={3}
          />
          <SvgBiText lang={lang} x={492} y={102} textAnchor="middle" fill={accent} fontSize={40} fontWeight={800}>
            {isWipFlood
              ? lang === 'ar' ? 'المبيعات لسه 80 زجاجة/دقيقة!' : 'OUTPUT STILL 80 BPM!'
              : lang === 'ar' ? 'فين أخطر خطأ في المصانع؟' : 'THE COSTLIEST PLANT TRAP'}
          </SvgBiText>
          <text x={492} y={178} textAnchor="middle" fill={isWipFlood ? '#F8FAFC' : '#0F172A'} fontSize={42} fontWeight={800} fontFamily={IBM_MONO}>
            {isWipFlood ? '160 − 80 = +80 WIP/min' : 'Throughput = min(R1..Rn)'}
          </text>

          {/* 4 Vertical Station Capacity Bars */}
          <rect
            x={14}
            y={284}
            width={956}
            height={560}
            rx={22}
            fill={isWipFlood ? '#171A21' : '#FBF9F5'}
            stroke={isWipFlood ? '#334155' : EDITORIAL.rule}
            strokeWidth={2.5}
          />

          {/* Ceiling dashed line at 80 */}
          <line x1={54} y1={594} x2={930} y2={594} stroke="#FBBF24" strokeWidth={4} strokeDasharray="16 10" />

          {stations.map((st, idx) => {
            const barW = 166;
            const bx = 86 + idx * 214;
            const barH = st.val * 2.15;
            const by = 766 - barH;
            return (
              <g key={idx}>
                <rect x={bx} y={by} width={barW} height={barH} rx={12} fill={st.col} stroke="#0F172A" strokeWidth={3} />
                <text x={bx + barW / 2} y={by + 44} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={800} fontFamily={IBM_MONO}>
                  {st.val}
                </text>
                <text x={bx + barW / 2} y={by + 74} textAnchor="middle" fill="#F8FAFC" fontSize={18} fontWeight={700} fontFamily={IBM_MONO}>
                  {st.note}
                </text>
                <SvgBiText lang={lang} x={bx + barW / 2} y={810} textAnchor="middle" fill={isWipFlood ? '#F8FAFC' : '#0F172A'} fontSize={24} fontWeight={800}>
                  {st.name}
                </SvgBiText>
              </g>
            );
          })}

          {/* Ceiling Pill rendered AFTER bars cleanly above Bar 2 (80) */}
          <rect x={282} y={534} width={202} height={42} rx={10} fill="#0F172A" stroke="#FBBF24" strokeWidth={2.5} />
          <SvgBiText lang={lang} x={383} y={562} textAnchor="middle" fill="#FBBF24" fontSize={21} fontWeight={800}>
            {lang === 'ar' ? 'السقف: 80/دقيقة' : 'MAX: 80 BPM'}
          </SvgBiText>

          {isWipFlood && (
            <StampSlam
              x={492}
              y={464}
              width={490}
              rotate={-4}
              text={lang === 'ar' ? 'عائد الـ 200 ألف دولار = صفر!' : '$200,000 ROI = $0!'}
              color="#EF4444"
              bg="rgba(15,23,42,0.96)"
              fontSize={28}
              fontFamily={IBM_ARABIC}
              progress={stampP}
              rtl={lang === 'ar'}
            />
          )}

          {/* Bottom Golden Rule KPI Box */}
          <rect x={14} y={880} width={956} height={224} rx={22} fill="#0F172A" stroke="#10B981" strokeWidth={3} />
          <SvgBiText lang={lang} x={492} y={946} textAnchor="middle" fill="#A7F3D0" fontSize={28} fontWeight={800}>
            {lang === 'ar' ? 'ساعة توقف واحدة على الاختناق' : '1 Hour Lost at Bottleneck'}
          </SvgBiText>
          <text x={492} y={1038} textAnchor="middle" fill="#FBBF24" fontSize={68} fontWeight={800} fontFamily={IBM_MONO}>
            $24,000 LOST
          </text>
          <SvgBiText lang={lang} x={492} y={1082} textAnchor="middle" fill="#94A3B8" fontSize={22} fontWeight={700}>
            {lang === 'ar' ? '80 زجاجة × 60 دقيقة × 5$ هامش مساهمة' : '80 bpm × 60 min × $5 contribution margin'}
          </SvgBiText>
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
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.45,
          color: '#FFFFFF',
        }}
      >
        {lang === 'ar' ? activeCaption.ar : activeCaption.en}
      </div>

      {/* Bottom Progress Bar */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 10, backgroundColor: 'rgba(255,255,255,0.12)' }}>
        <div style={{ width: `${progressPct}%`, height: '100%', backgroundColor: accent }} />
      </div>
    </AbsoluteFill>
  );
};
