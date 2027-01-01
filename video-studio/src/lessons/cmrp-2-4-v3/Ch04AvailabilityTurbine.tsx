import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { COMPRESSOR_SCENARIOS, LESSON_COPY } from './copy';

const METRIC_CHIPS = [
  { sym: 'MTBF', descAr: 'ساعات التشغيل ÷ الأعطال (للقابلة للإصلاح)', descEn: 'Operating hrs ÷ failures (repairable)', color: '#0284C7' },
  { sym: 'MTTF', descAr: 'للمكونات غير القابلة للإصلاح (لمبة/فيوز)', descEn: 'Non-repairable items (bulb/fuse)', color: '#7C3AED' },
  { sym: 'λ = 1/MTBF', descAr: 'معدل الأعطال (عطل/ساعة عند β = 1)', descEn: 'Failure rate (failures/hr at β = 1)', color: '#BE123C' },
  { sym: 'MTTR', descAr: 'الإصلاح الفعلي النشط (بلا انتظار)', descEn: 'Active wrench repair time only', color: '#0D9488' },
  { sym: 'Ai', descAr: 'MTBF ÷ (MTBF + MTTR) — التصميم المثالي', descEn: 'MTBF ÷ (MTBF + MTTR) — Inherent', color: '#16A34A' },
  { sym: 'Ao ≤ Ai', descAr: 'MTBM ÷ (MTBM + MDT) — الواقع الفعلي', descEn: 'MTBM ÷ (MTBM + MDT) — Operational', color: '#D97706' },
];

