import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

type ApKey = 'H' | 'M' | 'L';

function computeAP(s: number, o: number, d: number): ApKey {
  if (s >= 9) {
    if (o >= 4 || (o >= 2 && d >= 5)) return 'H';
    if (o >= 2 && d >= 2) return 'H';
    return d >= 5 ? 'M' : 'L';
  }
  if (s >= 7) {
    if (o >= 6) return 'H';
    if (o >= 4 && d >= 5) return 'H';
    if (o >= 4 || d >= 7) return 'M';
    return o >= 2 && d >= 5 ? 'M' : 'L';
  }
  if (s >= 4) {
    if (o >= 8) return 'H';
    if (o >= 6 && d >= 5) return 'M';
    if (o >= 4 && d >= 7) return 'M';
    return 'L';
  }
  return o >= 8 && d >= 7 ? 'M' : 'L';
}

const S_BANDS = [
  { val: 10, label: 'S = 9–10', sub: { ar: 'سلامة / قاتل', en: 'Fatal' } },
  { val: 8, label: 'S = 7–8', sub: { ar: 'توقف رئيسي', en: 'Major Halt' } },
  { val: 5, label: 'S = 4–6', sub: { ar: 'توقف جزئي', en: 'Partial' } },
  { val: 2, label: 'S = 1–3', sub: { ar: 'أثر بسيط', en: 'Minor' } },
];

const O_BANDS = [
  { val: 2, label: 'O = 1–3' },
  { val: 5, label: 'O = 4–5' },
  { val: 7, label: 'O = 6–7' },
  { val: 9, label: 'O = 8–10' },
];

const AP_COLORS: Record<ApKey, { fill: string; stroke: string; text: string }> = {
  H: { fill: '#FFE4E6', stroke: '#BE123C', text: '#881337' },
  M: { fill: '#FEF3C7', stroke: '#D97706', text: '#78350F' },
  L: { fill: '#D1FAE5', stroke: '#059669', text: '#064E3B' },
};

