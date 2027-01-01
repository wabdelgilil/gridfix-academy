import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, SEVEN_QUESTIONS_P201 } from './copy';

export const Ch02SevenQuestionsMatrix: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const gateBeat = resolveBeat(subBeats, 'standardGate', durationInFrames, 0.08);
  const q12Beat = resolveBeat(subBeats, 'q1q2', durationInFrames, 0.24);
  const q34Beat = resolveBeat(subBeats, 'q3q4', durationInFrames, 0.44);
  const q5Beat = resolveBeat(subBeats, 'q5', durationInFrames, 0.62);
  const q67Beat = resolveBeat(subBeats, 'q6q7', durationInFrames, 0.78);

  const rowReveals = [q12Beat, q12Beat + 120, q34Beat, q34Beat + 120, q5Beat, q67Beat, q67Beat + 120];
  const gateP = beatSpring(frame, gateBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch02Title}
      figureCode="FIG 2.3.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="SAE JA1011 • PUMP P-201 CASE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: q12Beat, scale: 1.01, x: 0, y: 6 },
          { frame: q5Beat, scale: 1.015, x: 0, y: -8 },
          { frame: q67Beat, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Engineering Asset Strip: Boiler Feed Pump P-201 */}
            <g opacity={gateP}>
              <rect x={44} y={18} width={1712} height={138} rx={16} fill="#0F172A" stroke="#1482DB" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1720} y={64} textAnchor="end" fill="#FFFFFF" fontSize={28} fontWeight={800}>
                {lang === 'ar'
                  ? 'التطبيق الرقمي الكامل على مضخة تغذية الغلاية P-201'
                  : 'Complete Quantitative Walkthrough: Boiler Feed Pump P-201'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1720} y={106} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={600}>
                {lang === 'ar'
                  ? 'التدفق 150 م³/ساعة  •  الضغط 12 بار  •  الحرارة 105°C  •  التشغيل المستمر 24 ساعة'
                  : 'Flow 150 m³/h  •  Pressure 12 bar  •  Temp 105°C  •  Continuous 24/7 Duty'}
              </SvgBiText>

              {/* Schematic Pump Tag Diagram on Left */}
              <g transform="translate(90, 44)">
                <rect x={0} y={24} width={120} height={60} rx={8} fill="#1E293B" stroke="#38BDF8" strokeWidth={2} />
                <text x={60} y={61} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  MOTOR
                </text>
                <line x1={120} y1={54} x2={182} y2={54} stroke="#CBD5E1" strokeWidth={7} />
                <circle cx={152} cy={54} r={10} fill="#D97706" />
                <circle cx={216} cy={54} r={34} fill="#0F766E" stroke="#34D399" strokeWidth={2.5} />
                <text x={216} y={60} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                  P-201
                </text>
                <line x1={216} y1={20} x2={216} y2={2} stroke="#38BDF8" strokeWidth={5} />
                <rect x={282} y={16} width={132} height={30} rx={6} fill="#7F1D1D" stroke="#F87171" strokeWidth={1.5} />
                <text x={348} y={36} textAnchor="middle" fill="#FECACA" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                  PSH-201 (H)
                </text>
                <rect x={282} y={58} width={132} height={30} rx={6} fill="#1E293B" stroke="#FBBF24" strokeWidth={1.5} />
                <text x={348} y={78} textAnchor="middle" fill="#FDE68A" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                  BRG 6312 (O)
                </text>
              </g>
            </g>

            {/* 7 Sequential SAE JA1011 Matrix Rows */}
            {SEVEN_QUESTIONS_P201.map((item, idx) => {
              const p = beatSpring(frame, rowReveals[idx], fps);
              const y = 174 + idx * 88;
              return (
                <g
                  key={item.num}
                  opacity={Math.max(0.18, p)}
                  transform={`translate(${interpolate(p, [0, 1], [24, 0])}, ${y})`}
                >
                  <rect x={44} y={0} width={1712} height={76} rx={12} fill="#FFFFFF" stroke={item.color} strokeWidth={p > 0.5 ? 2.5 : 1.4} />
                  <rect x={44} y={0} width={12} height={76} rx={4} fill={item.color} />

                  {/* Metric Chip on Left */}
                  <rect x={76} y={16} width={220} height={44} rx={8} fill="#0F172A" />
                  <text x={186} y={44} textAnchor="middle" fill="#38BDF8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    {item.metric}
                  </text>

                  {/* Link Tag */}
                  <rect x={312} y={20} width={164} height={36} rx={8} fill={`${item.color}1A`} stroke={item.color} strokeWidth={1.2} />
                  <text x={394} y={43} textAnchor="middle" fill={item.color} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                    {item.tag}
                  </text>

                  {/* Answer Text (Center-Right) */}
                  <SvgBiText lang={lang} x={1326} y={46} textAnchor="end" fill="#334155" fontSize={21} fontWeight={700}>
                    {t(lang, item.answer)}
                  </SvgBiText>

                  {/* Title */}
                  <SvgBiText lang={lang} x={1650} y={46} textAnchor="end" fill="#0F172A" fontSize={22} fontWeight={800}>
                    {t(lang, item.title)}
                  </SvgBiText>

                  {/* Q Number Badge on Far Right */}
                  <rect x={1670} y={12} width={68} height={52} rx={10} fill={item.color} />
                  <text x={1704} y={46} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                    {item.num}
                  </text>

                  {/* Vertical Sequence Connector */}
                  {idx < 6 && (
                    <line x1={1704} y1={76} x2={1704} y2={88} stroke={EDITORIAL.rule} strokeWidth={3} />
                  )}
                </g>
              );
            })}

            {/* Bottom Strict Standard Verdict */}
            <g opacity={gateP}>
              <rect x={44} y={800} width={1712} height={64} rx={12} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.5} />
              <rect x={68} y={814} width={212} height={36} rx={8} fill="#BE123C" />
              <text x={174} y={838} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                SAE JA1011 RULE
              </text>
              <SvgBiText lang={lang} x={1726} y={840} textAnchor="end" fill="#881337" fontSize={23} fontWeight={800}>
                {lang === 'ar'
                  ? 'أي دراسة تبدأ بقوائم التزييت أو تتخطى سؤالاً واحداً أو تعكس الترتيب → لا تُعتمد كدراسة RCM!'
                  : 'Skip any question or reorder the sequence → NOT a compliant RCM study under SAE JA1011!'}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
