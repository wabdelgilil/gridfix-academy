import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText } from '../../v3/i18n';
import { beatSpring, StampSlam } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';

const SHORT_CAPTIONS = [
  { start: 0, end: 270, ar: 'صمام أمان (PSV) على خزان غاز… احتمالية فشله 1 من 5 فقط!', en: 'Gas vessel PSV valve… failure probability is just 1 of 5!' },
  { start: 270, end: 540, ar: 'المدير يقول: 1 × 5 = 5 ← فئة C غير حرجة!', en: 'Manager says: 1 × 5 = 5 → Tier C non-critical!' },
  { start: 540, end: 870, ar: 'أشهر فخ في CMRP — قاعدة تجاوز السلامة (EHS = 5) مفعّلة!', en: 'Classic CMRP trap! EHS = 5 Safety Override triggered!' },
  { start: 870, end: 1120, ar: 'يُقفل فوراً على فئة A تلقائياً — الأرواح ليست متوسطاً حسابياً!', en: 'Locked straight to Tier A — lives are never averaged!' },
  { start: 1120, end: 1350, ar: 'جرّب مصفوفة الحرجية مجاناً على academy.gridfix.net', en: 'Try the free Criticality Matrix at academy.gridfix.net' },
];

const FLIP_FRAME = 540;

