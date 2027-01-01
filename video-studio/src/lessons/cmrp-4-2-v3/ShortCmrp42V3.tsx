import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { BRAND_COPY, SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, StampSlam } from '../../v3/MotionKit';
import type { VideoLang } from '../../v3/types';
import { QUEUE_TICKETS } from './copy';

const SHORT_CAPTIONS = [
  { start: 0, end: 240, ar: 'المدير يصرخ لإصلاح تكييف مكتبه… وطلمبة الغلاية تهتز!', en: 'Director shouts for office AC… while boiler pump shakes!' },
  { start: 240, end: 520, ar: 'في المصانع العشوائية: صاحب الصوت الأعلى يسرق الفنيين!', en: 'In chaotic plants: the loudest voice steals the crew!' },
  { start: 520, end: 840, ar: 'الحل الهندسي المعتمد في CMRP: مؤشر RIME = حرجية × فئة عمل', en: 'CMRP objective solution: RIME = Criticality × Work Class' },
  { start: 840, end: 1120, ar: 'طلمبة الغلاية (9×9 = 81) تتصدر… والمكتب (2×3 = 6) مؤجل بلا جدال!', en: 'Boiler Pump (81) leads… Office AC (6) deferred without argument!' },
  { start: 1120, end: 1350, ar: 'جرّب حاسبة RIME والكويز مجاناً على academy.gridfix.net', en: 'Try the free RIME Calculator at academy.gridfix.net' },
];

const FLIP_FRAME = 540;
const SLOT_Y = [460, 620, 780, 940];

export const ShortCmrp42V3: React.FC<{ lang?: VideoLang }> = ({ lang = 'ar' }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const isRime = frame >= FLIP_FRAME;
  const flipP = beatProgress(frame, FLIP_FRAME, 34);
  const stampP = beatSpring(frame, FLIP_FRAME + 36, fps, { damping: 14, stiffness: 180, mass: 0.8 });

  const activeCaption =
    SHORT_CAPTIONS.find((c) => frame >= c.start && frame < c.end) ??
    SHORT_CAPTIONS[SHORT_CAPTIONS.length - 1];

  const bg = isRime ? SCADA.bg : EDITORIAL.paper;
  const ink = isRime ? SCADA.text : EDITORIAL.ink;
  const muted = isRime ? SCADA.muted : EDITORIAL.inkMuted;
  const grid = isRime ? SCADA.grid : EDITORIAL.grid;
  const accent = isRime ? SCADA.emerald : EDITORIAL.redline;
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
          borderBottom: `2px solid ${isRime ? SCADA.border : EDITORIAL.rule}`,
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
          CMRP 4.2 // RIME
        </span>
        <span style={{ fontFamily: IBM_MONO, fontSize: 21, fontWeight: 700, color: muted }}>
          {BRAND_COPY.platformUrl}
        </span>
      </div>

      {/* Center Animated Visual Story Stage */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 984 1140" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Top Cartoon Conflict Banner */}
          <rect
            x={14}
            y={20}
            width={956}
            height={380}
            rx={22}
            fill={isRime ? '#171A21' : '#FBF9F5'}
            stroke={accent}
            strokeWidth={3}
          />
          <SvgBiText
            lang={lang}
            x={492}
            y={76}
            textAnchor="middle"
            fill={accent}
            fontSize={34}
            fontWeight={800}
          >
            {isRime
              ? lang === 'ar' ? 'معادلة RIME تقلب الطابور فوراً!' : 'RIME FLIPS THE QUEUE INSTANTLY!'
              : lang === 'ar' ? 'مين يدخل الورشة الأول؟' : 'WHO ENTERS THE SHOP FIRST?'}
          </SvgBiText>

          {/* Left: Planner + Boiler Pump Score */}
          <CartoonCharacter
            x={210}
            y={305}
            scale={1.38}
            role="pm"
            mood={isRime ? 'happy' : 'worried'}
            facing="right"
            holding="clipboard"
          />
          <rect x={84} y={110} width={270} height={74} rx={12} fill="#0F172A" stroke="#10B981" strokeWidth={2.5} />
          <text x={219} y={142} textAnchor="middle" fill="#34D399" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
            BLR-P101: 9 × 9 = 81
          </text>
          <SvgBiText lang={lang} x={219} y={170} textAnchor="middle" fill="#F8FAFC" fontSize={18} fontWeight={700}>
            {lang === 'ar' ? 'طلمبة الغلاية (طوارئ P1)' : 'Boiler Pump (P1)'}
          </SvgBiText>

          {/* Right: Angry Executive with Megaphone */}
          <CartoonCharacter
            x={775}
            y={305}
            scale={1.38}
            role="sponsor"
            mood={isRime ? 'worried' : 'angry'}
            facing="left"
            holding={isRime ? 'none' : 'megaphone'}
            bob={!isRime ? Math.sin(frame * 0.5) * 3 : 0}
          />
          <CartoonSpeechBubble
            x={735}
            y={144}
            w={286}
            text={
              isRime
                ? lang === 'ar' ? 'الدرجة 6 بس!' : 'Score is only 6!'
                : lang === 'ar' ? 'مكتبي أولاً الآن!' : 'My office FIRST!'
            }
            color="#BE123C"
            bg="#FFF1F2"
          />

          {/* Live Gliding 4-Ticket Priority Queue */}
          {QUEUE_TICKETS.map((tk) => {
            const startY = SLOT_Y[tk.loudestRank - 1];
            const endY = SLOT_Y[tk.rimeRank - 1];
            const cy = startY + (endY - startY) * flipP;

            return (
              <g key={tk.id} transform={`translate(18, ${cy})`}>
                <rect
                  x={0}
                  y={0}
                  width={948}
                  height={132}
                  rx={16}
                  fill={isRime ? '#171A21' : tk.bgTint}
                  stroke={tk.accent}
                  strokeWidth={3.5}
                />
                <rect x={22} y={20} width={156} height={92} rx={12} fill="#0F172A" stroke={tk.accent} strokeWidth={2} />
                <text x={100} y={54} textAnchor="middle" fill="#94A3B8" fontSize={18} fontWeight={700} fontFamily={IBM_MONO}>
                  {`${tk.ecr} × ${tk.wcr}`}
                </text>
                <text x={100} y={96} textAnchor="middle" fill="#FFFFFF" fontSize={40} fontWeight={800} fontFamily={IBM_MONO}>
                  {tk.rime}
                </text>

                <SvgBiText lang={lang} x={918} y={48} textAnchor="end" fill={isRime ? '#F8FAFC' : '#0F172A'} fontSize={30} fontWeight={800}>
                  {t(lang, tk.title)}
                </SvgBiText>
                <text x={204} y={102} fill={tk.accent} fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  {`${tk.assetCode} • ${tk.tag}`}
                </text>

                {tk.blockedOnRime && isRime && (
                  <StampSlam
                    x={746}
                    y={96}
                    width={290}
                    rotate={-4}
                    text={lang === 'ar' ? 'مرفوض القفز • مؤجل' : 'JUMP BLOCKED • P4'}
                    color="#EF4444"
                    bg="rgba(15,23,42,0.95)"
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
