import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, RPN_FLAWS } from './copy';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export const Ch03RpnAndTrapDial: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const sodBeat = resolveBeat(subBeats, 'sodFormula', durationInFrames, 0.08);
  const detBeat = resolveBeat(subBeats, 'detReverse', durationInFrames, 0.25);
  const equalBeat = resolveBeat(subBeats, 'equalTrap', durationInFrames, 0.42);
  const boilerBeat = resolveBeat(subBeats, 'boilerVsLeak', durationInFrames, 0.62);
  const flawsBeat = resolveBeat(subBeats, 'fourFlaws', durationInFrames, 0.80);

  // Switch displayed dial preset smoothly across subBeats
  const isBoilerStage = frame >= boilerBeat;
  const isEqualStage = frame >= equalBeat && !isBoilerStage;

  const sVal = isBoilerStage ? 10 : isEqualStage ? 10 : 8;
  const oVal = isBoilerStage ? 2 : isEqualStage ? 1 : 6;
  const dVal = isBoilerStage ? 3 : isEqualStage ? 2 : 3;
  const rpnVal = sVal * oVal * dVal;

  const sAngle = -125 + ((sVal - 1) / 9) * 250;
  const oAngle = -125 + ((oVal - 1) / 9) * 250;
  const dAngle = -125 + ((dVal - 1) / 9) * 250;

  // Balance beam tilts strongly toward true hazard on lethal PSV
  const tiltDeg = isBoilerStage ? 11 : isEqualStage ? 12 : -2;
  const detP = beatSpring(frame, detBeat, fps);
  const flawsP = beatSpring(frame, flawsBeat, fps);
  const trapStampP = beatSpring(frame, equalBeat + 24, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const eqP = beatSpring(frame, sodBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch03Title}
      figureCode="FIG 2.2.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="RPN = S × O × D • EQUAL-SCORE TRAP"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: detBeat + 30, scale: 1.025, x: -16, y: -4 },
          { frame: equalBeat + 40, scale: 1.03, x: 14, y: 6 },
          { frame: boilerBeat + 30, scale: 1.025, x: 0, y: 4 },
          { frame: flawsBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 22px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <rect x={24} y={18} width={1752} height={844} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Top Formula Banner */}
            <g opacity={eqP}>
              <rect x={54} y={40} width={1692} height={92} rx={14} fill="#0F172A" />
              <text x={420} y={96} textAnchor="middle" fill="#38BDF8" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                RPN = S × O × D  (1 → 1,000)
              </text>
              <line x1={770} y1={58} x2={770} y2={114} stroke="#334155" strokeWidth={2} />
              <SvgBiText lang={lang} x={1706} y={80} textAnchor="end" fill="#F8FAFC" fontSize={24} fontWeight={800}>
                {lang === 'ar'
                  ? 'كل معيار يُقيَّم من 1 إلى 10 — ثم نضرب الثلاثة معاً'
                  : 'Each factor scores 1 to 10 — then multiply all three'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1706} y={114} textAnchor="end" fill="#FBBF24" fontSize={20} fontWeight={700}>
                {lang === 'ar'
                  ? 'تنبيه امتحاني: اتجاه الكشف (D) معكوس — 1 ممتاز، و10 مخفي تماماً!'
                  : 'Exam alert: Detection (D) is reversed — 1 is best, 10 is blind!'}
              </SvgBiText>
            </g>

            {/* LEFT PANEL: 3 ANALOG DIALS + PHYSICAL BALANCE BEAM */}
            <g transform="translate(54, 158)">
              <rect x={0} y={0} width={960} height={512} rx={16} fill="#F1EFE8" stroke={EDITORIAL.rule} strokeWidth={2} />

              {/* 3 Analog Dials */}
              {[
                { cx: 185, label: 'SEVERITY (S)', val: sVal, angle: sAngle, color: sVal >= 9 ? '#F43F5E' : '#FB923C' },
                { cx: 480, label: 'OCCURRENCE (O)', val: oVal, angle: oAngle, color: oVal >= 7 ? '#F59E0B' : '#2DD4BF' },
                { cx: 775, label: 'DETECTION (D)', val: dVal, angle: dAngle, color: dVal >= 8 ? '#C084FC' : '#34D399' },
              ].map((dial) => (
                <g key={dial.label}>
                  <circle cx={dial.cx} cy={118} r={74} fill="#CBD5E1" stroke="#334155" strokeWidth={3} />
                  <circle cx={dial.cx} cy={118} r={62} fill="#0F172A" />
                  <path
                    d={describeArc(dial.cx, 118, 48, -125, 125)}
                    fill="none"
                    stroke="#334155"
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                  <path
                    d={describeArc(dial.cx, 118, 48, -125, dial.angle)}
                    fill="none"
                    stroke={dial.color}
                    strokeWidth={9}
                    strokeLinecap="round"
                  />
                  <g transform={`rotate(${dial.angle.toFixed(1)} ${dial.cx} 118)`}>
                    <line x1={dial.cx} y1={126} x2={dial.cx} y2={78} stroke="#F8FAFC" strokeWidth={4} strokeLinecap="round" />
                  </g>
                  <circle cx={dial.cx} cy={118} r={8} fill="#EAB308" stroke="#0F172A" strokeWidth={1.5} />
                  <text x={dial.cx} y={160} textAnchor="middle" fill={dial.color} fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                    {dial.val}/10
                  </text>
                  <text x={dial.cx} y={214} textAnchor="middle" fill="#1E293B" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                    {dial.label}
                  </text>
                </g>
              ))}

              {/* Reverse D Callout Badge */}
              <g opacity={detP}>
                <rect x={630} y={228} width={290} height={36} rx={8} fill="#064E3B" />
                <SvgBiText lang={lang} x={775} y={252} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800}>
                  {lang === 'ar' ? 'D = 1 ممتاز  |  D = 10 مخفي' : 'D = 1 Best  |  D = 10 Blind'}
                </SvgBiText>
              </g>

              {/* Physical Hazard Balance Beam */}
              <rect x={390} y={468} width={180} height={20} rx={5} fill="#475569" stroke="#0F172A" strokeWidth={2} />
              <polygon points="452,468 508,468 480,356" fill="#D97706" stroke="#78350F" strokeWidth={2.5} />

              <g transform={`rotate(${tiltDeg} 480 356)`}>
                <rect x={140} y={346} width={680} height={18} rx={6} fill="#334155" stroke="#0F172A" strokeWidth={2} />
                {/* Left weight: Raw RPN */}
                <line x1={230} y1={364} x2={230} y2={396} stroke="#475569" strokeWidth={4} />
                <rect x={132} y={396} width={196} height={64} rx={10} fill={rpnVal >= 100 ? '#BE123C' : '#0F766E'} stroke="#0F172A" strokeWidth={2} />
                <text x={230} y={422} textAnchor="middle" fill="#E2E8F0" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                  RAW RPN
                </text>
                <text x={230} y={449} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
                  {rpnVal} / 1000
                </text>

                {/* Right weight: True Hazard */}
                <line x1={730} y1={364} x2={730} y2={396} stroke="#475569" strokeWidth={4} />
                <rect x={614} y={396} width={232} height={64} rx={10} fill={sVal >= 9 ? '#BE123C' : '#D97706'} stroke="#0F172A" strokeWidth={2} />
                <text x={730} y={422} textAnchor="middle" fill="#FFE4E6" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                  TRUE HAZARD
                </text>
                <text x={730} y={449} textAnchor="middle" fill="#FFFFFF" fontSize={25} fontWeight={800} fontFamily={IBM_MONO}>
                  S={sVal} • AP:{sVal >= 9 ? 'H' : 'M'}
                </text>
              </g>

              <circle cx={480} cy={356} r={13} fill="#FBBF24" stroke="#78350F" strokeWidth={2.5} />

              {/* Trap Stamp */}
              {(isEqualStage || isBoilerStage) && (
                <StampSlam
                  x={480}
                  y={286}
                  width={390}
                  rotate={-4}
                  text={lang === 'ar' ? 'فخ RPN: رقم صغير وخطر قاتل!' : 'RPN TRAP: LOW SCORE, LETHAL S!'}
                  color="#BE123C"
                  bg="rgba(255,241,242,0.96)"
                  fontSize={22}
                  fontFamily={IBM_ARABIC}
                  progress={trapStampP}
                  rtl={lang === 'ar'}
                />
              )}
            </g>

            {/* RIGHT PANEL: EQUAL-SCORE TRAP DUEL CARDS */}
            <g transform="translate(1042, 158)">
              <rect x={0} y={0} width={704} height={512} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
              <SvgBiText lang={lang} x={672} y={46} textAnchor="end" fill={EDITORIAL.ink} fontSize={25} fontWeight={800}>
                {lang === 'ar' ? 'مقارنة حالات فخ رقم RPN الشهيرة' : 'Classic RPN Equal-Score & Cutoff Traps'}
              </SvgBiText>
              <line x1={32} y1={66} x2={672} y2={66} stroke={EDITORIAL.rule} strokeWidth={1.5} />

              {/* Equal Score Pair */}
              <g transform="translate(32, 86)">
                <rect x={0} y={0} width={640} height={114} rx={12} fill="#FFF1F2" stroke="#BE123C" strokeWidth={3} />
                <text x={24} y={46} fill="#BE123C" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                  10 × 1 × 2 = 20
                </text>
                <rect x={24} y={64} width={118} height={32} rx={6} fill="#BE123C" />
                <text x={83} y={86} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  AP = HIGH
                </text>
                <SvgBiText lang={lang} x={614} y={46} textAnchor="end" fill="#881337" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'صمام أمان غلاية قاتل (PSV)' : 'Lethal Boiler PSV'}
                </SvgBiText>
                <SvgBiText lang={lang} x={614} y={86} textAnchor="end" fill="#475569" fontSize={19} fontWeight={700}>
                  {lang === 'ar' ? 'خطر انفجار — يتصدر فوراً بلا نقاش' : 'Explosion risk — MUST lead'}
                </SvgBiText>
              </g>

              <g transform="translate(32, 214)">
                <rect x={0} y={0} width={640} height={106} rx={12} fill="#F0F9FF" stroke="#0369A1" strokeWidth={2} />
                <text x={24} y={44} fill="#0369A1" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                  2 × 10 × 1 = 20
                </text>
                <rect x={24} y={62} width={118} height={30} rx={6} fill="#0F766E" />
                <text x={83} y={83} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  AP = LOW
                </text>
                <SvgBiText lang={lang} x={614} y={44} textAnchor="end" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'تنقيط زيت ظاهر على الغطاء' : 'Visible Minor Oil Drip'}
                </SvgBiText>
                <SvgBiText lang={lang} x={614} y={82} textAnchor="end" fill="#475569" fontSize={19} fontWeight={600}>
                  {lang === 'ar' ? 'نفس رقم RPN = 20 رغم انعدام الخطر!' : 'Same RPN = 20 with near-zero hazard!'}
                </SvgBiText>
              </g>

              {/* High-Score Illusion Pair */}
              <g transform="translate(32, 338)">
                <rect x={0} y={0} width={640} height={150} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={614} y={38} textAnchor="end" fill="#92400E" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'مقارنة الترتيب الآلي في Excel:' : 'Raw Excel Sort Trap:'}
                </SvgBiText>
                <text x={24} y={88} fill="#0F766E" fontSize={23} fontWeight={800} fontFamily={IBM_MONO}>
                  Gasket: 3×10×6 = 180 (AP=L)
                </text>
                <SvgBiText lang={lang} x={614} y={88} textAnchor="end" fill="#0F766E" fontSize={20} fontWeight={800}>
                  {lang === 'ar' ? 'يتصدر القائمة خطأً!' : 'Wrongly #1!'}
                </SvgBiText>
                <line x1={24} y1={104} x2={616} y2={104} stroke="#FCD34D" strokeWidth={1.5} />
                <text x={24} y={134} fill="#BE123C" fontSize={23} fontWeight={800} fontFamily={IBM_MONO}>
                  Boiler PSV: 10×2×3 = 60 (AP=H)
                </text>
                <SvgBiText lang={lang} x={614} y={134} textAnchor="end" fill="#BE123C" fontSize={20} fontWeight={800}>
                  {lang === 'ar' ? 'يُدفن في القاع!' : 'Buried at bottom!'}
                </SvgBiText>
              </g>
            </g>

            {/* Bottom Strip: 4 Mathematical Flaws of RPN */}
            <g opacity={flawsP} transform={`translate(54, ${694 + interpolate(flawsP, [0, 1], [18, 0])})`}>
              {RPN_FLAWS.map((flaw, idx) => (
                <g key={flaw.code} transform={`translate(${idx * 428}, 0)`}>
                  <rect x={0} y={0} width={408} height={142} rx={14} fill="#0F172A" stroke="#EF4444" strokeWidth={2} />
                  <rect x={18} y={16} width={48} height={32} rx={6} fill="#BE123C" />
                  <text x={42} y={38} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                    {flaw.code}
                  </text>
                  <SvgBiText lang={lang} x={388} y={40} textAnchor="end" fill="#F8FAFC" fontSize={20} fontWeight={800}>
                    {t(lang, flaw.title)}
                  </SvgBiText>
                  <foreignObject x={18} y={62} width={372} height={66}>
                    <div
                      style={{
                        fontFamily: IBM_ARABIC,
                        direction: lang === 'ar' ? 'rtl' : 'ltr',
                        fontSize: 18,
                        fontWeight: 600,
                        color: '#CBD5E1',
                        lineHeight: 1.45,
                      }}
                    >
                      {t(lang, flaw.desc)}
                    </div>
                  </foreignObject>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
