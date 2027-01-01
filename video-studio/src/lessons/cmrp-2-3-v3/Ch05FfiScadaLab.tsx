import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_MONO, SCADA } from '../../design/tokens';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import { ScadaFrameV3 } from '../../v3/ScadaFrameV3';
import type { V3ChapterProps } from '../../v3/types';
import { FFI_COMPARISON_BARS, LESSON_COPY } from './copy';

export const Ch05FfiScadaLab: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const timelineBeat = resolveBeat(subBeats, 'timelineHalf', durationInFrames, 0.14);
  const formulaBeat = resolveBeat(subBeats, 'formulaBoard', durationInFrames, 0.34);
  const calcBeat = resolveBeat(subBeats, 'prvCalc', durationInFrames, 0.54);
  const barsBeat = resolveBeat(subBeats, 'compareBars', durationInFrames, 0.74);
  const exactBeat = resolveBeat(subBeats, 'exactNote', durationInFrames, 0.89);

  const tlP = beatSpring(frame, timelineBeat, fps);
  const fmP = beatSpring(frame, formulaBeat, fps);
  const calcP = beatSpring(frame, calcBeat, fps);
  const barsP = beatProgress(frame, barsBeat, 40);
  const exactP = beatSpring(frame, exactBeat, fps);

  // Subtle marker drift around 50% midpoint
  const faultPct = 0.5;
  const tlLeft = 100;
  const tlWidth = 940;
  const faultX = tlLeft + tlWidth * faultPct;

  return (
    <ScadaFrameV3
      lang={lang}
      title={LESSON_COPY.ch05Title}
      unitCode="UNIT: PRV-401 • FFI LAB"
      statusLabel="A_REQ ≥ 99.0%"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 05 / 07"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: timelineBeat, scale: 1.02, x: 0, y: 10 },
          { frame: calcBeat, scale: 1.015, x: 0, y: -6 },
          { frame: barsBeat, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Panel: Visual Dual Timeline Explaining the Factor of 2 */}
            <g opacity={Math.max(0.25, tlP)}>
              <rect x={44} y={20} width={1712} height={240} rx={16} fill={SCADA.panel} stroke={SCADA.border} strokeWidth={2.5} />
              <text x={80} y={60} fill="#38BDF8" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                WHY THE FACTOR OF 2? • RANDOM FAILURE TIMELINE (0 → FFI)
              </text>
              <SvgBiText lang={lang} x={1720} y={62} textAnchor="end" fill="#F8FAFC" fontSize={23} fontWeight={800}>
                {lang === 'ar'
                  ? 'في المتوسط الإحصائي، العطل العشوائي يقع عند منتصف الفترة (FFI ÷ 2)'
                  : 'On average, random hidden faults occur at 50% of the interval (FFI ÷ 2)'}
              </SvgBiText>

              {/* Device State Track */}
              <rect x={tlLeft} y={102} width={faultX - tlLeft} height={48} rx={6} fill="#065F46" stroke="#10B981" strokeWidth={2} />
              <rect x={faultX} y={102} width={tlLeft + tlWidth - faultX} height={48} rx={6} fill="#7F1D1D" stroke="#EF4444" strokeWidth={2} />
              <text x={(tlLeft + faultX) / 2} y={133} textAnchor="middle" fill="#D1FAE5" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                PROTECTED (50%)
              </text>
              <text x={(faultX + tlLeft + tlWidth) / 2} y={133} textAnchor="middle" fill="#FECACA" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                BLIND / UNPROTECTED (FFI / 2)
              </text>

              {/* Fault Needle */}
              <line x1={faultX} y1={84} x2={faultX} y2={198} stroke="#FBBF24" strokeWidth={3.5} strokeDasharray="8 5" />
              <polygon points={`${faultX - 10},82 ${faultX + 10},82 ${faultX},98`} fill="#FBBF24" />
              <text x={faultX} y={224} textAnchor="middle" fill="#FBBF24" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                AVERAGE HIDDEN FAULT (50%)
              </text>

              {/* Test Endpoints */}
              <circle cx={tlLeft} cy={176} r={9} fill="#38BDF8" />
              <text x={tlLeft} y={214} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                FFT #1 (t = 0)
              </text>
              <circle cx={tlLeft + tlWidth} cy={176} r={9} fill="#38BDF8" />
              <text x={tlLeft + tlWidth} y={214} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                FFT #2 (t = FFI)
              </text>

              {/* Formula Card Right Side */}
              <g opacity={Math.max(0.2, fmP)} transform="translate(1168, 88)">
                <rect x={0} y={0} width={552} height={144} rx={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
                <text x={276} y={48} textAnchor="middle" fill="#94A3B8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                  U = 1 − A ≈ FFI ÷ (2 × MTBF)
                </text>
                <line x1={32} y1={68} x2={520} y2={68} stroke="#334155" strokeWidth={2} />
                <text x={276} y={114} textAnchor="middle" fill="#34D399" fontSize={27} fontWeight={800} fontFamily={IBM_MONO}>
                  FFI = 2 × U_max × MTBF
                </text>
              </g>
            </g>

            {/* Middle Row: Worked Numerical Lab for PRV-401 */}
            <g opacity={Math.max(0.25, calcP)} transform={`translate(44, ${286 + interpolate(calcP, [0, 1], [16, 0])})`}>
              <rect x={0} y={0} width={760} height={448} rx={16} fill={SCADA.panel} stroke="#10B981" strokeWidth={2.5} />
              <text x={36} y={46} fill="#34D399" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                WORKED CASE • BOILER VALVE PRV-401
              </text>

              {[
                { lbl: { ar: 'متوسط عمر العطل المخفي (MTBF)', en: 'Hidden Failure MTBF' }, val: '120 months (10 yr)', color: '#38BDF8' },
                { lbl: { ar: 'الجاهزية المطلوبة (A_req)', en: 'Required Availability' }, val: '99.0% (U = 0.01)', color: '#FBBF24' },
                { lbl: { ar: 'التعويض في المعادلة', en: 'Theoretical FFI' }, val: '2 × 0.01 × 120 = 2.4 mo', color: '#F8FAFC' },
                { lbl: { ar: 'القرار المعتمد (تقريب للأسفل)', en: 'Adopted (Round DOWN)' }, val: '2.0 MONTHS', color: '#10B981' },
                { lbl: { ar: 'التحقق العكسي للجاهزية الفعلية', en: 'Verified Availability' }, val: '99.17% (U = 0.83%)', color: '#34D399' },
              ].map((row, idx) => (
                <g key={idx} transform={`translate(30, ${76 + idx * 70})`}>
                  <rect x={0} y={0} width={700} height={58} rx={10} fill="#0F172A" stroke={idx === 3 ? '#10B981' : '#334155'} strokeWidth={idx === 3 ? 2.5 : 1.5} />
                  <text x={24} y={37} fill={row.color} fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                    {row.val}
                  </text>
                  <SvgBiText lang={lang} x={676} y={37} textAnchor="end" fill="#CBD5E1" fontSize={19} fontWeight={700}>
                    {t(lang, row.lbl)}
                  </SvgBiText>
                </g>
              ))}
            </g>

            {/* Right Panel: Availability Comparison Bars (2 mo vs 3 mo vs 6 mo vs 12 mo) */}
            <g transform="translate(834, 286)">
              <rect x={0} y={0} width={922} height={448} rx={16} fill={SCADA.panel} stroke={SCADA.border} strokeWidth={2.5} />
              <text x={32} y={46} fill="#FBBF24" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                INTERVAL SENSITIVITY VS 99.0% SAFETY FLOOR
              </text>

              {FFI_COMPARISON_BARS.map((bar, idx) => {
                const y = 84 + idx * 86;
                const fillColor = bar.status === 'safe' ? '#10B981' : bar.status === 'warn' ? '#F59E0B' : '#EF4444';
                const normPct = Math.max(0.15, (bar.availNum - 93) / 7);
                const bw = normPct * 520 * barsP;

                return (
                  <g key={bar.months} transform={`translate(32, ${y})`}>
                    <SvgBiText lang={lang} x={854} y={24} textAnchor="end" fill="#F8FAFC" fontSize={21} fontWeight={800}>
                      {t(lang, bar.label)}
                    </SvgBiText>
                    <text x={0} y={24} fill={fillColor} fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                      {`A = ${bar.availPct}  •  U = ${bar.unavailPct}`}
                    </text>

                    <rect x={0} y={38} width={854} height={28} rx={6} fill="#0F172A" stroke="#334155" strokeWidth={1.5} />
                    <rect x={0} y={38} width={bw * 1.5} height={28} rx={6} fill={fillColor} />
                  </g>
                );
              })}

              {/* Vertical 99% Safety Threshold Line */}
              <line x1={32 + ((99 - 93) / 7) * 520 * 1.5} y1={72} x2={32 + ((99 - 93) / 7) * 520 * 1.5} y2={426} stroke="#38BDF8" strokeWidth={3} strokeDasharray="8 6" />
              <text x={32 + ((99 - 93) / 7) * 520 * 1.5} y={440} textAnchor="middle" fill="#38BDF8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                99.0% LIMIT
              </text>
            </g>

            {/* Bottom Strip: Golden Safety Rule + Exact Exponential Note */}
            <g opacity={Math.max(0.3, exactP)} transform="translate(44, 758)">
              <rect x={0} y={0} width={1712} height={96} rx={14} fill="#0F172A" stroke="#38BDF8" strokeWidth={2.5} />
              <text x={36} y={56} fill="#38BDF8" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                EXACT: U = 1 − (1 − e⁻ˣ) / x
              </text>
              <SvgBiText lang={lang} x={1676} y={46} textAnchor="end" fill="#FBBF24" fontSize={24} fontWeight={800}>
                {lang === 'ar'
                  ? 'قاعدة السلامة الذهبية: قرّب قيمة FFI دائماً للأسفل (2.4 → شهرين)، أبداً ليس للأعلى!'
                  : 'Golden Safety Rule: Always round FFI DOWN (2.4 → 2 mo), never upward!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1676} y={80} textAnchor="end" fill="#94A3B8" fontSize={19} fontWeight={600}>
                {lang === 'ar'
                  ? 'عندما تكون FFI صغيرة مقارنةً بـ MTBF تتطابق المعادلة الخطية والأسية الدقيقة بنسبة تفوق 99.9%.'
                  : 'When FFI is small relative to MTBF, linear and exact exponential models match closely.'}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </ScadaFrameV3>
  );
};
