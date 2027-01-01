import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_MONO, SCADA } from '../../design/tokens';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import { ScadaFrameV3 } from '../../v3/ScadaFrameV3';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, REDUNDANCY_CASES } from './copy';

export const Ch05ScadaRedundancyLab: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const inputsBeat = resolveBeat(subBeats, 'inputs', durationInFrames, 0.08);
  const soloBeat = resolveBeat(subBeats, 'soloCase', durationInFrames, 0.28);
  const onePlusBeat = resolveBeat(subBeats, 'onePlusOne', durationInFrames, 0.52);
  const nPlusBeat = resolveBeat(subBeats, 'nPlusOne', durationInFrames, 0.78);

  const inputsP = beatSpring(frame, inputsBeat, fps);
  const caseBeats = [soloBeat, onePlusBeat, nPlusBeat];
  const savingsP = beatProgress(frame, onePlusBeat + 28, 42);
  const downtimeBars = [1.0, 0.05, 0.145];

  return (
    <ScadaFrameV3
      lang={lang}
      title={LESSON_COPY.ch05Title}
      unitCode="UNIT: LAB-REDUNDANCY"
      statusLabel="LIVE MATH SIM"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 05 / 07"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: soloBeat + 40, scale: 1.02, x: 18, y: 0 },
          { frame: onePlusBeat + 40, scale: 1.025, x: 0, y: -6 },
          { frame: nPlusBeat + 40, scale: 1.02, x: -18, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Given Parameters Strip */}
            <g opacity={inputsP}>
              <rect x={24} y={16} width={1752} height={96} rx={14} fill="#171A21" stroke="#334155" strokeWidth={2} />
              {[
                { label: lang === 'ar' ? 'ساعات التشغيل السنوية' : 'Annual Hours', val: '8,760 hrs/yr', col: '#38BDF8', x: 56 },
                { label: lang === 'ar' ? 'تكلفة ساعة التوقف' : 'Downtime Cost', val: '$2,500 / hr', col: '#FBBF24', x: 506 },
                { label: lang === 'ar' ? 'إتاحة المضخة الواحدة' : 'Pump Availability', val: 'A = 95.0%', col: '#34D399', x: 956 },
                { label: lang === 'ar' ? 'احتمال العطل الفردي' : 'Unavailability (q)', val: 'q = 0.05', col: '#FB7185', x: 1386 },
              ].map((m) => (
                <g key={m.val} transform={`translate(${m.x}, 32)`}>
                  <SvgBiText lang={lang} x={340} y={24} textAnchor="end" fill="#94A3B8" fontSize={18} fontWeight={700}>
                    {m.label}
                  </SvgBiText>
                  <text x={340} y={62} textAnchor="end" fill={m.col} fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
                    {m.val}
                  </text>
                </g>
              ))}
            </g>

            {/* Three Side-by-Side SCADA Case Columns */}
            {REDUNDANCY_CASES.map((cs, idx) => {
              const p = beatSpring(frame, caseBeats[idx], fps);
              const grow = beatProgress(frame, caseBeats[idx] + 12, 36);
              const x = 24 + idx * 592;
              return (
                <g
                  key={cs.id}
                  opacity={p}
                  transform={`translate(${x}, ${142 + interpolate(p, [0, 1], [24, 0])})`}
                >
                  <rect x={0} y={0} width={568} height={572} rx={16} fill="#171A21" stroke={cs.accent} strokeWidth={3} />
                  <rect x={0} y={0} width={568} height={64} rx={12} fill="#0F172A" />
                  <text x={24} y={40} fill={cs.accent} fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                    {cs.code}
                  </text>
                  <rect x={410} y={14} width={136} height={36} rx={8} fill={cs.accent} />
                  <text x={478} y={38} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    {cs.tier}
                  </text>

                  <SvgBiText lang={lang} x={540} y={108} textAnchor="end" fill="#F8FAFC" fontSize={26} fontWeight={800}>
                    {t(lang, cs.label)}
                  </SvgBiText>

                  {/* Formula Pill */}
                  <rect x={28} y={132} width={512} height={56} rx={10} fill="#0B0E14" stroke="#334155" strokeWidth={1.5} />
                  <text x={284} y={168} textAnchor="middle" fill={cs.accent} fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                    {cs.formula}
                  </text>

                  {/* Big Availability Readout */}
                  <text x={284} y={266} textAnchor="middle" fill="#FFFFFF" fontSize={64} fontWeight={800} fontFamily={IBM_MONO}>
                    {cs.availability}
                  </text>
                  <SvgBiText lang={lang} x={284} y={302} textAnchor="middle" fill="#94A3B8" fontSize={20} fontWeight={700}>
                    {lang === 'ar' ? 'إتاحة المنظومة السنوية' : 'System Availability'}
                  </SvgBiText>

                  {/* Downtime Hours Bar */}
                  <g transform="translate(36, 336)">
                    <SvgBiText lang={lang} x={496} y={22} textAnchor="end" fill="#CBD5E1" fontSize={19} fontWeight={700}>
                      {lang === 'ar' ? 'ساعات التوقف المتوقعة سنوياً' : 'Expected Downtime / yr'}
                    </SvgBiText>
                    <text x={0} y={22} fill={cs.accent} fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                      {cs.downtimeHrs}
                    </text>
                    <rect x={0} y={38} width={496} height={24} rx={8} fill="#0B0E14" />
                    <rect x={0} y={38} width={Math.max(12, 496 * downtimeBars[idx] * grow)} height={24} rx={8} fill={cs.accent} />
                  </g>

                  {/* Annual Financial Loss */}
                  <rect x={36} y={428} width={496} height={84} rx={12} fill="#0B0E14" stroke={cs.accent} strokeWidth={1.8} />
                  <SvgBiText lang={lang} x={494} y={462} textAnchor="end" fill="#94A3B8" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'الخسارة السنوية المتوقعة:' : 'Expected Annual Loss:'}
                  </SvgBiText>
                  <text x={64} y={488} fill={cs.accent} fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                    {cs.annualLoss}
                  </text>

                  <SvgBiText lang={lang} x={284} y={548} textAnchor="middle" fill="#E2E8F0" fontSize={20} fontWeight={700}>
                    {t(lang, cs.note)}
                  </SvgBiText>
                </g>
              );
            })}

            {/* Bottom Annual Savings Highlight Banner */}
            <g opacity={savingsP}>
              <rect x={24} y={744} width={1752} height={112} rx={16} fill="#064E3B" stroke="#10B981" strokeWidth={3} />
              <text x={68} y={814} fill="#34D399" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
                SAVED: $1,040,250 / YR
              </text>
              <SvgBiText lang={lang} x={1736} y={794} textAnchor="end" fill="#FFFFFF" fontSize={28} fontWeight={800}>
                {lang === 'ar'
                  ? 'نتيجة إضافة مضخة احتياطية واحدة (1+1): انخفض التوقف 20 ضعفاً!'
                  : 'Adding ONE 1+1 Standby Pump Cuts Expected Downtime by 20×!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1736} y={834} textAnchor="end" fill="#A7F3D0" fontSize={22} fontWeight={700}>
                {lang === 'ar'
                  ? 'من 438 ساعة إلى 21.9 ساعة فقط سنوياً — وهبطت المضخة من فئة A إلى فئة B!'
                  : 'From 438.0 hrs down to just 21.9 hrs/yr — dropping tier from A to B!'}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </ScadaFrameV3>
  );
};
