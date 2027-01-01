import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

const CARS_PER_LANE_HR = 1200;

export const Ch01HookHighwayBridge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cartoonBeat = resolveBeat(subBeats, 'cartoonHook', durationInFrames, 0.04);
  const bridgeBeat = resolveBeat(subBeats, 'bridgePinch', durationInFrames, 0.28);
  const widenBeat = resolveBeat(subBeats, 'widenTrap', durationInFrames, 0.5);
  const tocBeat = resolveBeat(subBeats, 'tocFlip', durationInFrames, 0.72);
  const mythBeat = resolveBeat(subBeats, 'mythStamp', durationInFrames, 0.87);

  const cartoonP = beatSpring(frame, cartoonBeat, fps);
  const widenP = beatProgress(frame, widenBeat, 40);
  const tocP = beatSpring(frame, tocBeat, fps);
  const mythP = beatSpring(frame, mythBeat, fps, { damping: 14, stiffness: 190, mass: 0.8 });

  const highwayLanes = widenP > 0.5 ? 8 : 6;
  const bridgeLanes = 1;
  const highwayCap = highwayLanes * CARS_PER_LANE_HR;
  const effectiveFlow = bridgeLanes * CARS_PER_LANE_HR;
  const jamRate = highwayCap - effectiveFlow;

  const hCenterY = 470;
  const laneStep = 34;
  const hHeight = highwayLanes * laneStep;
  const hTop = hCenterY - hHeight / 2;
  const bHeight = bridgeLanes * laneStep + 14;
  const bTop = hCenterY - bHeight / 2;

  const trafficScroll = (frame * 2.8) % 120;
  const bridgeScroll = (frame * 1.35) % 140;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch01Title}
      figureCode="FIG 3.1.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="SMRP PILLAR 2 • GOLDRATT 1984"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1, x: 0, y: 0 },
          { frame: bridgeBeat, scale: 1.02, x: 0, y: -6 },
          { frame: widenBeat, scale: 1.04, x: 18, y: -12 },
          { frame: tocBeat, scale: 1, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <defs>
              <linearGradient id="c31Asphalt" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="50%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="c31Water" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0369A1" />
              </linearGradient>
              <linearGradient id="c31Deck" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>

            {/* Top Header Strip */}
            <text x={48} y={48} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              {widenP > 0.5 ? 'STRESS TEST: 6 LANES → 8 LANES' : 'EVERYDAY ANALOGY // THEORY OF CONSTRAINTS'}
            </text>
            <SvgBiText lang={lang} x={1752} y={54} textAnchor="end" fill={EDITORIAL.ink} fontSize={33} fontWeight={800}>
              {widenP > 0.5
                ? lang === 'ar' ? 'هل توسيع الطريق السريع زاد عدد السيارات العابرة؟' : 'Did Widening the Highway Move More Cars?'
                : lang === 'ar' ? 'طريق سريع من 6 حارات ينتهي بكوبري حارة واحدة' : 'A 6-Lane Highway Funneling Into a 1-Lane Bridge'}
            </SvgBiText>
            <line x1={48} y1={76} x2={1752} y2={76} stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Opening Cartoon Story Band */}
            <g opacity={cartoonP} transform={`translate(0, ${interpolate(cartoonP, [0, 1], [16, 0])})`}>
              <rect x={48} y={96} width={1704} height={154} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />
              <CartoonCharacter
                x={200}
                y={182}
                scale={0.96}
                role="pm"
                mood={frame >= tocBeat ? 'happy' : 'focused'}
                facing="right"
                holding="clipboard"
              />
              <CartoonSpeechBubble
                x={415}
                y={142}
                w={390}
                text={
                  frame >= widenBeat
                    ? lang === 'ar' ? 'الطابور تضاعف والعبور ثابت 1,200!' : 'Bigger queue, still 1,200/hr!'
                    : lang === 'ar' ? 'السقف الحقيقي هو الكوبري الضيق!' : 'The bridge sets the ceiling!'
                }
                color="#0F766E"
                bg="#ECFDF5"
              />

              <CartoonCharacter
                x={1600}
                y={182}
                scale={0.96}
                role="sponsor"
                mood={frame >= widenBeat ? 'worried' : 'angry'}
                facing="left"
                holding={frame >= tocBeat ? 'none' : 'megaphone'}
                bob={frame < tocBeat ? Math.sin(frame * 0.35) * 2 : 0}
              />
              <CartoonSpeechBubble
                x={1360}
                y={142}
                w={420}
                text={
                  frame >= tocBeat
                    ? lang === 'ar' ? 'فهمت! نوسّع القيد نفسه أولاً!' : 'Got it! Fix the constraint first!'
                    : lang === 'ar' ? 'وسّعوا الطريق السريع لـ 8 حارات!' : 'Widen the highway to 8 lanes!'
                }
                color="#BE123C"
                bg="#FFF1F2"
              />

              {/* Central Concept Badge */}
              <rect x={716} y={120} width={368} height={106} rx={14} fill="#0F172A" stroke={frame >= tocBeat ? '#10B981' : '#F59E0B'} strokeWidth={2.5} />
              <text x={900} y={156} textAnchor="middle" fill="#94A3B8" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                GOLDRATT • THE GOAL (1984)
              </text>
              <text x={900} y={198} textAnchor="middle" fill={frame >= tocBeat ? '#34D399' : '#FBBF24'} fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                {frame >= tocBeat ? 'T = min(R1, R2, …, Rn)' : '6 LANES → 1 LANE'}
              </text>
            </g>

            {/* Main Interactive Highway-to-Bridge Stage */}
            <g>
              <rect x={48} y={272} width={1704} height={416} rx={18} fill="#F7F5F0" stroke={EDITORIAL.rule} strokeWidth={2} />

              {/* River channel */}
              <rect x={980} y={292} width={390} height={376} rx={12} fill="url(#c31Water)" opacity={0.28} />
              <SvgBiText lang={lang} x={1175} y={326} textAnchor="middle" fill="#0369A1" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'مجرى النهر' : 'RIVER CHANNEL'}
              </SvgBiText>

              {/* Approach Highway Funnel */}
              <polygon
                points={`84,${hTop} 730,${hTop} 980,${bTop} 980,${bTop + bHeight} 730,${hTop + hHeight} 84,${hTop + hHeight}`}
                fill="url(#c31Asphalt)"
                stroke="#0F172A"
                strokeWidth={3}
              />

              {/* Exit road after bridge */}
              <polygon
                points={`1370,${bTop} 1716,${bTop - 44} 1716,${bTop + bHeight + 44} 1370,${bTop + bHeight}`}
                fill="url(#c31Asphalt)"
                stroke="#0F172A"
                strokeWidth={3}
              />

              {/* Lane markings */}
              {Array.from({ length: highwayLanes - 1 }).map((_, idx) => {
                const ly = hTop + (idx + 1) * laneStep;
                return (
                  <line
                    key={idx}
                    x1={104}
                    y1={ly}
                    x2={722}
                    y2={ly}
                    stroke="#E2E8F0"
                    strokeOpacity={0.45}
                    strokeWidth={1.8}
                    strokeDasharray="18 14"
                  />
                );
              })}

              {/* Moving incoming cars */}
              {Array.from({ length: highwayLanes }).map((_, laneIdx) => {
                const cy = hTop + laneIdx * laneStep + 10;
                const x1 = 110 + ((trafficScroll + laneIdx * 54) % 440);
                const x2 = 570 + ((laneIdx % 3) * 52);
                const x3 = 735 + ((laneIdx % 2) * 44);
                return (
                  <g key={laneIdx}>
                    <rect x={x1} y={cy} width={44} height={15} rx={4} fill="#38BDF8" stroke="#0F172A" strokeWidth={1.2} />
                    <rect x={x2} y={cy} width={42} height={15} rx={4} fill="#F43F5E" stroke="#0F172A" strokeWidth={1.2} />
                    {frame >= bridgeBeat && (
                      <rect x={x3} y={cy + (hCenterY - cy) * 0.25} width={40} height={15} rx={4} fill="#E11D48" stroke="#0F172A" strokeWidth={1.2} />
                    )}
                  </g>
                );
              })}

              {/* Narrow Bridge Deck */}
              <rect x={980} y={bTop - 10} width={390} height={bHeight + 20} rx={6} fill="url(#c31Deck)" stroke="#0F172A" strokeWidth={3.5} />
              <rect x={980} y={bTop} width={390} height={bHeight} fill="url(#c31Asphalt)" />
              <line x1={990} y1={hCenterY} x2={1360} y2={hCenterY} stroke="#FDE68A" strokeWidth={2} strokeDasharray="18 14" />

              {/* Single-file cars on bridge */}
              {[0, 1, 2].map((i) => {
                const cx = 1005 + ((bridgeScroll + i * 126) % 330);
                return (
                  <rect
                    key={i}
                    x={cx}
                    y={hCenterY - 8}
                    width={46}
                    height={16}
                    rx={4}
                    fill="#FBBF24"
                    stroke="#0F172A"
                    strokeWidth={1.5}
                  />
                );
              })}

              {/* Sparse exit cars */}
              <rect x={1440 + (bridgeScroll * 0.9)} y={hCenterY - 8} width={46} height={16} rx={4} fill="#34D399" stroke="#0F172A" strokeWidth={1.4} />

              {/* Top Callout Badges */}
              <rect x={120} y={292} width={312} height={42} rx={8} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
              <SvgBiText lang={lang} x={276} y={321} textAnchor="middle" fill="#0C4A6E" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? `الطريق السريع: ${highwayLanes} حارات` : `Highway: ${highwayLanes} Lanes`}
              </SvgBiText>

              <rect x={718} y={Math.max(292, hTop - 52)} width={246} height={40} rx={8} fill="#FFE4E6" stroke="#BE123C" strokeWidth={2} />
              <SvgBiText lang={lang} x={841} y={Math.max(319, hTop - 25)} textAnchor="middle" fill="#9F1239" fontSize={20} fontWeight={800}>
                {lang === 'ar' ? 'منطقة الاختناق والزحام' : 'Queue / Jam Zone'}
              </SvgBiText>

              <rect x={1000} y={626} width={350} height={44} rx={8} fill="#FEF3C7" stroke="#B45309" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1175} y={656} textAnchor="middle" fill="#78350F" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? 'الكوبري: حارة واحدة (القيد)' : 'Bridge: 1 Lane (Constraint)'}
              </SvgBiText>

              <SvgBiText lang={lang} x={1560} y={654} textAnchor="middle" fill="#334155" fontSize={20} fontWeight={700}>
                {lang === 'ar' ? 'مخرج واسع شبه فارغ' : 'Wide Empty Exit'}
              </SvgBiText>

              {/* Myth StampSlam */}
              <StampSlam
                x={510}
                y={604}
                width={420}
                rotate={-5}
                text={lang === 'ar' ? 'خرافة: إشغال 100% = أرباح قصوى' : 'MYTH: 100% UTIL = MAX PROFIT'}
                color="#BE123C"
                bg="rgba(255,241,242,0.96)"
                fontSize={22}
                fontFamily={IBM_ARABIC}
                progress={mythP}
                rtl={lang === 'ar'}
              />
            </g>

            {/* Bottom Live Telemetry Cards */}
            <g transform="translate(48, 712)">
              {/* Card 1: Highway Cap */}
              <rect x={0} y={0} width={544} height={142} rx={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={516} y={40} textAnchor="end" fill="#94A3B8" fontSize={19} fontWeight={700}>
                {lang === 'ar' ? 'طاقة وصول الطريق السريع (غير خانق)' : 'Highway Arrival Capacity'}
              </SvgBiText>
              <text x={28} y={102} fill="#38BDF8" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
                {highwayCap.toLocaleString('en-US')}
              </text>
              <text x={516} y={100} textAnchor="end" fill="#CBD5E1" fontSize={20} fontWeight={700} fontFamily={IBM_MONO}>
                veh / hr ({highwayLanes} × 1,200)
              </text>

              {/* Card 2: Effective Throughput */}
              <rect x={580} y={0} width={544} height={142} rx={14} fill="#0F172A" stroke="#F59E0B" strokeWidth={3} />
              <SvgBiText lang={lang} x={1096} y={40} textAnchor="end" fill="#FDE68A" fontSize={19} fontWeight={700}>
                {lang === 'ar' ? 'معدل العبور الفعلي (سقف الكوبري)' : 'Actual System Throughput'}
              </SvgBiText>
              <text x={608} y={102} fill="#FBBF24" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
                {effectiveFlow.toLocaleString('en-US')}
              </text>
              <text x={1096} y={100} textAnchor="end" fill="#FEF3C7" fontSize={20} fontWeight={700} fontFamily={IBM_MONO}>
                veh / hr (LOCKED)
              </text>

              {/* Card 3: Queue Growth (WIP) */}
              <rect x={1160} y={0} width={544} height={142} rx={14} fill="#0F172A" stroke="#F43F5E" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1676} y={40} textAnchor="end" fill="#FECDD3" fontSize={19} fontWeight={700}>
                {lang === 'ar' ? 'تكدّس الطابور كل ساعة (WIP)' : 'Queue Growth / Hr (WIP)'}
              </SvgBiText>
              <text x={1188} y={102} fill="#FB7185" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
                {`+${jamRate.toLocaleString('en-US')}`}
              </text>
              <text x={1676} y={100} textAnchor="end" fill="#FFE4E6" fontSize={20} fontWeight={700} fontFamily={IBM_MONO}>
                veh / hr
              </text>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
