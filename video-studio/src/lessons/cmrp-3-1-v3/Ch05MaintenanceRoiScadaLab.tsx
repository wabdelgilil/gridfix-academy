import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import { ScadaFrameV3 } from '../../v3/ScadaFrameV3';
import type { V3ChapterProps } from '../../v3/types';
import { CONSTRAINT_TYPES, LESSON_COPY } from './copy';

export const Ch05MaintenanceRoiScadaLab: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const budgetBeat = resolveBeat(subBeats, 'budgetSplit', durationInFrames, 0.1);
  const washerBeat = resolveBeat(subBeats, 'washerCompare', durationInFrames, 0.28);
  const fillerBeat = resolveBeat(subBeats, 'fillerCompare', durationInFrames, 0.45);
  const goldenBeat = resolveBeat(subBeats, 'goldenRule', durationInFrames, 0.64);
  const typesBeat = resolveBeat(subBeats, 'typesAndAcct', durationInFrames, 0.82);

  const washerP = beatSpring(frame, washerBeat, fps);
  const fillerP = beatSpring(frame, fillerBeat, fps);
  const goldenP = beatSpring(frame, goldenBeat, fps);
  const typesP = beatSpring(frame, typesBeat, fps);
  const roiStampP = beatSpring(frame, fillerBeat + 60, fps, { damping: 14, stiffness: 190, mass: 0.8 });

  const animatedHrs = Math.min(4, Math.max(1, Math.round(interpolate(fillerP, [0, 1], [1, 4]))));
  const protectedVal = animatedHrs * 24000;

  return (
    <ScadaFrameV3
      lang={lang}
      title={LESSON_COPY.ch05Title}
      unitCode="UNIT // TOC-FIN-301"
      statusLabel="BUDGET: $10,000 ONLINE CBM"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 05 / 07"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1, x: 0, y: 0 },
          { frame: washerBeat, scale: 1.02, x: -8, y: -4 },
          { frame: fillerBeat, scale: 1.02, x: 8, y: -4 },
          { frame: typesBeat, scale: 1, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Context Banner */}
            <g opacity={beatSpring(frame, budgetBeat, fps)}>
              <rect x={48} y={24} width={1704} height={74} rx={12} fill="#171A21" stroke="#334155" strokeWidth={2} />
              <text x={82} y={70} fill="#38BDF8" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                ONLINE CBM BUDGET: $10,000
              </text>
              <SvgBiText lang={lang} x={1718} y={70} textAnchor="end" fill="#F8FAFC" fontSize={27} fontWeight={800}>
                {lang === 'ar'
                  ? 'أين تضع 10,000$ لحساسات الاهتزاز والحرارة والقطع التأمينية؟'
                  : 'Where Do You Invest $10,000 in Online CBM & Insurance Spares?'}
              </SvgBiText>
            </g>

            {/* Left Panel: Washer Motor (Non-Bottleneck) */}
            <g opacity={Math.max(0.25, washerP)} transform="translate(48, 122)">
              <rect x={0} y={0} width={828} height={382} rx={16} fill="#171A21" stroke="#F43F5E" strokeWidth={3} />
              <rect x={28} y={24} width={274} height={38} rx={8} fill="#4C0519" stroke="#F43F5E" strokeWidth={1.8} />
              <text x={165} y={49} textAnchor="middle" fill="#FECDD3" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                NON-BOTTLENECK • 33.3%
              </text>
              <SvgBiText lang={lang} x={800} y={52} textAnchor="end" fill="#FFFFFF" fontSize={28} fontWeight={800}>
                {lang === 'ar' ? 'محرّك الغسيل (طاقة فائضة)' : 'Washer Motor (Spare Cap)'}
              </SvgBiText>

              {/* Vector Motor Illustration */}
              <g transform="translate(64, 118)">
                <rect x={0} y={10} width={210} height={110} rx={14} fill="#334155" stroke="#94A3B8" strokeWidth={2.5} />
                {[30, 52, 74, 96, 118, 140, 162].map((fx) => (
                  <line key={fx} x1={fx} y1={22} x2={fx} y2={108} stroke="#64748B" strokeWidth={5} />
                ))}
                <rect x={210} y={52} width={54} height={26} rx={4} fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
                <text x={105} y={156} textAnchor="middle" fill="#94A3B8" fontSize={18} fontWeight={700} fontFamily={IBM_MONO}>
                  120 cap / 80 needed
                </text>
              </g>

              {/* Financial Readouts */}
              <g transform="translate(362, 108)">
                <rect x={0} y={0} width={434} height={74} rx={10} fill="#0F172A" stroke="#334155" strokeWidth={1.8} />
                <SvgBiText lang={lang} x={410} y={32} textAnchor="end" fill="#94A3B8" fontSize={17} fontWeight={700}>
                  {lang === 'ar' ? 'العائد الإضافي على المبيعات' : 'Extra Throughput Sales'}
                </SvgBiText>
                <text x={24} y={54} fill="#FB7185" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  $0
                </text>

                <rect x={0} y={90} width={434} height={74} rx={10} fill="#0F172A" stroke="#F43F5E" strokeWidth={1.8} />
                <SvgBiText lang={lang} x={410} y={122} textAnchor="end" fill="#FECDD3" fontSize={17} fontWeight={700}>
                  {lang === 'ar' ? 'العائد الاستثماري (ROI)' : 'Net Maintenance ROI'}
                </SvgBiText>
                <text x={24} y={144} fill="#F43F5E" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  -100%
                </text>
              </g>

              <SvgBiText lang={lang} x={800} y={336} textAnchor="end" fill="#CBD5E1" fontSize={21} fontWeight={600}>
                {lang === 'ar'
                  ? 'أي توقف قصير يمتصه المخزن المؤقت وتعوضه الطاقة الفائضة — لا خسارة مبيعات.'
                  : 'Short stops are absorbed by spare capacity — zero bottles lost.'}
              </SvgBiText>
            </g>

            {/* Right Panel: Filler Motor (Governing Bottleneck) */}
            <g opacity={Math.max(0.25, fillerP)} transform="translate(924, 122)">
              <rect x={0} y={0} width={828} height={382} rx={16} fill="#171A21" stroke="#10B981" strokeWidth={3.5} />
              <rect x={28} y={24} width={274} height={38} rx={8} fill="#064E3B" stroke="#10B981" strokeWidth={1.8} />
              <text x={165} y={49} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                BOTTLENECK • 100% CRIT
              </text>
              <SvgBiText lang={lang} x={800} y={52} textAnchor="end" fill="#FFFFFF" fontSize={28} fontWeight={800}>
                {lang === 'ar' ? 'محرّك التعبئة (القيد الحاكم)' : 'Filler Motor (Constraint)'}
              </SvgBiText>

              {/* Vector Motor Illustration */}
              <g transform="translate(64, 92)">
                <rect x={0} y={10} width={210} height={110} rx={14} fill="#D97706" stroke="#FEF3C7" strokeWidth={2.5} />
                {[30, 52, 74, 96, 118, 140, 162].map((fx) => (
                  <line key={fx} x1={fx} y1={22} x2={fx} y2={108} stroke="#78350F" strokeWidth={5} />
                ))}
                <rect x={210} y={52} width={54} height={26} rx={4} fill="#FDE68A" stroke="#0F172A" strokeWidth={2} />
                <text x={105} y={146} textAnchor="middle" fill="#FBBF24" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  $24,000 / LOST HR
                </text>
              </g>

              {/* Financial Readouts */}
              <g transform="translate(362, 108)">
                <rect x={0} y={0} width={434} height={74} rx={10} fill="#0F172A" stroke="#10B981" strokeWidth={1.8} />
                <SvgBiText lang={lang} x={410} y={32} textAnchor="end" fill="#A7F3D0" fontSize={17} fontWeight={700}>
                  {lang === 'ar' ? `حماية ${animatedHrs} ساعات توقف/شهر` : `${animatedHrs} hrs Saved / Month`}
                </SvgBiText>
                <text x={24} y={54} fill="#34D399" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  {`$${protectedVal.toLocaleString('en-US')}`}
                </text>

                <rect x={0} y={90} width={434} height={74} rx={10} fill="#064E3B" stroke="#34D399" strokeWidth={2} />
                <SvgBiText lang={lang} x={410} y={122} textAnchor="end" fill="#D1FAE5" fontSize={17} fontWeight={700}>
                  {lang === 'ar' ? 'العائد الاستثماري (ROI)' : 'Net Maintenance ROI'}
                </SvgBiText>
                <text x={24} y={144} fill="#FFFFFF" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  +860%
                </text>
              </g>

              <SvgBiText lang={lang} x={800} y={356} textAnchor="end" fill="#D1FAE5" fontSize={21} fontWeight={600}>
                {lang === 'ar'
                  ? 'تفادي 4 ساعات فقط شهرياً يحمي 96,000$ مبيعات مقابل 10,000$ تكلفة!'
                  : 'Preventing 4 downtime hrs/mo protects $96,000 sales on a $10,000 budget!'}
              </SvgBiText>

              <StampSlam
                x={196}
                y={292}
                width={310}
                rotate={-3}
                text={lang === 'ar' ? 'الأولوية القصوى CMMS' : 'TOP CMMS PRIORITY'}
                color="#10B981"
                bg="rgba(6,78,59,0.96)"
                fontSize={21}
                fontFamily={IBM_ARABIC}
                progress={roiStampP}
                rtl={lang === 'ar'}
              />
            </g>

            {/* Golden Rule Banner */}
            <g opacity={goldenP} transform={`translate(48, ${528 + interpolate(goldenP, [0, 1], [14, 0])})`}>
              <rect x={0} y={0} width={1704} height={106} rx={14} fill="#451A03" stroke="#F59E0B" strokeWidth={3} />
              <text x={82} y={62} fill="#FBBF24" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                SMRP GOLDEN RULE
              </text>
              <SvgBiText lang={lang} x={1668} y={63} textAnchor="end" fill="#FEF3C7" fontSize={30} fontWeight={800}>
                {lang === 'ar'
                  ? 'ساعة ضائعة على نقطة الاختناق = ساعة ضائعة من المصنع بأكمله للأبد!'
                  : 'An hour lost at the bottleneck is an hour lost for the entire plant forever!'}
              </SvgBiText>
            </g>

            {/* Bottom Strip: 3 Constraint Types + Throughput Accounting Order */}
            <g opacity={typesP} transform={`translate(48, ${658 + interpolate(typesP, [0, 1], [14, 0])})`}>
              {CONSTRAINT_TYPES.map((ct, idx) => (
                <g key={ct.code} transform={`translate(${idx * 378}, 0)`}>
                  <rect x={0} y={0} width={356} height={192} rx={14} fill="#171A21" stroke={ct.color} strokeWidth={2.5} />
                  <rect x={22} y={20} width={76} height={32} rx={6} fill={ct.color} />
                  <text x={60} y={42} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    {ct.code}
                  </text>
                  <SvgBiText lang={lang} x={332} y={46} textAnchor="end" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                    {t(lang, ct.title)}
                  </SvgBiText>
                  <foreignObject x={22} y={76} width={310} height={96}>
                    <div
                      style={{
                        fontFamily: IBM_ARABIC,
                        direction: lang === 'ar' ? 'rtl' : 'ltr',
                        textAlign: lang === 'ar' ? 'right' : 'left',
                        fontSize: 21,
                        fontWeight: 600,
                        lineHeight: 1.5,
                        color: '#CBD5E1',
                      }}
                    >
                      {t(lang, ct.desc)}
                    </div>
                  </foreignObject>
                </g>
              ))}

              {/* Right Card: Throughput Accounting Order (T -> I -> OE) */}
              <g transform="translate(1134, 0)">
                <rect x={0} y={0} width={570} height={192} rx={14} fill="#0F172A" stroke="#34D399" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={542} y={44} textAnchor="end" fill="#34D399" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'ترتيب محاسبة التدفق في TOC' : 'TOC Throughput Accounting Order'}
                </SvgBiText>
                {[
                  { badge: '1. T', label: lang === 'ar' ? 'صافي التدفق (Throughput)' : 'Throughput', col: '#10B981' },
                  { badge: '2. I', label: lang === 'ar' ? 'المخزون (Inventory)' : 'Inventory', col: '#FBBF24' },
                  { badge: '3. OE', label: lang === 'ar' ? 'مصروفات التشغيل' : 'Operating Expense', col: '#38BDF8' },
                ].map((m, i) => (
                  <g key={m.badge} transform={`translate(${24 + i * 180}, 78)`}>
                    <rect x={0} y={0} width={164} height={88} rx={10} fill="#1E293B" stroke={m.col} strokeWidth={2} />
                    <text x={82} y={36} textAnchor="middle" fill={m.col} fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                      {m.badge}
                    </text>
                    <SvgBiText lang={lang} x={82} y={68} textAnchor="middle" fill="#F8FAFC" fontSize={14} fontWeight={700}>
                      {m.label}
                    </SvgBiText>
                  </g>
                ))}
              </g>
            </g>
          </svg>
        </div>
      </CameraRig>
    </ScadaFrameV3>
  );
};