export const Ch04AvailabilityTurbine: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const metricsBeat = resolveBeat(subBeats, 'metrics', durationInFrames, 0.16);
  const turbineAiBeat = resolveBeat(subBeats, 'turbineAi', durationInFrames, 0.38);
  const turbineAoBeat = resolveBeat(subBeats, 'turbineAo', durationInFrames, 0.56);
  const duelBeat = resolveBeat(subBeats, 'leverDuel', durationInFrames, 0.74);
  const optionCBeat = resolveBeat(subBeats, 'optionC', durationInFrames, 0.90);

  const showAoDrop = frame >= turbineAoBeat;
  const aoDropP = beatProgress(frame, turbineAoBeat, 36);
  const duelP = beatSpring(frame, duelBeat, fps);
  const optCP = beatSpring(frame, optionCBeat, fps);

  const activeGtAvail = interpolate(aoDropP, [0, 1], [99.5, 97.8]);
  const gtStatusColor = activeGtAvail >= 98 ? '#10B981' : '#F59E0B';

  const barScale = (val: number) => Math.max(0, Math.min(100, (val - 90) * 10));

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch04Title}
      figureCode="FIG 2.4.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="GT-01 (6,000h / 3 FAILS) • C-301 (MTBF 500h / MTTR 25h)"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: turbineAiBeat, scale: 1.02, x: 0, y: -8 },
          { frame: duelBeat, scale: 1.02, x: 0, y: 14 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Band: 6 Golden Metrics Strip */}
            <g transform="translate(36, 14)">
              {METRIC_CHIPS.map((m, idx) => {
                const p = beatSpring(frame, metricsBeat + idx * 14, fps);
                const cx = idx * 290;
                return (
                  <g key={m.sym} opacity={Math.max(0.3, p)} transform={`translate(${cx}, 0)`}>
                    <rect x={0} y={0} width={278} height={96} rx={12} fill="#FFFFFF" stroke={m.color} strokeWidth={2.5} />
                    <rect x={0} y={0} width={278} height={10} rx={4} fill={m.color} />
                    <text x={139} y={42} textAnchor="middle" fill={m.color} fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                      {m.sym}
                    </text>
                    <SvgBiText lang={lang} x={139} y={76} textAnchor="middle" fill="#334155" fontSize={14} fontWeight={700}>
                      {lang === 'ar' ? m.descAr : m.descEn}
                    </SvgBiText>
                  </g>
                );
              })}
            </g>

            {/* Middle Band: Gas Turbine GT-01 Worked Case */}
            <g transform="translate(36, 134)">
              <rect x={0} y={0} width={1728} height={292} rx={18} fill="#0F172A" stroke={gtStatusColor} strokeWidth={3} />

              {/* Left: Clean Cutaway Gas Turbine Vector */}
              <g transform="translate(34, 48)">
                <text x={0} y={-14} fill="#38BDF8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                  {showAoDrop ? 'GT-01 // WITH ALDT = +35h DELAY' : 'GT-01 // PRE-KITTED IDEAL (Ai)'}
                </text>
                <ellipse cx={230} cy={190} rx={190} ry={12} fill="rgba(0,0,0,0.45)" />
                {/* Intake & Exhaust */}
                <path d="M 18 46 L 88 56 L 88 148 L 18 158 Z" fill="#334155" stroke="#64748B" strokeWidth={2} />
                <path d="M 380 54 L 444 38 L 444 166 L 380 150 Z" fill="#334155" stroke="#64748B" strokeWidth={2} />
                {/* Barrel Casing */}
                <path d="M 88 56 L 190 36 L 280 36 L 380 54 L 380 150 L 280 168 L 190 168 L 88 148 Z" fill="#1E293B" stroke="#94A3B8" strokeWidth={2} />
                {/* Cutaway Window */}
                <rect x={104} y={62} width={260} height={80} rx={6} fill="#090D14" stroke="#475569" strokeWidth={1.5} />
                {/* Rotor Shaft */}
                <rect x={64} y={95} width={340} height={14} rx={3} fill="#CBD5E1" />
                {/* Blades */}
                {[122, 148, 174, 290, 316, 342].map((bx) => (
                  <line
                    key={bx}
                    x1={bx}
                    y1={68}
                    x2={bx}
                    y2={136}
                    stroke={bx > 260 ? '#FBBF24' : '#38BDF8'}
                    strokeWidth={6}
                    strokeLinecap="round"
                  />
                ))}
                {/* Combustion Glow */}
                <ellipse cx={232} cy={102} rx={36} ry={28} fill="#F97316" opacity={showAoDrop ? 0.35 : 0.72} />
                {/* Status Beacon */}
                <circle cx={234} cy={36} r={10} fill={gtStatusColor} stroke="#FFFFFF" strokeWidth={2} />
              </g>

              {/* Center: Exact Calculation Readouts */}
              <g transform="translate(534, 42)">
                <SvgBiText lang={lang} x={730} y={24} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                  {lang === 'ar'
                    ? 'التوربينة الغازية GT-01: 6,000 ساعة تشغيل • 3 أعطال • 30 ساعة إصلاح فعلي'
                    : 'Gas Turbine GT-01: 6,000h runtime • 3 failures • 30h active repair'}
                </SvgBiText>

                {[
                  { label: 'MTBF', val: '2,000 h', sub: '6,000 ÷ 3', color: '#38BDF8' },
                  { label: 'λ RATE', val: '0.0005 /h', sub: '0.5 / 1,000h', color: '#A78BFA' },
                  { label: 'MTTR / MDT', val: showAoDrop ? '45 h (10+35)' : '10 h', sub: showAoDrop ? 'ALDT = +35h' : '30 ÷ 3 active', color: showAoDrop ? '#F59E0B' : '#34D399' },
                ].map((box, i) => (
                  <g key={box.label} transform={`translate(${i * 250}, 58)`}>
                    <rect x={0} y={0} width={232} height={106} rx={12} fill="#1E293B" stroke={box.color} strokeWidth={2} />
                    <text x={18} y={32} fill="#94A3B8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                      {box.label}
                    </text>
                    <text x={18} y={70} fill={box.color} fontSize={25} fontWeight={800} fontFamily={IBM_MONO}>
                      {box.val}
                    </text>
                    <text x={18} y={94} fill="#CBD5E1" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                      {box.sub}
                    </text>
                  </g>
                ))}

                <rect x={0} y={182} width={732} height={44} rx={8} fill="#171A21" stroke="#334155" strokeWidth={1.5} />
                <text x={366} y={211} textAnchor="middle" fill={gtStatusColor} fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                  {showAoDrop
                    ? 'Ao = 2,000 ÷ (2,000 + 45) = 97.80%  (BELOW 98% WORLD-CLASS!)'
                    : 'Ai = 2,000 ÷ (2,000 + 10) = 99.50%  (ABOVE 98% WORLD-CLASS)'}
                </text>
              </g>

              {/* Right: Live Availability Percentage Dial */}
              <g transform="translate(1522, 146)">
                <circle cx={0} cy={0} r={96} fill="#1E293B" stroke={gtStatusColor} strokeWidth={8} />
                <text x={0} y={-24} textAnchor="middle" fill="#94A3B8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  {showAoDrop ? 'Ao REALITY' : 'Ai INHERENT'}
                </text>
                <text x={0} y={24} textAnchor="middle" fill={gtStatusColor} fontSize={40} fontWeight={800} fontFamily={IBM_MONO}>
                  {`${activeGtAvail.toFixed(2)}%`}
                </text>
                <text x={0} y={56} textAnchor="middle" fill={gtStatusColor} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  {activeGtAvail >= 98 ? 'WORLD-CLASS' : 'BELOW 98%'}
                </text>
              </g>
            </g>

            {/* Bottom Band: Air Compressor C-301 Lever Duel (90% .. 100% Zoomed Scale) */}
            <g opacity={Math.max(0.25, duelP)} transform="translate(36, 452)">
              <rect x={0} y={0} width={1728} height={408} rx={18} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2.5} />
              <text x={32} y={40} fill={EDITORIAL.brandBlue} fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                COMPRESSOR C-301 LEVER DUEL // ZOOMED SCALE 90% → 100%
              </text>
              <SvgBiText lang={lang} x={1696} y={42} textAnchor="end" fill={EDITORIAL.ink} fontSize={26} fontWeight={800}>
                {lang === 'ar'
                  ? 'أيهما يرفع الإتاحة أسرع — زيادة MTBF أم خفض MTTR؟'
                  : 'Which lever raises availability faster — MTBF or MTTR?'}
              </SvgBiText>

              {/* 98% World-Class Vertical Reference Line across bars */}
              {(() => {
                const trackX = 430;
                const trackW = 1020;
                const wcX = trackX + (barScale(98) / 100) * trackW;
                return (
                  <g>
                    <line x1={wcX} y1={68} x2={wcX} y2={366} stroke="#16A34A" strokeWidth={3} strokeDasharray="8 5" />
                    <text x={wcX} y={62} textAnchor="middle" fill="#16A34A" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                      WORLD-CLASS 98%
                    </text>

                    {[90, 92, 94, 96, 98, 100].map((tick) => (
                      <text
                        key={tick}
                        x={trackX + ((tick - 90) / 10) * trackW}
                        y={390}
                        textAnchor="middle"
                        fill="#64748B"
                        fontSize={14}
                        fontWeight={700}
                        fontFamily={IBM_MONO}
                      >
                        {`${tick}%`}
                      </text>
                    ))}

                    {COMPRESSOR_SCENARIOS.map((sc, idx) => {
                      const ry = 82 + idx * 72;
                      const isDual = sc.key === 'dual';
                      const aiW = (barScale(sc.ai) / 100) * trackW;
                      const aoW = (barScale(sc.ao) / 100) * trackW;
                      const rowOpacity = isDual ? Math.max(0.28, optCP) : 1;

                      return (
                        <g key={sc.key} opacity={rowOpacity} transform={`translate(0, ${ry})`}>
                          {/* Scenario Label */}
                          <SvgBiText lang={lang} x={410} y={24} textAnchor="end" fill="#0F172A" fontSize={20} fontWeight={800}>
                            {t(lang, sc.label)}
                          </SvgBiText>
                          <text x={410} y={48} textAnchor="end" fill="#64748B" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                            {`MTBF ${sc.mtbf}h • MTTR ${sc.mttr}h • ALDT ${sc.aldt}h`}
                          </text>

                          {/* Recessed Bar Track */}
                          <rect x={trackX} y={6} width={trackW} height={44} rx={8} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={1.5} />

                          {/* Ai Bar */}
                          <rect x={trackX} y={6} width={aiW} height={24} rx={6} fill={sc.color} />
                          {/* Ao Bar */}
                          <rect x={trackX} y={32} width={aoW} height={18} rx={4} fill="#64748B" opacity={0.85} />

                          {/* Numeric Readout */}
                          <text x={1470} y={25} fill={sc.color} fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                            {`Ai ${sc.ai.toFixed(2)}%`}
                          </text>
                          <text x={1470} y={48} fill="#475569" fontSize={16} fontWeight={700} fontFamily={IBM_MONO}>
                            {`Ao ${sc.ao.toFixed(2)}%`}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })()}
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
