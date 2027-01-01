import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, PARETO_TIERS } from './copy';

export const Ch02ParetoSpares: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const paretoBeat = resolveBeat(subBeats, 'paretoBars', durationInFrames, 0.08);
  const tierABeat = resolveBeat(subBeats, 'tierA', durationInFrames, 0.28);
  const tierBBeat = resolveBeat(subBeats, 'tierB', durationInFrames, 0.48);
  const tierCBeat = resolveBeat(subBeats, 'tierC', durationInFrames, 0.64);
  const mythBeat = resolveBeat(subBeats, 'mythRotor', durationInFrames, 0.80);

  const barGrow = beatProgress(frame, paretoBeat, 40);
  const mythP = beatSpring(frame, mythBeat, fps, { damping: 14, stiffness: 170, mass: 0.85 });

  const tierBeats = [tierABeat, tierBBeat, tierCBeat];

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch02Title}
      figureCode="FIG 2.1.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="PARETO 80/20 • SPARES ALIGNMENT"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: paretoBeat + 80, scale: 1.025, x: 0, y: 12 },
          { frame: tierABeat + 60, scale: 1.02, x: 18, y: -4 },
          { frame: tierBBeat + 60, scale: 1.02, x: 0, y: -4 },
          { frame: tierCBeat + 60, scale: 1.02, x: -18, y: -4 },
          { frame: mythBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Pareto 80/20 Visual Band */}
            <rect x={24} y={18} width={1752} height={240} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />
            <SvgBiText lang={lang} x={1742} y={62} textAnchor="end" fill={EDITORIAL.ink} fontSize={28} fontWeight={800}>
              {lang === 'ar'
                ? 'كيف توزّع قاعدة باريتو (80/20) المخاطر داخل مصنع حقيقي؟'
                : 'How Pareto (80/20) Distributes Assets vs. Plant Risk'}
            </SvgBiText>
            <text x={58} y={58} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              ASSET COUNT (%)  vs.  FAILURE RISK (%)
            </text>

            {/* Stacked Bar 1: Asset Count Distribution */}
            <SvgBiText lang={lang} x={1742} y={118} textAnchor="end" fill="#475569" fontSize={21} fontWeight={800}>
              {lang === 'ar' ? 'عدد الأصول في المصنع (100%)' : 'Plant Asset Count (100%)'}
            </SvgBiText>
            <g transform="translate(58, 92)">
              <rect x={0} y={0} width={1350} height={44} rx={8} fill="#E2E8F0" />
              {/* A: 15% */}
              <rect x={0} y={0} width={202 * barGrow} height={44} rx={8} fill="#BE123C" />
              {/* B: 35% */}
              <rect x={206 * barGrow} y={0} width={470 * barGrow} height={44} rx={6} fill="#D97706" />
              {/* C: 50% */}
              <rect x={680 * barGrow} y={0} width={670 * barGrow} height={44} rx={8} fill="#0F766E" />
              {barGrow > 0.5 && (
                <>
                  <text x={101} y={29} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                    A: 10–15%
                  </text>
                  <text x={441} y={29} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                    B: 30–40%
                  </text>
                  <text x={1015} y={29} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                    C: ~50%
                  </text>
                </>
              )}
            </g>

            {/* Stacked Bar 2: Failure & Safety Risk Concentration */}
            <SvgBiText lang={lang} x={1742} y={196} textAnchor="end" fill="#BE123C" fontSize={21} fontWeight={800}>
              {lang === 'ar' ? 'تركّز المخاطر والتوقف (100%)' : 'Failure & Safety Risk (100%)'}
            </SvgBiText>
            <g transform="translate(58, 170)">
              <rect x={0} y={0} width={1350} height={50} rx={8} fill="#E2E8F0" />
              {/* A: 80% */}
              <rect x={0} y={0} width={1080 * barGrow} height={50} rx={8} fill="#BE123C" />
              {/* B: 15% */}
              <rect x={1084 * barGrow} y={0} width={198 * barGrow} height={50} rx={6} fill="#D97706" />
              {/* C: 5% */}
              <rect x={1286 * barGrow} y={0} width={64 * barGrow} height={50} rx={6} fill="#0F766E" />
              {barGrow > 0.5 && (
                <>
                  <text x={540} y={33} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                    TIER A = 75–80% OF TOTAL PLANT RISK!
                  </text>
                  <text x={1183} y={32} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    B: 15%
                  </text>
                  <text x={1318} y={32} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                    5%
                  </text>
                </>
              )}
            </g>

            {/* Three Detailed Tier Policy Columns (A / B / C) with Warehouse Rack Icons */}
            {PARETO_TIERS.map((item, idx) => {
              const p = beatSpring(frame, tierBeats[idx], fps);
              const x = 24 + idx * 592;
              const crateCount = item.tier === 'A' ? 3 : item.tier === 'B' ? 2 : 0;

              return (
                <g
                  key={item.tier}
                  opacity={p}
                  transform={`translate(${x}, ${286 + interpolate(p, [0, 1], [24, 0])})`}
                >
                  <rect x={0} y={0} width={568} height={416} rx={16} fill="#FFFFFF" stroke={item.color} strokeWidth={3} />
                  <rect x={0} y={0} width={568} height={66} rx={12} fill={item.color} />

                  <SvgBiText lang={lang} x={542} y={42} textAnchor="end" fill="#FFFFFF" fontSize={27} fontWeight={800}>
                    {t(lang, item.title)}
                  </SvgBiText>
                  <text x={24} y={42} fill="rgba(255,255,255,0.92)" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                    {item.shareLabel}
                  </text>

                  {/* Mini Warehouse Rack Illustration */}
                  <g transform="translate(24, 88)">
                    <rect x={0} y={0} width={520} height={116} rx={12} fill={item.bgTint} stroke={item.color} strokeWidth={1.5} />
                    {/* Steel rack uprights */}
                    <rect x={36} y={18} width={10} height={86} fill="#334155" />
                    <rect x={474} y={18} width={10} height={86} fill="#334155" />
                    <rect x={36} y={94} width={448} height={10} fill="#475569" />

                    {crateCount === 0 ? (
                      <g>
                        <rect x={64} y={34} width={392} height={48} rx={8} fill="none" stroke="#0F766E" strokeWidth={2.5} strokeDasharray="8 6" />
                        <text x={260} y={64} textAnchor="middle" fill="#0F766E" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                          FREE STOCK / BUY ON DEMAND (JIT)
                        </text>
                      </g>
                    ) : (
                      Array.from({ length: crateCount }, (_, ci) => {
                        const bx = 78 + ci * 124;
                        return (
                          <g key={ci}>
                            <rect x={bx} y={28} width={96} height={66} rx={8} fill={item.color} stroke="#0F172A" strokeWidth={2} />
                            <text x={bx + 48} y={68} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                              {item.tier === 'A' ? 'INSURE' : 'MIN/MAX'}
                            </text>
                          </g>
                        );
                      })
                    )}
                  </g>

                  {/* Engineering Details */}
                  <SvgBiText lang={lang} x={542} y={248} textAnchor="end" fill="#475569" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'تكتيك الصيانة:' : 'Maintenance Tactic:'}
                  </SvgBiText>
                  <SvgBiText lang={lang} x={542} y={280} textAnchor="end" fill="#0F172A" fontSize={23} fontWeight={800}>
                    {t(lang, item.tactic)}
                  </SvgBiText>

                  <line x1={24} y1={300} x2={544} y2={300} stroke="#E2E8F0" strokeWidth={1.5} />

                  <SvgBiText lang={lang} x={542} y={334} textAnchor="end" fill="#475569" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'سياسة قطع الغيار:' : 'Spares Policy:'}
                  </SvgBiText>
                  <SvgBiText lang={lang} x={542} y={366} textAnchor="end" fill={item.color} fontSize={22} fontWeight={800}>
                    {t(lang, item.spares)}
                  </SvgBiText>

                  <SvgBiText lang={lang} x={542} y={398} textAnchor="end" fill="#64748B" fontSize={17} fontWeight={600}>
                    {t(lang, item.leadTimeNote)}
                  </SvgBiText>
                </g>
              );
            })}

            {/* Bottom Turbine Rotor Insurance Spare Myth-Buster */}
            <g opacity={mythP} transform={`translate(24, ${728 + interpolate(mythP, [0, 1], [18, 0])})`}>
              <rect x={0} y={0} width={1752} height={132} rx={16} fill="#0F172A" stroke="#FBBF24" strokeWidth={3} />
              <rect x={28} y={24} width={250} height={84} rx={12} fill="#78350F" stroke="#FBBF24" strokeWidth={2} />
              <text x={153} y={60} textAnchor="middle" fill="#FDE68A" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                TURBINE ROTOR
              </text>
              <text x={153} y={92} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                $80K • 16 WK
              </text>

              <SvgBiText lang={lang} x={1714} y={58} textAnchor="end" fill="#FBBF24" fontSize={25} fontWeight={800}>
                {lang === 'ar'
                  ? 'أسطورة المخازن: «أي قطعة قعدت 4 سنين بلا سحب هي راكد لازم نبيعه!»'
                  : 'Storeroom Myth: "4 years untouched on the shelf = dead stock to scrap!"'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1714} y={102} textAnchor="end" fill="#F8FAFC" fontSize={23} fontWeight={700}>
                {lang === 'ar'
                  ? 'الحقيقة: ده صح لفئة C فقط! عمود التوربينة لفئة A هو بوليصة تأمين ضد توقف كارثي لـ 16 أسبوعاً.'
                  : 'Fact: True only for Tier C! A Tier A turbine rotor is insurance against a catastrophic 16-week outage.'}
              </SvgBiText>

              <StampSlam
                x={415}
                y={66}
                width={230}
                rotate={-5}
                text={lang === 'ar' ? 'تأمين — لا يُباع!' : 'INSURANCE SPARE!'}
                color="#34D399"
                bg="rgba(6,78,59,0.96)"
                fontSize={19}
                fontFamily={IBM_ARABIC}
                progress={mythP}
                rtl={lang === 'ar'}
              />
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
