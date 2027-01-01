import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { type BetaMode, LESSON_COPY, TEN_PUMP_FAILURES } from './copy';

const MODE_META: Record<BetaMode, { labelAr: string; labelEn: string; betaLabel: string; color: string; bg: string; summaryAr: string; summaryEn: string }> = {
  infant: {
    labelAr: 'وفيات الرضع',
    labelEn: 'Infant Mortality',
    betaLabel: 'β = 0.6',
    color: '#D9480F',
    bg: '#FFF4ED',
    summaryAr: 'أغلب الطلمبات ضربت بدري في أول 1,500 ساعة بسبب أخطاء تركيب أو جودة!',
    summaryEn: 'Most pumps fail early within 1,500h due to assembly or quality defects!',
  },
  random: {
    labelAr: 'فشل عشوائي',
    labelEn: 'Random Failure',
    betaLabel: 'β = 1.0',
    color: '#D97706',
    bg: '#FFFBEB',
    summaryAr: 'الطلمبات بتقع على مسافات متفرقة — الجديدة زي القديمة تماماً!',
    summaryEn: 'Failures scatter evenly — a new pump fails as easily as an old one!',
  },
  wearout: {
    labelAr: 'تآكل مع العمر',
    labelEn: 'Wear-Out Zone',
    betaLabel: 'β = 3.5',
    color: '#0F766E',
    bg: '#ECFDF5',
    summaryAr: 'عاشت فوق 3,000 ساعة وفجأة انهارت ورا بعض زي أحجار الدومينو (4,000–4,900h)!',
    summaryEn: 'All survive past 3,000h — then collapse like dominoes (4,000–4,900h)!',
  },
};

