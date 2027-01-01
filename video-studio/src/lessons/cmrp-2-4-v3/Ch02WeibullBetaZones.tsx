import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { BETA_ZONES, LESSON_COPY, WEIBULL_PLOT_STEPS } from './copy';

export const Ch02WeibullBetaZones: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const plotBeat = resolveBeat(subBeats, 'plotSteps', durationInFrames, 0.14);
  const infantBeat = resolveBeat(subBeats, 'infant', durationInFrames, 0.36);
  const randomBeat = resolveBeat(subBeats, 'random', durationInFrames, 0.56);
  const wearoutBeat = resolveBeat(subBeats, 'wearout', durationInFrames, 0.74);
  const doglegBeat = resolveBeat(subBeats, 'doglegRule', durationInFrames, 0.89);

  const curve1P = beatProgress(frame, infantBeat, 40);
  const curve2P = beatProgress(frame, randomBeat, 40);
  const curve3P = beatProgress(frame, wearoutBeat, 40);
  const doglegP = beatSpring(frame, doglegBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch02Title}
      figureCode="FIG 2.4.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="BENARD MEDIAN RANK • HAZARD RATE h(t) • SMRP"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: plotBeat, scale: 1.02, x: 0, y: -14 },
          { frame: infantBeat, scale: 1.01, x: 0, y: 6 },
          { frame: wearoutBeat, scale: 1.02, x: 0, y: 10 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Band: 4-Step Weibull Probability Plot Extraction */}
            <g transform="translate(36, 16)">
              <rect x={0} y={0} width={1728} height={192} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />
              <text x={32} y={36} fill={EDITORIAL.brandBlue} fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                CMMS LOG → WEIBULL PROBABILITY PLOT (4 STEPS)
              </text>
              <SvgBiText lang={lang} x={1696} y={38} textAnchor="end" fill={EDITORIAL.ink} fontSize={25} fontWeight={800}>
                {lang === 'ar'
                  ? 'إزاي بنستخرج β و η من سجل المصنع في 4 خطوات؟'
                  : 'How do we extract β & η from CMMS logs in 4 steps?'}
              </SvgBiText>

              {WEIBULL_PLOT_STEPS.map((st, idx) => {
                const p = beatSpring(frame, plotBeat + idx * 24, fps);
                const sx = 28 + idx * 424;
                return (
                  <g key={st.step} opacity={Math.max(0.25, p)} transform={`translate(${sx}, ${58 + interpolate(p, [0, 1], [14, 0])})`}>
                    <rect x={0} y={0} width={400} height={114} rx={12} fill="#FFFFFF" stroke={st.color} strokeWidth={2.5} />
                    <rect x={16} y={18} width={54} height={36} rx={8} fill={st.color} />
                    <text x={43} y={42} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                      {st.step}
                    </text>
                    <SvgBiText lang={lang} x={380} y={43} textAnchor="end" fill="#0F172A" fontSize={21} fontWeight={800}>
                      {t(lang, st.title)}
                    </SvgBiText>
                    <SvgBiText lang={lang} x={380} y={84} textAnchor="end" fill="#475569" fontSize={17} fontWeight={700} mono={idx === 1}>
                      {t(lang, st.detail)}
                    </SvgBiText>
                  </g>
                );
              })}
            </g>

            {/* Middle Band: Three Live Weibull Hazard Rate Curves */}
            {BETA_ZONES.map((zone, idx) => {
              const cx = 36 + idx * 586;
              const p = idx === 0 ? curve1P : idx === 1 ? curve2P : curve3P;
              const highlight =
                (idx === 0 && frame >= infantBeat && frame < randomBeat) ||
                (idx === 1 && frame >= randomBeat && frame < wearoutBeat) ||
                (idx === 2 && frame >= wearoutBeat);

              const curvePath =
                idx === 0
                  ? 'M 42 36 Q 112 188 260 226 Q 380 246 496 250'
                  : idx === 1
                    ? 'M 42 152 L 496 152'
                    : 'M 42 246 L 236 242 Q 348 228 416 148 Q 456 96 496 36';

              const dashOffset = interpolate(p, [0, 1], [620, 0]);

              return (
                <g key={zone.key} transform={`translate(${cx}, 234)`}>
                  <rect
                    x={0}
                    y={0}
                    width={556}
                    height={522}
                    rx={18}
                    fill={highlight ? zone.bgTint : '#FFFFFF'}
                    stroke={zone.color}
                    strokeWidth={highlight ? 4.5 : 2.5}
                  />
                  {/* Card Header */}
                  <rect x={0} y={0} width={556} height={68} rx={16} fill={zone.color} />
                  <SvgBiText lang={lang} x={24} y={44} textAnchor="start" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                    {zone.betaBadge}
                  </SvgBiText>
                  <SvgBiText lang={lang} x={532} y={44} textAnchor="end" fill="#FFFFFF" fontSize={25} fontWeight={800}>
                    {t(lang, zone.title)}
                  </SvgBiText>

                  {/* Dark Graph Stage */}
                  <g transform="translate(22, 88)">
                    <rect x={0} y={0} width={512} height={272} rx={12} fill="#0F172A" stroke="#334155" strokeWidth={1.5} />
                    {[68, 136, 204].map((gy) => (
                      <line key={gy} x1={28} y1={gy} x2={496} y2={gy} stroke="#334155" strokeDasharray="4 4" />
                    ))}
                    <line x1={38} y1={24} x2={38} y2={252} stroke="#94A3B8" strokeWidth={2} />
                    <line x1={38} y1={252} x2={496} y2={252} stroke="#94A3B8" strokeWidth={2} />

                    {/* Hazard Curve */}
                    <path
                      d={curvePath}
                      fill="none"
                      stroke={zone.color}
                      strokeWidth={6}
                      strokeLinecap="round"
                      strokeDasharray={620}
                      strokeDashoffset={dashOffset}
                    />
                    <text x={48} y={22} fill="#94A3B8" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                      h(t) HAZARD RATE
                    </text>
                    <text x={492} y={244} textAnchor="end" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
                      TIME (t) →
                    </text>
                  </g>

                  {/* Metadata Rows */}
                  <SvgBiText lang={lang} x={530} y={398} textAnchor="end" fill="#0F172A" fontSize={21} fontWeight={800}>
                    {t(lang, zone.rateBehavior)}
                  </SvgBiText>
                  <SvgBiText lang={lang} x={530} y={436} textAnchor="end" fill="#475569" fontSize={19} fontWeight={700}>
                    {t(lang, zone.example)}
                  </SvgBiText>

                  {/* Bottom Decision Badge */}
                  <rect x={22} y={454} width={512} height={50} rx={10} fill="#0F172A" />
                  <SvgBiText lang={lang} x={278} y={487} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800}>
                    {t(lang, zone.tactic)}
                  </SvgBiText>
                </g>
              );
            })}

            {/* Bottom Field Warning: Never Mix Failure Modes (Dogleg Rule) */}
            <g opacity={Math.max(0.25, doglegP)} transform="translate(36, 778)">
              <rect x={0} y={0} width={1728} height={82} rx={14} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.5} />
              <rect x={22} y={17} width={220} height={48} rx={8} fill="#BE123C" />
              <text x={132} y={48} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                DOGLEG WARNING
              </text>
              <SvgBiText lang={lang} x={1696} y={38} textAnchor="end" fill="#881337" fontSize={23} fontWeight={800}>
                {lang === 'ar'
                  ? 'تحذير ميداني: ممنوع خلط نمطي عطل مختلفين في نفس رسمة ويبول!'
                  : 'Field Rule: Never mix two different failure modes on one Weibull plot!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1696} y={68} textAnchor="end" fill="#475569" fontSize={18} fontWeight={700}>
                {lang === 'ar'
                  ? 'إذا ظهر الخط مكسوراً بزاويتين مختلفتين فهذه علامة تداخل نمطين (مثل حرق ملفات مع جفاف شحم محمل).'
                  : 'A bent dogleg slope proves two distinct failure mechanisms are mixed inside your dataset.'}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
