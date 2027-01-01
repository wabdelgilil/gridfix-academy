import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, SURVIVAL_PRESETS } from './copy';

function buildSurvivalPath(beta: number, eta: number, maxT: number, plotW: number, plotH: number): string {
  const pts: string[] = [];
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const time = (i / steps) * maxT;
    const r = Math.exp(-Math.pow(time / eta, beta));
    const x = (time / maxT) * plotW;
    const y = (1 - r) * plotH;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export const Ch03EtaSurvivalB10: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const formulaBeat = resolveBeat(subBeats, 'formula', durationInFrames, 0.14);
  const pinBeat = resolveBeat(subBeats, 'pin632', durationInFrames, 0.34);
  const curvesBeat = resolveBeat(subBeats, 'curves', durationInFrames, 0.52);
  const b10Beat = resolveBeat(subBeats, 'b10Calc', durationInFrames, 0.72);
  const mythBeat = resolveBeat(subBeats, 'mythStamp', durationInFrames, 0.88);

  const formulaP = beatSpring(frame, formulaBeat, fps);
  const pinP = beatSpring(frame, pinBeat, fps);
  const curvesP = beatProgress(frame, curvesBeat, 46);
  const b10P = beatSpring(frame, b10Beat, fps);
  const mythP = beatSpring(frame, mythBeat, fps, { damping: 14, stiffness: 185, mass: 0.8 });

  // Plot in normalized t / η space (0 .. 1.6 η) so ALL three curves pin directly through (1.0 η, 36.8%)!
  const plotW = 920;
  const plotH = 440;
  const maxRatio = 1.6;
  const etaX = (1.0 / maxRatio) * plotW;
  const pinY = (1 - 0.368) * plotH;
  const b10BrakeX = ((2766 / 5000) / maxRatio) * plotW;
  const b10Y = (1 - 0.9) * plotH;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch03Title}
      figureCode="FIG 2.4.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="R(η) = e⁻¹ = 36.8% • F(η) = 63.2% • B10 LIFE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: pinBeat, scale: 1.03, x: 20, y: 0 },
          { frame: b10Beat, scale: 1.0, x: 0, y: 10 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Formula Proof Strip */}
            <g opacity={Math.max(0.25, formulaP)} transform="translate(36, 16)">
              <rect x={0} y={0} width={1728} height={154} rx={16} fill="#0F172A" stroke="#1482DB" strokeWidth={2.5} />
              <text x={36} y={40} fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                WHY 63.2% ALWAYS — MATHEMATICAL PROOF
              </text>
              <text x={36} y={96} fill="#FFFFFF" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                R(t) = e^(−(t / η)^β)
              </text>
              <text x={520} y={96} fill="#94A3B8" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                → at t = η →
              </text>
              <text x={780} y={96} fill="#34D399" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                R(η) = e⁻¹ = 36.8%
              </text>
              <text x={1235} y={96} fill="#FB7185" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                F(η) = 63.2%
              </text>
              <SvgBiText lang={lang} x={1692} y={136} textAnchor="end" fill="#CBD5E1" fontSize={19} fontWeight={700}>
                {lang === 'ar'
                  ? 'لأن 1 مرفوع لأي أس β يساوي دائماً 1 — إذن نقطة الـ 63.2% ثابتة لا تتغير مهما تغيّرت قيمة بيتا!'
                  : 'Because 1 raised to any β always equals 1 — 63.2% failure at t = η never moves!'}
              </SvgBiText>
            </g>

            {/* Main Survival Curve Chart (Left) */}
            <g transform="translate(36, 198)">
              <rect x={0} y={0} width={1070} height={656} rx={18} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2.5} />
              <text x={30} y={40} fill={EDITORIAL.ink} fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                SURVIVAL CURVES R(t) VS. NORMALIZED TIME (t / η)
              </text>

              <g transform="translate(88, 76)">
                <rect x={0} y={0} width={plotW} height={plotH} rx={10} fill="#0F172A" stroke="#334155" strokeWidth={1.5} />

                {/* Y Grid Lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((r) => {
                  const gy = (1 - r) * plotH;
                  return (
                    <g key={r}>
                      <line x1={0} y1={gy} x2={plotW} y2={gy} stroke="#334155" strokeDasharray="4 4" />
                      <text x={-14} y={gy + 6} textAnchor="end" fill="#475569" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                        {`${Math.round(r * 100)}%`}
                      </text>
                    </g>
                  );
                })}

                {/* X Grid Markers */}
                {[0, 0.5, 1.0, 1.5].map((ratio) => {
                  const gx = (ratio / maxRatio) * plotW;
                  return (
                    <g key={ratio}>
                      <line x1={gx} y1={0} x2={gx} y2={plotH} stroke="#334155" strokeDasharray="4 4" />
                      <text x={gx} y={plotH + 28} textAnchor="middle" fill="#475569" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                        {ratio === 1 ? 't = η' : `${ratio}η`}
                      </text>
                    </g>
                  );
                })}

                {/* Fixed 36.8% Survival / 63.2% Failure Pin Lines */}
                <g opacity={Math.max(0.2, pinP)}>
                  <line x1={0} y1={pinY} x2={etaX} y2={pinY} stroke="#FB7185" strokeWidth={2.5} strokeDasharray="8 6" />
                  <line x1={etaX} y1={pinY} x2={etaX} y2={plotH} stroke="#FB7185" strokeWidth={2.5} strokeDasharray="8 6" />
                  <text x={14} y={pinY - 10} fill="#FB7185" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                    R = 36.8% (F = 63.2%)
                  </text>
                </g>

                {/* B10 horizontal line (90% survival) */}
                <g opacity={Math.max(0.15, b10P)}>
                  <line x1={0} y1={b10Y} x2={b10BrakeX} y2={b10Y} stroke="#2DD4BF" strokeWidth={2} strokeDasharray="6 4" />
                  <line x1={b10BrakeX} y1={b10Y} x2={b10BrakeX} y2={plotH} stroke="#2DD4BF" strokeWidth={2} strokeDasharray="6 4" />
                  <circle cx={b10BrakeX} cy={b10Y} r={8} fill="#2DD4BF" stroke="#FFFFFF" strokeWidth={2} />
                  <text x={b10BrakeX + 14} y={b10Y - 8} fill="#5EEAD4" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                    B10 ≈ 2,766h (90% ALIVE)
                  </text>
                </g>

                {/* Three Survival Curves */}
                {SURVIVAL_PRESETS.map((preset) => (
                  <path
                    key={preset.id}
                    d={buildSurvivalPath(preset.beta, 1.0, maxRatio, plotW, plotH)}
                    fill="none"
                    stroke={preset.color}
                    strokeWidth={preset.id === 'brake' ? 5.5 : 4}
                    opacity={preset.id === 'brake' ? 1 : Math.max(0.25, curvesP)}
                    strokeLinecap="round"
                  />
                ))}

                {/* Glowing Red Anchor Pin at (t = η, R = 36.8%) */}
                <g opacity={Math.max(0.3, pinP)}>
                  <circle cx={etaX} cy={pinY} r={18} fill="#E11D48" opacity={0.28} />
                  <circle cx={etaX} cy={pinY} r={9} fill="#FB7185" stroke="#FFFFFF" strokeWidth={2.5} />
                </g>
              </g>

              {/* Curve Legend Strip */}
              <g transform="translate(88, 578)">
                {SURVIVAL_PRESETS.map((preset, idx) => (
                  <g key={preset.id} transform={`translate(${idx * 316}, 0)`}>
                    <rect x={0} y={0} width={296} height={54} rx={10} fill="#F8FAFC" stroke={preset.color} strokeWidth={2} />
                    <circle cx={22} cy={27} r={7} fill={preset.color} />
                    <text x={38} y={24} fill="#0F172A" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                      {`β = ${preset.beta} • η = ${preset.eta.toLocaleString()}h`}
                    </text>
                    <SvgBiText lang={lang} x={282} y={45} textAnchor="end" fill="#475569" fontSize={14} fontWeight={700}>
                      {t(lang, preset.label)}
                    </SvgBiText>
                  </g>
                ))}
              </g>
            </g>

            {/* Right Column: B10 Worked Calculation + Myth Buster */}
            <g transform="translate(1134, 198)">
              {/* Worked Example Card */}
              <g opacity={Math.max(0.3, b10P)}>
                <rect x={0} y={0} width={630} height={368} rx={18} fill="#ECFDF5" stroke="#0F766E" strokeWidth={3} />
                <rect x={0} y={0} width={630} height={58} rx={16} fill="#0F766E" />
                <SvgBiText lang={lang} x={604} y={38} textAnchor="end" fill="#FFFFFF" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? 'مثال عملي: عمر B10 لبطانات الفرامل' : 'Worked Example: Brake Lining B10 Life'}
                </SvgBiText>

                <text x={30} y={102} fill="#0F766E" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                  β = 3.8  •  η = 5,000 hrs
                </text>
                <rect x={24} y={120} width={582} height={74} rx={12} fill="#0F172A" />
                <text x={315} y={165} textAnchor="middle" fill="#5EEAD4" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  B10 = 5,000 × (−ln 0.9)^(1 / 3.8) ≈ 2,766 h
                </text>

                <SvgBiText lang={lang} x={602} y={240} textAnchor="end" fill="#0F172A" fontSize={21} fontWeight={800}>
                  {lang === 'ar'
                    ? 'جدول الاستبدال الوقائي بأمان عند ~2,750 ساعة'
                    : 'Schedule preventive replacement safely near 2,750h'}
                </SvgBiText>
                <SvgBiText lang={lang} x={602} y={278} textAnchor="end" fill="#334155" fontSize={18} fontWeight={700}>
                  {lang === 'ar'
                    ? 'الانتظار حتى 5,000 ساعة يعني انهيار 63.2% من البطانات!'
                    : 'Waiting to 5,000h lets 63.2% of linings fail in service!'}
                </SvgBiText>

                {/* Safe Margin Pill */}
                <rect x={24} y={302} width={582} height={46} rx={10} fill="#FFFFFF" stroke="#0F766E" strokeWidth={2} />
                <SvgBiText lang={lang} x={315} y={332} textAnchor="middle" fill="#0F766E" fontSize={20} fontWeight={800}>
                  {lang === 'ar' ? '90% ما زالت سليمة تماماً عند عمر B10' : '90% of population remains intact at B10'}
                </SvgBiText>
              </g>

              {/* Myth Buster Card */}
              <g transform="translate(0, 396)">
                <rect x={0} y={0} width={630} height={260} rx={18} fill="#FFF1F2" stroke="#BE123C" strokeWidth={3} />
                <text x={28} y={38} fill="#BE123C" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                  CMRP EXAM MYTH BUSTER
                </text>
                <SvgBiText lang={lang} x={602} y={84} textAnchor="end" fill="#881337" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'الأسطورة: إيتا = متوسط العمر (50%)' : 'Myth: Eta = Average / Median (50%)'}
                </SvgBiText>
                <SvgBiText lang={lang} x={602} y={132} textAnchor="end" fill="#0F172A" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'الحقيقة: إيتا دائماً = 63.2% فشل!' : 'Fact: Eta is ALWAYS 63.2% failed!'}
                </SvgBiText>
                <SvgBiText lang={lang} x={602} y={172} textAnchor="end" fill="#475569" fontSize={18} fontWeight={700}>
                  {lang === 'ar'
                    ? 'تتساوى η مع MTBF فقط عند β = 1 (التوزيع الأسي).'
                    : 'Eta equals MTBF only when β = 1 (Exponential).'}
                </SvgBiText>

                <StampSlam
                  x={198}
                  y={214}
                  width={310}
                  rotate={-4}
                  text={lang === 'ar' ? 'η ≠ 50%  •  η = 63.2%' : 'η ≠ 50%  •  η = 63.2%'}
                  color="#BE123C"
                  bg="rgba(255,255,255,0.96)"
                  fontSize={22}
                  fontFamily={IBM_ARABIC}
                  progress={mythP}
                  rtl={false}
                />
              </g>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
