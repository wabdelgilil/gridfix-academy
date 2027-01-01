import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch02BottlingConveyor: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const stationsBeat = resolveBeat(subBeats, 'fourStations', durationInFrames, 0.08);
  const avgBeat = resolveBeat(subBeats, 'avgTrap', durationInFrames, 0.28);
  const upgradeBeat = resolveBeat(subBeats, 'upgradeWash', durationInFrames, 0.48);
  const wipBeat = resolveBeat(subBeats, 'wipPileup', durationInFrames, 0.68);
  const signsBeat = resolveBeat(subBeats, 'fieldSigns', durationInFrames, 0.84);

  const avgP = beatSpring(frame, avgBeat, fps);
  const upgradeP = beatProgress(frame, upgradeBeat, 30);
  const wipP = beatSpring(frame, wipBeat, fps);
  const signsP = beatSpring(frame, signsBeat, fps);
  const stampP = beatSpring(frame, wipBeat + 60, fps, { damping: 14, stiffness: 185, mass: 0.8 });

  const washRate = upgradeP > 0.5 ? 160 : 120;
  const wipDelta = washRate - 80;
  const beltDash = -(frame * 3.2);
  const rollerAngle = frame * 4.5;

  const rollerXs = [110, 410, 720, 1030, 1340, 1650];
  const bottleCount = upgradeP > 0.5 ? 16 : 8;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch02Title}
      figureCode="FIG 3.1.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="JUICE BOTTLING LINE • CM = $5 / BOTTLE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1, x: 0, y: 0 },
          { frame: upgradeBeat, scale: 1.03, x: 12, y: -8 },
          { frame: wipBeat, scale: 1.04, x: 18, y: -10 },
          { frame: signsBeat, scale: 1, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <defs>
              <linearGradient id="c31Steel" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F1F5F9" />
                <stop offset="45%" stopColor="#94A3B8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
              <linearGradient id="c31Belt" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="c31Blue" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="35%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="#0C4A6E" />
              </linearGradient>
              <linearGradient id="c31Amber" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="35%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>
            </defs>

            {/* Header */}
            <text x={48} y={48} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              {upgradeP > 0.5 ? 'AFTER $200,000 WASHER UPGRADE (120 → 160 BPM)' : 'BASELINE LINE PROFILE // 4 SERIAL STATIONS'}
            </text>
            <SvgBiText lang={lang} x={1752} y={54} textAnchor="end" fill={EDITORIAL.ink} fontSize={33} fontWeight={800}>
              {upgradeP > 0.5
                ? lang === 'ar' ? 'كارثة تسريع غير الخانقة: تكدّس +80 زجاجة/دقيقة!' : 'Upgrading a Non-Constraint: +80 bpm WIP Flood!'
                : lang === 'ar' ? 'تشريح خط تعبئة العصائر: أين سقف الإنتاج الحقيقي؟' : 'Juice Bottling Line: Where Is the Real Ceiling?'}
            </SvgBiText>
            <line x1={48} y1={76} x2={1752} y2={76} stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Main Conveyor Stage */}
            <rect x={48} y={96} width={1704} height={456} rx={18} fill="#F7F5F0" stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Floor baseline */}
            <rect x={76} y={488} width={1648} height={14} rx={3} fill="#CBD5E1" />
            <line x1={76} y1={488} x2={1724} y2={488} stroke="#475569" strokeWidth={2.5} />

            {/* Support Legs */}
            {[160, 520, 960, 1380, 1620].map((lx) => (
              <rect key={lx} x={lx - 10} y={404} width={20} height={84} fill="url(#c31Steel)" stroke="#1E293B" strokeWidth={2} />
            ))}

            {/* Conveyor Track */}
            <rect x={80} y={376} width={1640} height={36} rx={16} fill="url(#c31Belt)" stroke="#0F172A" strokeWidth={3} />
            <line
              x1={104}
              y1={384}
              x2={1696}
              y2={384}
              stroke="#94A3B8"
              strokeWidth={3}
              strokeDasharray="18 14"
              strokeDashoffset={beltDash}
            />

            {/* Spinning Drive Rollers */}
            {rollerXs.map((rx) => (
              <g key={rx} transform={`translate(${rx}, 394) rotate(${rollerAngle})`}>
                <circle cx={0} cy={0} r={12} fill="url(#c31Steel)" stroke="#0F172A" strokeWidth={2} />
                <line x1={-8} y1={0} x2={8} y2={0} stroke="#0F172A" strokeWidth={2} />
                <line x1={0} y1={-8} x2={0} y2={8} stroke="#0F172A" strokeWidth={2} />
              </g>
            ))}

            {/* Station 1: Washer */}
            <g opacity={beatSpring(frame, stationsBeat, fps)}>
              <rect x={120} y={194} width={250} height={182} rx={12} fill="url(#c31Blue)" stroke="#0F172A" strokeWidth={3} />
              <rect x={144} y={220} width={202} height={96} rx={8} fill="#0C4A6E" stroke="#7DD3FC" strokeWidth={2} />
              {[184, 245, 306].map((jx) => (
                <line key={jx} x1={jx} y1={226} x2={jx} y2={310} stroke="#38BDF8" strokeWidth={4} strokeDasharray="8 6" strokeDashoffset={beltDash} />
              ))}
              <rect x={120} y={142} width={250} height={48} rx={8} fill={upgradeP > 0.5 ? '#BE123C' : '#E2E8F0'} stroke="#0F172A" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={245} y={174} textAnchor="middle" fill={upgradeP > 0.5 ? '#FFFFFF' : '#0F172A'} fontSize={23} fontWeight={800}>
                {lang === 'ar' ? '1. الغسيل والتعقيم' : '1. Washing'}
              </SvgBiText>
              <text x={245} y={356} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                {`${washRate} bpm`}
              </text>
              {upgradeP > 0.5 && (
                <rect x={152} y={104} width={186} height={30} rx={6} fill="#FEF2F2" stroke="#BE123C" strokeWidth={2} />
              )}
              {upgradeP > 0.5 && (
                <text x={245} y={125} textAnchor="middle" fill="#9F1239" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  +$200,000 UPGRADE
                </text>
              )}
            </g>

            {/* WIP Accumulation Zone before Filler */}
            <g>
              <rect
                x={392}
                y={upgradeP > 0.5 ? 216 : 292}
                width={176}
                height={upgradeP > 0.5 ? 160 : 84}
                rx={10}
                fill="#E11D48"
                fillOpacity={upgradeP > 0.5 ? 0.18 : 0.11}
                stroke="#BE123C"
                strokeWidth={2.5}
                strokeDasharray="8 6"
              />
              <SvgBiText lang={lang} x={480} y={upgradeP > 0.5 ? 202 : 278} textAnchor="middle" fill="#9F1239" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? `تكدّس +${wipDelta}/دقيقة` : `WIP +${wipDelta}/min`}
              </SvgBiText>
              {Array.from({ length: bottleCount }).map((_, i) => {
                const col = i % 6;
                const row = Math.floor(i / 6);
                const bx = 408 + col * 24;
                const by = 338 - row * 40;
                return (
                  <g key={i}>
                    <rect x={bx} y={by} width={16} height={34} rx={3} fill="#BAE6FD" stroke="#0369A1" strokeWidth={1.5} />
                    <rect x={bx + 4} y={by - 7} width={8} height={7} rx={1.5} fill="#0284C7" />
                  </g>
                );
              })}
            </g>

            {/* Station 2: Bottleneck Filler */}
            <g opacity={beatSpring(frame, stationsBeat + 18, fps)}>
              <rect x={590} y={176} width={270} height={200} rx={12} fill="url(#c31Amber)" stroke="#0F172A" strokeWidth={3.5} />
              <polygon points="654,132 796,132 770,176 680,176" fill="url(#c31Steel)" stroke="#0F172A" strokeWidth={2.5} />
              <rect x={622} y={214} width={206} height={104} rx={8} fill="#451A03" stroke="#FDE68A" strokeWidth={2} />
              {[668, 725, 782].map((nx) => (
                <g key={nx}>
                  <rect x={nx - 5} y={222} width={10} height={28} fill="#CBD5E1" />
                  <line x1={nx} y1={250} x2={nx} y2={284} stroke="#FBBF24" strokeWidth={4} />
                  <rect x={nx - 10} y={276} width={20} height={36} rx={3} fill="#F59E0B" stroke="#FEF3C7" strokeWidth={1.2} />
                </g>
              ))}
              <rect x={590} y={96} width={270} height={34} rx={8} fill="#92400E" stroke="#0F172A" strokeWidth={2} />
              <SvgBiText lang={lang} x={725} y={120} textAnchor="middle" fill="#FEF3C7" fontSize={20} fontWeight={800}>
                {lang === 'ar' ? '2. التعبئة — نقطة الاختناق' : '2. Filling — BOTTLENECK'}
              </SvgBiText>
              <text x={725} y={356} textAnchor="middle" fill="#FEF3C7" fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
                80 bpm (MAX)
              </text>
            </g>

            {/* Station 3: Capper */}
            <g opacity={beatSpring(frame, stationsBeat + 36, fps)}>
              <rect x={988} y={194} width={250} height={182} rx={12} fill="url(#c31Blue)" stroke="#0F172A" strokeWidth={3} />
              <rect x={1016} y={222} width={194} height={94} rx={8} fill="#0C4A6E" stroke="#7DD3FC" strokeWidth={2} />
              <rect x={1094} y={232} width={38} height={44} rx={4} fill="#E2E8F0" />
              <rect x={1105} y={276} width={16} height={32} fill="#F59E0B" />
              <rect x={988} y={142} width={250} height={48} rx={8} fill="#E2E8F0" stroke="#0F172A" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1113} y={174} textAnchor="middle" fill="#0F172A" fontSize={23} fontWeight={800}>
                {lang === 'ar' ? '3. كبس الأغطية' : '3. Capping'}
              </SvgBiText>
              <text x={1113} y={356} textAnchor="middle" fill="#E0F2FE" fontSize={23} fontWeight={800} fontFamily={IBM_MONO}>
                110 cap (80 act)
              </text>
            </g>

            {/* Starvation Gap */}
            <line x1={1256} y1={314} x2={1398} y2={314} stroke="#64748B" strokeWidth={2.5} strokeDasharray="8 6" />
            <SvgBiText lang={lang} x={1327} y={300} textAnchor="middle" fill="#475569" fontSize={20} fontWeight={800}>
              {lang === 'ar' ? 'فراغ / جوع' : 'Starved'}
            </SvgBiText>

            {/* Station 4: Packer */}
            <g opacity={beatSpring(frame, stationsBeat + 54, fps)}>
              <rect x={1418} y={194} width={250} height={182} rx={12} fill="url(#c31Blue)" stroke="#0F172A" strokeWidth={3} />
              <rect x={1446} y={222} width={194} height={94} rx={8} fill="#0C4A6E" stroke="#7DD3FC" strokeWidth={2} />
              <rect x={1470} y={252} width={60} height={54} rx={4} fill="#D6B48A" stroke="#78350F" strokeWidth={2} />
              <rect x={1554} y={252} width={60} height={54} rx={4} fill="#D6B48A" stroke="#78350F" strokeWidth={2} />
              <rect x={1418} y={142} width={250} height={48} rx={8} fill="#E2E8F0" stroke="#0F172A" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1543} y={174} textAnchor="middle" fill="#0F172A" fontSize={23} fontWeight={800}>
                {lang === 'ar' ? '4. التغليف الكرتوني' : '4. Packing'}
              </SvgBiText>
              <text x={1543} y={356} textAnchor="middle" fill="#E0F2FE" fontSize={23} fontWeight={800} fontFamily={IBM_MONO}>
                130 cap (80 act)
              </text>
              <rect x={1450} y={104} width={186} height={30} rx={6} fill="#FFFBEB" stroke="#D97706" strokeWidth={2} />
              <text x={1543} y={125} textAnchor="middle" fill="#92400E" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                38.5% IDLE CAPACITY
              </text>
            </g>

            {/* StampSlam for $0 ROI */}
            <StampSlam
              x={900}
              y={506}
              width={450}
              rotate={-4}
              text={lang === 'ar' ? 'عائد الـ 200,000 دولار = صفر!' : '$200,000 UPGRADE ROI = $0!'}
              color="#BE123C"
              bg="rgba(255,241,242,0.97)"
              fontSize={24}
              fontFamily={IBM_ARABIC}
              progress={stampP}
              rtl={lang === 'ar'}
            />

            {/* Bottom Two Panels: Average Trap + 3 Field Signs */}
            <g opacity={avgP} transform={`translate(48, ${576 + interpolate(avgP, [0, 1], [16, 0])})`}>
              <rect x={0} y={0} width={832} height={276} rx={16} fill="#0F172A" stroke="#F59E0B" strokeWidth={2.5} />
              <text x={32} y={40} fill="#FBBF24" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                ARITHMETIC MEAN TRAP vs. MINIMUM RULE
              </text>
              <text x={32} y={98} fill="#94A3B8" fontSize={23} fontWeight={700} fontFamily={IBM_MONO}>
                (120 + 80 + 110 + 130) ÷ 4 =
              </text>
              <text x={454} y={98} fill="#F87171" fontSize={29} fontWeight={800} fontFamily={IBM_MONO}>
                110 bpm (FALSE)
              </text>
              <line x1={32} y1={128} x2={800} y2={128} stroke="#334155" strokeWidth={2} />
              <text x={32} y={182} fill="#E2E8F0" fontSize={23} fontWeight={700} fontFamily={IBM_MONO}>
                min(120, 80, 110, 130) =
              </text>
              <text x={454} y={182} fill="#34D399" fontSize={31} fontWeight={800} fontFamily={IBM_MONO}>
                80 bpm (REAL)
              </text>
              <SvgBiText lang={lang} x={800} y={242} textAnchor="end" fill="#FDE68A" fontSize={21} fontWeight={700}>
                {lang === 'ar'
                  ? 'قيمة ساعة التوقف عند التعبئة = 80 × 60 × 5$ = 24,000 دولار/ساعة'
                  : '1 Lost Hour at Filler = 80 × 60 × $5 = $24,000 / hr'}
              </SvgBiText>
            </g>

            <g opacity={signsP} transform={`translate(920, ${576 + interpolate(signsP, [0, 1], [16, 0])})`}>
              <rect x={0} y={0} width={832} height={276} rx={16} fill="#FFFFFF" stroke="#0F766E" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={800} y={46} textAnchor="end" fill="#0F766E" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? '3 علامات ميدانية لكشف نقطة الاختناق فوراً' : '3 Shop-Floor Signs of a Bottleneck'}
              </SvgBiText>
              {[
                {
                  num: '01',
                  ar: 'أكبر طابور تراكم ثابت (WIP) قبل محطة واحدة.',
                  en: 'Largest standing WIP queue before one station.',
                },
                {
                  num: '02',
                  ar: 'الماكينة تعمل بأقصى جهد دون فترات انتظار للخامات.',
                  en: 'Asset runs nonstop at max load without waiting.',
                },
                {
                  num: '03',
                  ar: 'المحطات التالية تعاني من الجوع والفراغ النسبي (Starvation).',
                  en: 'Downstream stations sit partially starved/idle.',
                },
              ].map((s, idx) => (
                <g key={s.num} opacity={wipP} transform={`translate(0, ${84 + idx * 60})`}>
                  <rect x={752} y={0} width={48} height={42} rx={8} fill="#0F766E" />
                  <text x={776} y={28} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                    {s.num}
                  </text>
                  <SvgBiText lang={lang} x={734} y={28} textAnchor="end" fill="#0F172A" fontSize={22} fontWeight={700}>
                    {lang === 'ar' ? s.ar : s.en}
                  </SvgBiText>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