export const Ch04ActionPriorityAndFmeca: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const shiftBeat = resolveBeat(subBeats, 'apShift', durationInFrames, 0.08);
  const matrixBeat = resolveBeat(subBeats, 'apMatrix', durationInFrames, 0.25);
  const nitroBeat = resolveBeat(subBeats, 'nitroExample', durationInFrames, 0.45);
  const fmecaBeat = resolveBeat(subBeats, 'fmecaDiff', durationInFrames, 0.62);
  const cmBeat = resolveBeat(subBeats, 'cmWorked', durationInFrames, 0.79);

  // Detection tier animates across the chapter
  const dVal = frame >= nitroBeat ? 5 : frame >= matrixBeat + 300 ? 8 : 2;
  const shiftP = beatSpring(frame, shiftBeat, fps);
  const nitroP = beatSpring(frame, nitroBeat, fps);
  const fmecaP = beatSpring(frame, fmecaBeat, fps);
  const cmP = beatSpring(frame, cmBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch04Title}
      figureCode="FIG 2.2.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="AIAG-VDA (2019) AP • MIL-STD-1629A FMECA"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: matrixBeat + 40, scale: 1.022, x: 14, y: 0 },
          { frame: nitroBeat + 40, scale: 1.028, x: 18, y: 8 },
          { frame: fmecaBeat + 40, scale: 1.022, x: -16, y: 4 },
          { frame: cmBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 22px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <rect x={24} y={18} width={1752} height={844} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Top Header */}
            <SvgBiText lang={lang} x={1740} y={70} textAnchor="end" fill={EDITORIAL.ink} fontSize={32} fontWeight={800}>
              {lang === 'ar'
                ? 'معيار AIAG-VDA الحديث (أولوية AP) والفرق بين FMEA و FMECA'
                : 'Modern AIAG-VDA Action Priority (AP) & FMEA vs. FMECA'}
            </SvgBiText>
            <text x={58} y={66} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              AIAG-VDA (2019) • DETECTION D = {dVal}
            </text>
            <line x1={58} y1={92} x2={1740} y2={92} stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* LEFT COLUMN: INTERACTIVE S x O ACTION PRIORITY MATRIX */}
            <g opacity={shiftP} transform="translate(54, 118)">
              <rect x={0} y={0} width={920} height={508} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={0} y={0} width={920} height={58} rx={14} fill="#0F172A" />
              <SvgBiText lang={lang} x={890} y={38} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                {lang === 'ar'
                  ? 'مصفوفة أولوية الإجراء AP: الشدة أولاً ← الحدوث ← الكشف'
                  : 'Action Priority Matrix: S First → O → D'}
              </SvgBiText>
              <text x={28} y={37} fill="#38BDF8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                {`VIEW: D = ${dVal}`}
              </text>

              {/* Column headers */}
              {O_BANDS.map((o, j) => (
                <g key={o.label} transform={`translate(${196 + j * 172}, 78)`}>
                  <rect x={0} y={0} width={156} height={44} rx={8} fill="#E2E8F0" />
                  <text x={78} y={28} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    {o.label}
                  </text>
                </g>
              ))}

              {/* Matrix rows */}
              {S_BANDS.map((s, i) => (
                <g key={s.label} transform={`translate(28, ${136 + i * 86})`}>
                  <rect x={0} y={0} width={152} height={74} rx={8} fill="#E2E8F0" />
                  <text x={76} y={32} textAnchor="middle" fill="#0F172A" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    {s.label}
                  </text>
                  <SvgBiText lang={lang} x={76} y={58} textAnchor="middle" fill="#475569" fontSize={16} fontWeight={700}>
                    {t(lang, s.sub)}
                  </SvgBiText>

                  {O_BANDS.map((o, j) => {
                    const ap = computeAP(s.val, o.val, dVal);
                    const cellRpn = s.val * o.val * dVal;
                    const sty = AP_COLORS[ap];
                    return (
                      <g key={o.label} transform={`translate(${168 + j * 172}, 0)`}>
                        <rect x={0} y={0} width={156} height={74} rx={10} fill={sty.fill} stroke={sty.stroke} strokeWidth={2.5} />
                        <text x={78} y={35} textAnchor="middle" fill={sty.text} fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
                          {ap}
                        </text>
                        <text x={78} y={59} textAnchor="middle" fill={sty.text} fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                          {`RPN ${cellRpn}`}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ))}
            </g>

            {/* Bottom-Left: Petrochemical Nitrogen Purge vs Cover Latch */}
            <g opacity={nitroP} transform={`translate(54, ${652 + interpolate(nitroP, [0, 1], [16, 0])})`}>
              <rect x={0} y={0} width={920} height={184} rx={16} fill="#0F172A" stroke="#10B981" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={888} y={38} textAnchor="end" fill="#FBBF24" fontSize={21} fontWeight={800}>
                {lang === 'ar'
                  ? 'مثال مصنع البتروكيماويات (تطبيق AIAG-VDA AP):'
                  : 'Petrochemical Plant Comparison (AIAG-VDA AP):'}
              </SvgBiText>

              <g transform="translate(26, 58)">
                <rect x={0} y={0} width={422} height={106} rx={12} fill="#881337" stroke="#FB7185" strokeWidth={2} />
                <text x={20} y={36} fill="#FFE4E6" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                  S=9, O=3, D=4 → RPN 108
                </text>
                <SvgBiText lang={lang} x={402} y={76} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'حقن النيتروجين • AP = H' : 'N₂ Purge • AP = HIGH'}
                </SvgBiText>
              </g>
              <g transform="translate(472, 58)">
                <rect x={0} y={0} width={422} height={106} rx={12} fill="#1E293B" stroke="#10B981" strokeWidth={2} />
                <text x={20} y={36} fill="#A7F3D0" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                  S=3, O=9, D=5 → RPN 135
                </text>
                <SvgBiText lang={lang} x={402} y={76} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'قفل غطاء خارجي • AP = L/M' : 'Cover Latch • AP = L/M'}
                </SvgBiText>
              </g>
            </g>

            {/* RIGHT COLUMN: FMEA vs FMECA + WORKED Cm CALCULATION */}
            <g opacity={fmecaP} transform="translate(1006, 118)">
              <rect x={0} y={0} width={740} height={382} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={0} y={0} width={740} height={58} rx={14} fill="#7C3AED" />
              <SvgBiText lang={lang} x={712} y={38} textAnchor="end" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'FMEA النوعي مقابل FMECA الكمي (حرف C)' : 'Qualitative FMEA vs. Quantitative FMECA'}
              </SvgBiText>

              <foreignObject x={24} y={74} width={692} height={290}>
                <div
                  style={{
                    fontFamily: IBM_ARABIC,
                    direction: lang === 'ar' ? 'rtl' : 'ltr',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 16,
                    height: '100%',
                  }}
                >
                  <div style={{ backgroundColor: '#F0F9FF', border: '2px solid #0284C7', borderRadius: 12, padding: '16px 18px' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#0369A1', marginBottom: 10 }}>
                      {lang === 'ar' ? 'FMEA النوعي' : 'Qualitative FMEA'}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#334155', lineHeight: 1.65 }}>
                      {lang === 'ar'
                        ? '• توافق الفريق (1–10)\n• مؤشر RPN أو AP\n• المصانع العامة والأسمدة\n• سريع التأسيس والمراجعة'
                        : '• Team consensus (1–10)\n• RPN or AP priority\n• General plants & utilities\n• Fast workshop rollout'}
                    </div>
                  </div>
                  <div style={{ backgroundColor: '#F5F3FF', border: '2px solid #7C3AED', borderRadius: 12, padding: '16px 18px' }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: '#6D28D9', marginBottom: 10 }}>
                      {lang === 'ar' ? 'FMECA الكمي' : 'Quantitative FMECA'}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#334155', lineHeight: 1.65 }}>
                      {lang === 'ar'
                        ? '• بيانات أعطال فعلية (λp)\n• رقم الحرجية Cm\n• الطيران والنووي والنفط\n• معيار MIL-STD-1629A'
                        : '• Statistical failure rate (λp)\n• Criticality number Cm\n• Aviation, nuclear, offshore\n• MIL-STD-1629A standard'}
                    </div>
                  </div>
                </div>
              </foreignObject>
            </g>

            {/* Bottom-Right: Worked FMECA Equation Card */}
            <g opacity={cmP} transform={`translate(1006, ${526 + interpolate(cmP, [0, 1], [16, 0])})`}>
              <rect x={0} y={0} width={740} height={310} rx={16} fill="#0F172A" stroke="#7C3AED" strokeWidth={3} />
              <text x={370} y={48} textAnchor="middle" fill="#C4B5FD" fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
                Cm = β × α × λp × t
              </text>
              <line x1={32} y1={68} x2={708} y2={68} stroke="#334155" strokeWidth={1.5} />

              <SvgBiText lang={lang} x={704} y={108} textAnchor="end" fill="#F8FAFC" fontSize={22} fontWeight={800}>
                {lang === 'ar'
                  ? 'مثال محلول: محمل المضخة P-201 خلال سنة تشغيل'
                  : 'Worked Case: Pump P-201 Bearing (1 Year)'}
              </SvgBiText>
              <text x={370} y={160} textAnchor="middle" fill="#38BDF8" fontSize={22} fontWeight={700} fontFamily={IBM_MONO}>
                λp = 15×10⁻⁶ /hr • t = 8,000 hr • α = 0.60 • β = 0.80
              </text>

              <rect x={44} y={190} width={652} height={86} rx={12} fill="#1E1B4B" stroke="#A78BFA" strokeWidth={2.5} />
              <text x={370} y={244} textAnchor="middle" fill="#34D399" fontSize={29} fontWeight={800} fontFamily={IBM_MONO}>
                Cm = 0.80 × 0.60 × (15×10⁻⁶) × 8,000 = 0.0576
              </text>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