export const Ch01HookTenPumps: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const cartoonBeat = resolveBeat(subBeats, 'cartoon', durationInFrames, 0.08);
  const questionBeat = resolveBeat(subBeats, 'question', durationInFrames, 0.24);
  const tenPumpsBeat = resolveBeat(subBeats, 'tenPumps', durationInFrames, 0.45);
  const beta06Beat = resolveBeat(subBeats, 'beta06', durationInFrames, 0.62);
  const beta35Beat = resolveBeat(subBeats, 'beta35', durationInFrames, 0.80);

  const stageP = beatSpring(frame, cartoonBeat, fps);
  const qP = beatSpring(frame, questionBeat, fps);
  const labP = beatSpring(frame, tenPumpsBeat, fps);
  const stampP = beatSpring(frame, beta35Beat + 45, fps, { damping: 14, stiffness: 180, mass: 0.8 });

  // Active mode transitions smoothly across narration beats
  const activeMode: BetaMode =
    frame < beta06Beat
      ? 'random'
      : frame < beta35Beat
        ? 'infant'
        : 'wearout';

  const meta = MODE_META[activeMode];

  // Operating hours sweep dynamically from 0 to 5,200h inside each mode
  const modeStart =
    activeMode === 'random' ? tenPumpsBeat : activeMode === 'infant' ? beta06Beat : beta35Beat;
  const sweepP = beatProgress(frame, modeStart, 180);
  const currentHours =
    frame < tenPumpsBeat
      ? 2400
      : Math.round(interpolate(sweepP, [0, 1], [600, activeMode === 'infant' ? 1800 : activeMode === 'random' ? 3500 : 4950]));

  const failureHours = TEN_PUMP_FAILURES[activeMode];
  const failedCount = failureHours.filter((h) => h <= currentHours).length;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch01Title}
      figureCode="FIG 2.4.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="ASME 1951 • WALODDI WEIBULL • 10-PUMP LAB"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: questionBeat, scale: 1.03, x: 0, y: -12 },
          { frame: tenPumpsBeat, scale: 1.0, x: 0, y: 0 },
          { frame: beta35Beat, scale: 1.02, x: 0, y: 10 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Cartoon Conflict Banner */}
            <g opacity={stageP} transform={`translate(36, 18)`}>
              <rect x={0} y={0} width={1728} height={310} rx={18} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2.5} />

              {/* Left subtle blueprint grid inside hook */}
              <text x={32} y={36} fill={EDITORIAL.brandBlue} fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                CMRP 2.4 // WALODDI WEIBULL (1951) — STATION 2 FINALE
              </text>
              <SvgBiText lang={lang} x={1696} y={40} textAnchor="end" fill={EDITORIAL.ink} fontSize={28} fontWeight={800}>
                {lang === 'ar'
                  ? 'بدل ما تخمّن المعدة بتعجز ولا عشوائية… سيب الأرقام تحكي الحقيقة!'
                  : 'Stop guessing wear-out vs. random — let failure data speak!'}
              </SvgBiText>
              <line x1={32} y1={58} x2={1696} y2={58} stroke={EDITORIAL.rule} strokeWidth={1.5} />

              {/* Reliability Engineer (Left) */}
              <CartoonCharacter
                x={270}
                y={235}
                scale={1.15}
                role="pm"
                mood={activeMode === 'wearout' ? 'happy' : 'focused'}
                facing="right"
                holding="clipboard"
              />
              <CartoonSpeechBubble
                x={472}
                y={128}
                w={386}
                text={
                  lang === 'ar'
                    ? 'نفس الـ 10 طلمبات… بيتا (β) بتكشف طبع العطل بالأرقام!'
                    : 'Same 10 pumps… Beta (β) proves the failure physics!'
                }
                color="#0F766E"
                bg="#ECFDF5"
              />

              {/* Center Question Pill */}
              <g opacity={qP} transform="translate(864, 178)">
                <rect x={-168} y={-54} width={336} height={108} rx={14} fill="#0F172A" stroke="#FBBF24" strokeWidth={2.5} />
                <text x={0} y={-14} textAnchor="middle" fill="#FBBF24" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  η ≈ 4,500 h • P-1 .. P-10
                </text>
                <SvgBiText lang={lang} x={0} y={24} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'تركيب أم صدفة أم تآكل؟' : 'Install, chance, or wear?'}
                </SvgBiText>
              </g>

              {/* Finance Director (Right) */}
              <CartoonCharacter
                x={1485}
                y={235}
                scale={1.15}
                role="sponsor"
                mood={activeMode === 'wearout' ? 'focused' : 'worried'}
                facing="left"
                holding="none"
              />
              <CartoonSpeechBubble
                x={1240}
                y={128}
                w={380}
                text={
                  lang === 'ar'
                    ? 'أقنعني بالدليل قبل ما تعتمد ميزانية العمرة!'
                    : 'Prove it with data before I sign the overhaul budget!'
                }
                color="#BE123C"
                bg="#FFF1F2"
              />
            </g>

            {/* Bottom Interactive 10-Pump Laboratory Stage */}
            <g opacity={Math.max(0.18, labP)} transform="translate(36, 354)">
              <rect x={0} y={0} width={1728} height={500} rx={18} fill="#FFFFFF" stroke={meta.color} strokeWidth={3} />

              {/* Lab Header Bar */}
              <rect x={0} y={0} width={1728} height={64} rx={16} fill="#F1EFEA" />
              <text x={32} y={40} fill="#0F172A" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                {`HOURS: ${currentHours.toLocaleString()} h / 6,000 h  •  ALIVE: ${10 - failedCount}/10  •  FAILED: ${failedCount}/10`}
              </text>

              {/* 3 Mode Indicator Tabs */}
              {(['infant', 'random', 'wearout'] as const).map((m, idx) => {
                const isActive = activeMode === m;
                const mm = MODE_META[m];
                const tx = 1040 + idx * 220;
                return (
                  <g key={m} transform={`translate(${tx}, 12)`}>
                    <rect
                      x={0}
                      y={0}
                      width={206}
                      height={40}
                      rx={8}
                      fill={isActive ? mm.color : '#FFFFFF'}
                      stroke={mm.color}
                      strokeWidth={2}
                    />
                    <text
                      x={103}
                      y={26}
                      textAnchor="middle"
                      fill={isActive ? '#FFFFFF' : mm.color}
                      fontSize={16}
                      fontWeight={800}
                      fontFamily={IBM_MONO}
                    >
                      {mm.betaLabel}
                    </text>
                  </g>
                );
              })}

              {/* 10 Pumps Row */}
              {failureHours.map((failH, idx) => {
                const dead = failH <= currentHours;
                const col = idx % 5;
                const row = Math.floor(idx / 5);
                const px = 36 + col * 334;
                const py = 86 + row * 144;
                const cardStroke = dead ? '#E11D48' : '#10B981';
                const cardFill = dead ? '#FFF1F2' : '#F0FDF4';

                return (
                  <g key={idx} transform={`translate(${px}, ${py})`}>
                    <rect x={0} y={0} width={314} height={124} rx={12} fill={cardFill} stroke={cardStroke} strokeWidth={2.5} />

                    {/* Clean Vector Ribbed Pump Icon */}
                    <g transform="translate(22, 26)">
                      <rect x={0} y={14} width={66} height={46} rx={6} fill={dead ? '#991B1B' : '#0F766E'} />
                      {[12, 24, 36, 48].map((rx) => (
                        <line key={rx} x1={rx} y1={14} x2={rx} y2={60} stroke="rgba(255,255,255,0.3)" strokeWidth={3} />
                      ))}
                      <rect x={66} y={30} width={16} height={14} fill="#64748B" />
                      <circle cx={96} cy={37} r={20} fill={dead ? '#7F1D1D' : '#1E293B'} stroke={cardStroke} strokeWidth={2.5} />
                      <circle cx={96} cy={37} r={7} fill={dead ? '#FCA5A5' : '#34D399'} />
                    </g>

                    {/* Pump Tag & Status */}
                    <text x={148} y={44} fill="#0F172A" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                      {`P-${idx + 1}`}
                    </text>
                    <circle cx={280} cy={36} r={9} fill={dead ? '#E11D48' : '#10B981'} />
                    <text
                      x={148}
                      y={78}
                      fill={dead ? '#BE123C' : '#047857'}
                      fontSize={19}
                      fontWeight={800}
                      fontFamily={IBM_MONO}
                    >
                      {dead ? `FAIL ${failH.toLocaleString()}h` : 'RUNNING OK'}
                    </text>
                    <rect x={148} y={92} width={144} height={10} rx={5} fill="#E2E8F0" />
                    <rect
                      x={148}
                      y={92}
                      width={Math.min(144, (Math.min(currentHours, failH) / 6000) * 144)}
                      height={10}
                      rx={5}
                      fill={cardStroke}
                    />
                  </g>
                );
              })}

              {/* Operating Hours Progress Bar */}
              <g transform="translate(36, 384)">
                <rect x={0} y={0} width={1656} height={18} rx={9} fill="#E2E8F0" />
                <rect
                  x={0}
                  y={0}
                  width={Math.max(18, (currentHours / 6000) * 1656)}
                  height={18}
                  rx={9}
                  fill={meta.color}
                />
                {/* Eta Marker at 4,500h */}
                <line x1={(4500 / 6000) * 1656} y1={-8} x2={(4500 / 6000) * 1656} y2={26} stroke="#BE123C" strokeWidth={3} />
                <text x={(4500 / 6000) * 1656} y={40} textAnchor="middle" fill="#BE123C" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  η = 4,500h
                </text>
              </g>

              {/* Dynamic Takeaway Strip */}
              <g transform="translate(36, 434)">
                <rect x={0} y={0} width={1656} height={50} rx={10} fill={meta.bg} stroke={meta.color} strokeWidth={2} />
                <SvgBiText lang={lang} x={1630} y={33} textAnchor="end" fill="#0F172A" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? meta.summaryAr : meta.summaryEn}
                </SvgBiText>
              </g>

              {/* Domino Wear-Out Stamp */}
              <StampSlam
                x={270}
                y={416}
                width={310}
                rotate={-5}
                text={lang === 'ar' ? 'نفس الطلمبات • بيتا تقلب القرار!' : 'BETA FLIPS THE STORY!'}
                color="#0F766E"
                bg="rgba(255,255,255,0.96)"
                fontSize={18}
                fontFamily={IBM_ARABIC}
                progress={stampP}
                rtl={lang === 'ar'}
              />
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