export const ShortCmrp21V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isOverride = frame >= FLIP_FRAME;
  const stampP = beatSpring(frame, FLIP_FRAME + 24, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const pulse = (frame % 32) / 32;

  const activeCaption =
    SHORT_CAPTIONS.find((c) => frame >= c.start && frame < c.end) ??
    SHORT_CAPTIONS[SHORT_CAPTIONS.length - 1];

  const bg = isOverride ? SCADA.bg : EDITORIAL.paper;
  const ink = isOverride ? SCADA.text : EDITORIAL.ink;
  const muted = isOverride ? SCADA.muted : EDITORIAL.inkMuted;
  const grid = isOverride ? SCADA.grid : EDITORIAL.grid;
  const accent = isOverride ? '#EF4444' : EDITORIAL.brandBlue;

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
          borderBottom: `2px solid ${isOverride ? SCADA.border : EDITORIAL.rule}`,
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
          CMRP 2.1 // EHS = 5
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 21, fontWeight: 700, color: muted }}>
          {BRAND_COPY.platformUrl}
        </span>
      </div>

      {/* Center Animated PSV Safety Override Visual */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 984 1140" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Top Cartoon Banner */}
          <rect
            x={14}
            y={20}
            width={956}
            height={360}
            rx={22}
            fill={isOverride ? '#171A21' : '#FBF9F5'}
            stroke={accent}
            strokeWidth={3.5}
          />
          <SvgBiText lang={lang} x={492} y={76} textAnchor="middle" fill={accent} fontSize={36} fontWeight={800}>
            {isOverride
              ? lang === 'ar' ? 'قاعدة تجاوز السلامة تقفل فئة A!' : 'SAFETY OVERRIDE LOCKS TIER A!'
              : lang === 'ar' ? 'هل صمام الأمان فئة C؟' : 'IS A PSV REALLY TIER C?'}
          </SvgBiText>

          <CartoonCharacter
            x={230}
            y={292}
            scale={1.36}
            role="pm"
            mood={isOverride ? 'happy' : 'worried'}
            facing="right"
            holding="clipboard"
          />
          <CartoonCharacter
            x={754}
            y={292}
            scale={1.36}
            role="sponsor"
            mood={isOverride ? 'worried' : 'angry'}
            facing="left"
            holding={isOverride ? 'none' : 'megaphone'}
            bob={!isOverride ? Math.sin(frame * 0.45) * 3 : 0}
          />
          <CartoonSpeechBubble
            x={692}
            y={144}
            w={310}
            text={
              isOverride
                ? lang === 'ar' ? 'الأرواح ليست متوسطاً!' : 'Lives != average!'
                : lang === 'ar' ? '1 × 5 = 5 ← فئة C!' : '1 × 5 = 5 → Tier C!'
            }
            color="#BE123C"
            bg="#FFF1F2"
          />

          {/* Horizontal Gas Vessel V-101 + PSV-101 */}
          <g transform="translate(112, 430)">
            <ellipse cx={380} cy={80} rx={130 + pulse * 24} ry={78 + pulse * 16} fill={isOverride ? 'rgba(239,68,68,0.22)' : 'rgba(20,130,219,0.12)'} />
            <rect x={162} y={292} width={44} height={82} rx={4} fill="#475569" stroke="#0F172A" strokeWidth={3} />
            <rect x={554} y={292} width={44} height={82} rx={4} fill="#475569" stroke="#0F172A" strokeWidth={3} />
            <rect x={80} y={142} width={600} height={164} rx={82} fill="#334155" stroke="#0F172A" strokeWidth={4} />
            <rect x={168} y={184} width={424} height={80} rx={12} fill="#0F172A" stroke="#64748B" strokeWidth={3} />
            <rect x={176} y={192} width={408} height={64} rx={10} fill="#DC2626" />
            <text x={380} y={236} textAnchor="middle" fill="#FFFFFF" fontSize={32} fontWeight={800} fontFamily={IBM_MONO}>
              V-101 GAS • EHS 5/5
            </text>
            {/* PSV body */}
            <rect x={346} y={88} width={68} height={58} fill="#64748B" stroke="#0F172A" strokeWidth={3} />
            <rect x={332} y={40} width={96} height={54} rx={8} fill="#DC2626" stroke="#0F172A" strokeWidth={3.5} />
            <text x={306} y={76} textAnchor="end" fill={isOverride ? '#F8FAFC' : '#0F172A'} fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
              PSV-101
            </text>
          </g>

          {/* Bottom Score Comparison Card */}
          <g transform="translate(18, 848)">
            <rect x={0} y={0} width={458} height={240} rx={18} fill="#1E293B" stroke="#64748B" strokeWidth={3} />
            <SvgBiText lang={lang} x={229} y={56} textAnchor="middle" fill="#94A3B8" fontSize={26} fontWeight={800}>
              {lang === 'ar' ? 'الضرب الأعمى (فخ!)' : 'BLIND MATH (TRAP!)'}
            </SvgBiText>
            <text x={229} y={136} textAnchor="middle" fill="#FCA5A5" fontSize={54} fontWeight={800} fontFamily={IBM_MONO}>
              1 × 5 = 5
            </text>
            <text x={229} y={202} textAnchor="middle" fill="#CBD5E1" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
              TIER C  ✕
            </text>

            <rect x={490} y={0} width={458} height={240} rx={18} fill={isOverride ? '#7F1D1D' : '#1E293B'} stroke={isOverride ? '#EF4444' : '#334155'} strokeWidth={isOverride ? 4 : 2.5} />
            <SvgBiText lang={lang} x={719} y={56} textAnchor="middle" fill="#FECACA" fontSize={26} fontWeight={800}>
              {lang === 'ar' ? 'تجاوز السلامة EHS=5' : 'EHS = 5 OVERRIDE'}
            </SvgBiText>
            <text x={719} y={142} textAnchor="middle" fill="#FFFFFF" fontSize={62} fontWeight={800} fontFamily={IBM_MONO}>
              TIER A
            </text>
            <SvgBiText lang={lang} x={719} y={202} textAnchor="middle" fill="#34D399" fontSize={28} fontWeight={800}>
              {lang === 'ar' ? 'تلقائياً فوراً' : 'AUTO LOCKED'}
            </SvgBiText>
          </g>

          {isOverride && (
            <StampSlam
              x={492}
              y={830}
              width={420}
              rotate={-4}
              text={lang === 'ar' ? 'فئة A غير قابلة للتفاوض!' : 'NON-NEGOTIABLE TIER A!'}
              color="#EF4444"
              bg="rgba(15,23,42,0.96)"
              fontSize={28}
              fontFamily={IBM_ARABIC}
              progress={stampP}
              rtl={lang === 'ar'}
            />
          )}
        </svg>
      </div>

      {/* Synchronized Caption Pill (Mobile Safe Zone) */}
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
