import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { FOCUSING_STEPS, LESSON_COPY } from './copy';

const STATION_LABELS_AR = ['الغسيل', 'التعبئة', 'التغطية', 'التغليف'];
const STATION_LABELS_EN = ['Washing', 'Filling', 'Capping', 'Packing'];

export const Ch03FiveFocusingSteps: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const b1 = resolveBeat(subBeats, 'stepIdentify', durationInFrames, 0.08);
  const b2 = resolveBeat(subBeats, 'stepExploit', durationInFrames, 0.25);
  const b3 = resolveBeat(subBeats, 'stepSubordinate', durationInFrames, 0.45);
  const b4 = resolveBeat(subBeats, 'stepElevate', durationInFrames, 0.63);
  const b5 = resolveBeat(subBeats, 'stepRepeat', durationInFrames, 0.81);

  const activeIdx = frame >= b5 ? 4 : frame >= b4 ? 3 : frame >= b3 ? 2 : frame >= b2 ? 1 : 0;
  const activeStep = FOCUSING_STEPS[activeIdx];
  const throughput = Math.min(...activeStep.rates);
  const inertiaStampP = beatSpring(frame, b5 + 45, fps, { damping: 14, stiffness: 185, mass: 0.8 });

  const chartBottom = 566;
  const pxPerBpm = 2.05;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch03Title}
      figureCode="FIG 3.1.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="GOLDRATT FIVE FOCUSING STEPS"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1, x: 0, y: 0 },
          { frame: b2, scale: 1.02, x: 0, y: -4 },
          { frame: b4, scale: 1.03, x: -10, y: -8 },
          { frame: b5, scale: 1, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Header */}
            <text x={48} y={48} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              {`STEP ${activeStep.id} / 5 • LINE OUTPUT: ${throughput} BPM`}
            </text>
            <SvgBiText lang={lang} x={1752} y={54} textAnchor="end" fill={EDITORIAL.ink} fontSize={33} fontWeight={800}>
              {t(lang, activeStep.title)}
            </SvgBiText>
            <line x1={48} y1={76} x2={1752} y2={76} stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* 5 Interactive Step Pills across top */}
            {FOCUSING_STEPS.map((st, idx) => {
              const px = 48 + idx * 344;
              const isActive = idx === activeIdx;
              const isDone = idx < activeIdx;
              const bg = isActive ? '#D97706' : isDone ? '#0F766E' : '#FFFFFF';
              const stroke = isActive ? '#92400E' : isDone ? '#065F46' : '#CBD5E1';
              const fg = isActive || isDone ? '#FFFFFF' : '#475569';
              return (
                <g key={st.id} transform={`translate(${px}, 96)`}>
                  <rect x={0} y={0} width={324} height={64} rx={12} fill={bg} stroke={stroke} strokeWidth={2.5} />
                  <SvgBiText lang={lang} x={162} y={41} textAnchor="middle" fill={fg} fontSize={23} fontWeight={800}>
                    {t(lang, st.badge)}
                  </SvgBiText>
                </g>
              );
            })}

            {/* Bar Chart Panel */}
            <rect x={48} y={182} width={1704} height={446} rx={18} fill="#F7F5F0" stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Gridlines + Y-axis */}
            <line x1={180} y1={220} x2={180} y2={chartBottom} stroke="#334155" strokeWidth={2.5} />
            <line x1={180} y1={chartBottom} x2={1660} y2={chartBottom} stroke="#334155" strokeWidth={2.5} />
            {[40, 80, 120, 160].map((tick) => {
              const ty = chartBottom - tick * pxPerBpm;
              return (
                <g key={tick}>
                  <line x1={180} y1={ty} x2={1660} y2={ty} stroke="#CBD5E1" strokeWidth={1.2} strokeDasharray="6 6" />
                  <text x={158} y={ty + 7} textAnchor="end" fill="#475569" fontSize={20} fontWeight={700} fontFamily={IBM_MONO}>
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Dynamic Ceiling Dashed Line */}
            <line
              x1={180}
              y1={chartBottom - throughput * pxPerBpm}
              x2={1720}
              y2={chartBottom - throughput * pxPerBpm}
              stroke="#B45309"
              strokeWidth={3.5}
              strokeDasharray="14 8"
            />

            {/* Four Station Capacity Bars */}
            {activeStep.rates.map((rate, idx) => {
              const barW = 216;
              const bx = 270 + idx * 336;
              const barH = rate * pxPerBpm;
              const by = chartBottom - barH;
              const isConstraint = idx === activeStep.constraintIdx;
              const prevStep = activeIdx > 0 ? FOCUSING_STEPS[activeIdx - 1] : activeStep;
              const barBounce = interpolate(
                beatSpring(frame, [b1, b2, b3, b4, b5][activeIdx], fps),
                [0, 1],
                [prevStep.rates[idx], rate],
              );
              const animH = barBounce * pxPerBpm;
              const animY = chartBottom - animH;

              return (
                <g key={idx}>
                  <rect
                    x={bx}
                    y={animY}
                    width={barW}
                    height={animH}
                    rx={12}
                    fill={isConstraint ? '#D97706' : '#0284C7'}
                    stroke="#0F172A"
                    strokeWidth={3}
                  />
                  <text
                    x={bx + barW / 2}
                    y={animY + 42}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={28}
                    fontWeight={800}
                    fontFamily={IBM_MONO}
                  >
                    {`${Math.round(barBounce)} bpm`}
                  </text>

                  {isConstraint && (
                    <g>
                      <rect x={bx + 12} y={Math.max(196, by - 46)} width={barW - 24} height={36} rx={8} fill="#78350F" />
                      <SvgBiText lang={lang} x={bx + barW / 2} y={Math.max(221, by - 21)} textAnchor="middle" fill="#FEF3C7" fontSize={19} fontWeight={800}>
                        {lang === 'ar' ? 'القيد الحاكم' : 'CONSTRAINT'}
                      </SvgBiText>
                    </g>
                  )}

                  <SvgBiText lang={lang} x={bx + barW / 2} y={606} textAnchor="middle" fill="#0F172A" fontSize={25} fontWeight={800}>
                    {lang === 'ar' ? STATION_LABELS_AR[idx] : STATION_LABELS_EN[idx]}
                  </SvgBiText>
                </g>
              );
            })}

            {/* Ceiling Badge rendered AFTER bars so it is never occluded */}
            <rect x={1506} y={chartBottom - throughput * pxPerBpm - 20} width={226} height={40} rx={8} fill="#FEF3C7" stroke="#B45309" strokeWidth={2.5} />
            <SvgBiText lang={lang} x={1619} y={chartBottom - throughput * pxPerBpm + 7} textAnchor="middle" fill="#78350F" fontSize={19} fontWeight={800}>
              {lang === 'ar' ? `سقف الإنتاج: ${throughput}` : `Ceiling: ${throughput} bpm`}
            </SvgBiText>

            {/* Inertia StampSlam positioned cleanly in open space above Bar 1 */}
            <StampSlam
              x={378}
              y={246}
              width={408}
              rotate={-3}
              text={lang === 'ar' ? 'انتقل القيد للتغطية! احذر الجمود' : 'MOVED TO CAPPING! NO INERTIA'}
              color="#BE123C"
              bg="rgba(255,241,242,0.97)"
              fontSize={21}
              fontFamily={IBM_ARABIC}
              progress={inertiaStampP}
              rtl={lang === 'ar'}
            />

            {/* Bottom Step Explanation + Throughput KPI Card */}
            <g transform="translate(48, 650)">
              <rect x={0} y={0} width={1280} height={200} rx={16} fill="#FFFFFF" stroke={activeIdx === 4 ? '#BE123C' : '#D97706'} strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1246} y={56} textAnchor="end" fill="#0F172A" fontSize={28} fontWeight={800}>
                {t(lang, activeStep.title)}
              </SvgBiText>
              <SvgBiText lang={lang} x={1246} y={108} textAnchor="end" fill="#334155" fontSize={23} fontWeight={600}>
                {t(lang, activeStep.detail)}
              </SvgBiText>
              <rect x={32} y={136} width={1214} height={44} rx={8} fill="#FFFBEB" stroke="#F59E0B" strokeWidth={1.8} />
              <SvgBiText lang={lang} x={1226} y={165} textAnchor="end" fill="#92400E" fontSize={19} fontWeight={800}>
                {lang === 'ar'
                  ? 'أغلى خطأ في المصانع: القفز من الخطوة 1 (التحديد) إلى الخطوة 4 (الإنفاق الرأسمالي) قبل استغلال الـ 90 دقيقة!'
                  : 'Costliest mistake: jumping from Step 1 (Identify) straight to Step 4 (Capex) before recovering the 90 lost min/shift!'}
              </SvgBiText>

              {/* Right Dark KPI Box */}
              <rect x={1314} y={0} width={390} height={200} rx={16} fill="#0F172A" stroke="#10B981" strokeWidth={3} />
              <SvgBiText lang={lang} x={1509} y={44} textAnchor="middle" fill="#94A3B8" fontSize={19} fontWeight={700}>
                {lang === 'ar' ? 'صافي مخرجات الخط' : 'Net Line Throughput'}
              </SvgBiText>
              <text x={1509} y={118} textAnchor="middle" fill="#FBBF24" fontSize={58} fontWeight={800} fontFamily={IBM_MONO}>
                {throughput}
              </text>
              <text x={1509} y={150} textAnchor="middle" fill="#CBD5E1" fontSize={19} fontWeight={700} fontFamily={IBM_MONO}>
                bottles / min
              </text>
              <SvgBiText lang={lang} x={1509} y={182} textAnchor="middle" fill="#34D399" fontSize={17} fontWeight={700}>
                {t(lang, activeStep.note)}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
