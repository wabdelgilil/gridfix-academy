import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import { ScadaFrameV3 } from '../../v3/ScadaFrameV3';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, PUMP_P201_ROWS, RISK_REDUCTION_STAGES } from './copy';

export const Ch05ScadaBoilerAndRiskLab: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const tableBeat = resolveBeat(subBeats, 'pumpTable', durationInFrames, 0.10);
  const boilerBeat = resolveBeat(subBeats, 'boilerGauge', durationInFrames, 0.30);
  const baseBeat = resolveBeat(subBeats, 'stageBaseline', durationInFrames, 0.48);
  const detectBeat = resolveBeat(subBeats, 'stageDetect', durationInFrames, 0.62);
  const occurBeat = resolveBeat(subBeats, 'stageOccur', durationInFrames, 0.76);
  const redesignBeat = resolveBeat(subBeats, 'stageRedesign', durationInFrames, 0.89);

  // Active stage on Risk-Reduction Hierarchy
  const activeStageIdx =
    frame >= redesignBeat ? 3 : frame >= occurBeat ? 2 : frame >= detectBeat ? 1 : 0;
  const activeStage = RISK_REDUCTION_STAGES[activeStageIdx];

  // Boiler pressure gauge animates past MAWP 20 bar
  const pressureP = interpolate(frame, [boilerBeat, boilerBeat + 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boilerBar = Math.round(14 + pressureP * 8);
  const overMAWP = boilerBar > 20;
  const gaugeAngle = -115 + ((boilerBar - 10) / 14) * 230;

  const baseP = beatSpring(frame, baseBeat, fps);
  const tableP = beatSpring(frame, tableBeat, fps);

  return (
    <ScadaFrameV3
      lang={lang}
      title={LESSON_COPY.ch05Title}
      unitCode="UNIT: BLR-P201"
      statusLabel={overMAWP && activeStageIdx < 3 ? 'OVERPRESSURE ALARM' : 'CONTAINED'}
      statusColor={activeStageIdx === 3 ? SCADA.emerald : overMAWP ? '#F43F5E' : SCADA.amber}
      sheetLabel="SHEET 05 / 07"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: boilerBeat + 30, scale: 1.022, x: -16, y: -4 },
          { frame: baseBeat + 20, scale: 1.0, x: 0, y: 0 },
          { frame: detectBeat + 30, scale: 1.02, x: 10, y: 8 },
          { frame: redesignBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 20px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* TOP LEFT: PUMP P-201 FMEA WORKSHEET TABLE */}
            <g opacity={tableP} transform="translate(26, 20)">
              <rect x={0} y={0} width={1188} height={418} rx={14} fill="#171A21" stroke={SCADA.border} strokeWidth={2} />
              <rect x={0} y={0} width={1188} height={54} rx={12} fill="#0F172A" />
              <text x={24} y={35} fill={SCADA.amber} fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                FMEA WORKSHEET // P-201 (18.5 bar)
              </text>
              <SvgBiText lang={lang} x={1164} y={35} textAnchor="end" fill="#F8FAFC" fontSize={21} fontWeight={800}>
                {lang === 'ar'
                  ? 'جدول FMEA محلول لمضخة تغذية الغلاية P-201'
                  : 'Worked FMEA Table for Boiler Feed Pump P-201'}
              </SvgBiText>

              {/* Table Header Strip */}
              <g transform="translate(18, 66)">
                <rect x={0} y={0} width={1152} height={40} rx={6} fill="#1E293B" />
                <text x={44} y={26} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  AP
                </text>
                <text x={116} y={26} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  RPN
                </text>
                <text x={218} y={26} textAnchor="middle" fill="#94A3B8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  S / O / D
                </text>
                <SvgBiText lang={lang} x={580} y={26} textAnchor="middle" fill="#94A3B8" fontSize={15} fontWeight={800}>
                  {lang === 'ar' ? 'الإجراء الهندسي المعتمد' : 'Engineering Action'}
                </SvgBiText>
                <SvgBiText lang={lang} x={854} y={26} textAnchor="middle" fill="#94A3B8" fontSize={15} fontWeight={800}>
                  {lang === 'ar' ? 'نمط الفشل' : 'Failure Mode'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1130} y={26} textAnchor="end" fill="#94A3B8" fontSize={15} fontWeight={800}>
                  {lang === 'ar' ? 'المكون' : 'Component'}
                </SvgBiText>
              </g>

              {/* Data Rows */}
              {PUMP_P201_ROWS.map((row, idx) => {
                const isGasket = idx === 3;
                return (
                  <g key={idx} transform={`translate(18, ${116 + idx * 72})`}>
                    <rect
                      x={0}
                      y={0}
                      width={1152}
                      height={62}
                      rx={8}
                      fill={isGasket ? '#064E3B33' : '#0F172A'}
                      stroke={row.accent}
                      strokeWidth={idx === 0 || isGasket ? 2.2 : 1.2}
                    />
                    <rect x={12} y={12} width={64} height={38} rx={6} fill={row.accent} />
                    <text x={44} y={37} textAnchor="middle" fill="#0F172A" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                      {row.ap}
                    </text>
                    <text x={116} y={38} textAnchor="middle" fill={isGasket ? '#34D399' : '#F8FAFC'} fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                      {row.rpn}
                    </text>
                    <text x={218} y={37} textAnchor="middle" fill="#CBD5E1" fontSize={16} fontWeight={700} fontFamily={IBM_MONO}>
                      {`${row.s}×${row.o}×${row.d}`}
                    </text>
                    <SvgBiText lang={lang} x={580} y={38} textAnchor="middle" fill="#E2E8F0" fontSize={17} fontWeight={600}>
                      {t(lang, row.action)}
                    </SvgBiText>
                    <SvgBiText lang={lang} x={854} y={38} textAnchor="middle" fill={row.accent} fontSize={17} fontWeight={700}>
                      {t(lang, row.mode)}
                    </SvgBiText>
                    <SvgBiText lang={lang} x={1130} y={38} textAnchor="end" fill="#FFFFFF" fontSize={19} fontWeight={800}>
                      {t(lang, row.component)}
                    </SvgBiText>
                  </g>
                );
              })}
            </g>

            {/* TOP RIGHT: BOILER PRESSURE GAUGE & PSV STATUS */}
            <g transform="translate(1240, 20)">
              <rect x={0} y={0} width={534} height={418} rx={14} fill="#171A21" stroke={overMAWP ? '#F43F5E' : SCADA.border} strokeWidth={2.5} />
              <text x={267} y={38} textAnchor="middle" fill={overMAWP ? '#FB7185' : '#38BDF8'} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                BOILER PSV • MAWP: 20 bar
              </text>

              {/* Analog Gauge */}
              <circle cx={267} cy={190} r={116} fill="#334155" stroke="#64748B" strokeWidth={4} />
              <circle cx={267} cy={190} r={100} fill="#0F172A" />
              <path d="M 192 238 A 90 90 0 1 1 342 238" fill="none" stroke="#1E293B" strokeWidth={14} strokeLinecap="round" />
              <path d="M 320 116 A 90 90 0 0 1 342 238" fill="none" stroke="#F43F5E" strokeWidth={14} strokeLinecap="round" />
              <g transform={`rotate(${gaugeAngle.toFixed(1)} 267 190)`}>
                <line x1={267} y1={202} x2={267} y2={112} stroke="#F8FAFC" strokeWidth={5.5} strokeLinecap="round" />
              </g>
              <circle cx={267} cy={190} r={12} fill="#EAB308" />
              <text x={267} y={248} textAnchor="middle" fill={overMAWP ? '#FB7185' : '#34D399'} fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                {boilerBar} bar
              </text>

              {/* Status Badge */}
              <rect x={38} y={330} width={458} height={62} rx={10} fill={overMAWP ? '#881337' : '#064E3B'} stroke={overMAWP ? '#FB7185' : '#10B981'} strokeWidth={2} />
              <SvgBiText lang={lang} x={267} y={369} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                {overMAWP
                  ? lang === 'ar' ? 'تجاوز 20 بار — الصمام ملتصق بالترسبات!' : 'OVER 20 BAR — PSV SEIZED!'
                  : lang === 'ar' ? 'داخل نطاق التشغيل الآمن' : 'WITHIN SAFE MAWP RANGE'}
              </SvgBiText>
            </g>

            {/* BOTTOM: RISK REDUCTION HIERARCHY STEPPER LAB */}
            <g opacity={Math.max(0.25, baseP)} transform="translate(26, 464)">
              <rect x={0} y={0} width={1748} height={396} rx={14} fill="#171A21" stroke={activeStage.color} strokeWidth={2.5} />
              <rect x={0} y={0} width={1748} height={58} rx={12} fill="#0F172A" />
              <text x={28} y={37} fill={activeStage.color} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                HIERARCHY OF CONTROLS // MECHANICAL SEAL (S = 9 → 3)
              </text>
              <SvgBiText lang={lang} x={1720} y={37} textAnchor="end" fill="#FFFFFF" fontSize={23} fontWeight={800}>
                {lang === 'ar'
                  ? 'الترتيب الهرمي لخفض المخاطر: إعادة التصميم (S) ← منع الحدوث (O) ← الكشف (D)'
                  : 'Risk-Reduction Hierarchy: Redesign (S) → Occurrence (O) → Detection (D)'}
              </SvgBiText>

              {/* 4 Stage Cards */}
              {RISK_REDUCTION_STAGES.map((st, idx) => {
                const isActive = idx === activeStageIdx;
                const barWidth = Math.max(18, (st.rpn / 504) * 340);

                return (
                  <g key={st.key} transform={`translate(${28 + idx * 428}, 84)`}>
                    <rect
                      x={0}
                      y={0}
                      width={408}
                      height={284}
                      rx={14}
                      fill={isActive ? '#0F172A' : '#111317'}
                      stroke={st.color}
                      strokeWidth={isActive ? 4 : 1.5}
                      opacity={idx <= activeStageIdx ? 1 : 0.4}
                    />
                    <rect x={0} y={0} width={408} height={46} rx={12} fill={st.color} opacity={isActive ? 1 : 0.72} />
                    <text x={20} y={30} fill="#0F172A" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                      {st.rank}
                    </text>
                    <SvgBiText lang={lang} x={388} y={30} textAnchor="end" fill="#0F172A" fontSize={19} fontWeight={800}>
                      {t(lang, st.label)}
                    </SvgBiText>

                    {/* S O D Values */}
                    <text x={204} y={92} textAnchor="middle" fill="#F8FAFC" fontSize={25} fontWeight={800} fontFamily={IBM_MONO}>
                      {`S=${st.s}  O=${st.o}  D=${st.d}`}
                    </text>

                    {/* RPN Progress Bar */}
                    <rect x={34} y={114} width={340} height={18} rx={9} fill="#1E293B" />
                    <rect x={34} y={114} width={barWidth} height={18} rx={9} fill={st.color} />

                    <text x={204} y={172} textAnchor="middle" fill={st.color} fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                      {`RPN ${st.rpn} • AP:${st.ap}`}
                    </text>

                    <foreignObject x={22} y={190} width={364} height={82}>
                      <div
                        style={{
                          fontFamily: IBM_ARABIC,
                          direction: lang === 'ar' ? 'rtl' : 'ltr',
                          textAlign: 'center',
                          fontSize: 17,
                          fontWeight: 700,
                          color: '#CBD5E1',
                          lineHeight: 1.45,
                        }}
                      >
                        <div style={{ color: '#FFFFFF', marginBottom: 4 }}>{t(lang, st.action)}</div>
                        <div style={{ color: st.color }}>{t(lang, st.verdict)}</div>
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </CameraRig>
    </ScadaFrameV3>
  );
};
