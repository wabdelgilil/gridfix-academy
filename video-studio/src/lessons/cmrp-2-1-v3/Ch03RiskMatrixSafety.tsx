import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { CONSEQUENCE_DIMENSIONS, LESSON_COPY } from './copy';

export const Ch03RiskMatrixSafety: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const eqBeat = resolveBeat(subBeats, 'riskEq', durationInFrames, 0.08);
  const dimsBeat = resolveBeat(subBeats, 'fourDims', durationInFrames, 0.28);
  const psvBeat = resolveBeat(subBeats, 'psvScene', durationInFrames, 0.54);
  const overrideBeat = resolveBeat(subBeats, 'overrideStamp', durationInFrames, 0.78);

  const eqP = beatSpring(frame, eqBeat, fps);
  const psvP = beatSpring(frame, psvBeat, fps);
  const ovP = beatSpring(frame, overrideBeat, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const pulse = (frame % 32) / 32;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch03Title}
      figureCode="FIG 2.1.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="RISK = P × C • EHS LEVEL-5 OVERRIDE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: eqBeat + 60, scale: 1.02, x: 0, y: 10 },
          { frame: dimsBeat + 80, scale: 1.025, x: 22, y: 0 },
          { frame: psvBeat + 60, scale: 1.03, x: -24, y: -4 },
          { frame: overrideBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Formula Banner */}
            <g opacity={eqP} transform={`translate(24, ${18 + interpolate(eqP, [0, 1], [-14, 0])})`}>
              <rect x={0} y={0} width={1752} height={110} rx={16} fill="#0F172A" stroke="#1482DB" strokeWidth={2.5} />
              <text x={320} y={66} textAnchor="middle" fill="#38BDF8" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                Risk = P × C  (1..25)
              </text>
              <line x1={620} y1={22} x2={620} y2={88} stroke="#334155" strokeWidth={2} />
              <SvgBiText lang={lang} x={1716} y={50} textAnchor="end" fill="#F8FAFC" fontSize={26} fontWeight={800}>
                {lang === 'ar'
                  ? 'نأخذ دائماً أعلى بُعد من الأربعة — ممنوع المتوسط الحسابي!'
                  : 'Always use MAX across the 4 dimensions — never average!'}
              </SvgBiText>
              <text x={1716} y={88} textAnchor="end" fill="#FBBF24" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                Final C = MAX(EHS, OPS, COST, REP)   |   EHS = 5 → AUTO TIER A
              </text>
            </g>

            {/* RIGHT HALF: 4 CONSEQUENCE DIMENSIONS TABLE (4x3 Rubric) */}
            <g transform="translate(866, 152)">
              <rect x={0} y={0} width={910} height={580} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={0} y={0} width={910} height={58} rx={12} fill="#1E293B" />
              <SvgBiText lang={lang} x={882} y={38} textAnchor="end" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? 'الأبعاد الأربعة لشدة العواقب (مرتبة بالصرامة)' : 'Four Consequence Dimensions (Strict Order)'}
              </SvgBiText>

              {/* Column Headers */}
              <g transform="translate(18, 72)">
                <rect x={0} y={0} width={196} height={44} rx={8} fill="#FFF1F2" stroke="#BE123C" strokeWidth={1.5} />
                <text x={98} y={29} textAnchor="middle" fill="#BE123C" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  LEVEL 5 (HIGH)
                </text>
                <rect x={208} y={0} width={196} height={44} rx={8} fill="#FFFBEB" stroke="#D97706" strokeWidth={1.5} />
                <text x={306} y={29} textAnchor="middle" fill="#B45309" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  LEVEL 3 (MED)
                </text>
                <rect x={416} y={0} width={196} height={44} rx={8} fill="#ECFDF5" stroke="#0F766E" strokeWidth={1.5} />
                <text x={514} y={29} textAnchor="middle" fill="#0F766E" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  LEVEL 1 (LOW)
                </text>
                <rect x={624} y={0} width={250} height={44} rx={8} fill="#E6E2D8" stroke="#94A3B8" strokeWidth={1.5} />
                <SvgBiText lang={lang} x={749} y={29} textAnchor="middle" fill="#0F172A" fontSize={18} fontWeight={800}>
                  {lang === 'ar' ? 'البُعد الهندسي' : 'Dimension'}
                </SvgBiText>
              </g>

              {CONSEQUENCE_DIMENSIONS.map((dim, idx) => {
                const dp = beatSpring(frame, dimsBeat + idx * 18, fps);
                const ry = 132 + idx * 108;
                const isEhs = dim.code === 'EHS';
                return (
                  <g key={dim.code} opacity={dp} transform={`translate(18, ${ry})`}>
                    {/* Level 5 */}
                    <rect x={0} y={0} width={196} height={92} rx={10} fill={isEhs ? '#FFE4E6' : '#FFF1F2'} stroke={isEhs ? '#BE123C' : '#FDA4AF'} strokeWidth={isEhs ? 3 : 1.5} />
                    <foreignObject x={10} y={14} width={176} height={66}>
                      <div style={{ fontFamily: IBM_ARABIC, direction: lang === 'ar' ? 'rtl' : 'ltr', textAlign: 'center', fontSize: 17, fontWeight: 800, color: '#9F1239', lineHeight: 1.35 }}>
                        {t(lang, dim.lvl5)}
                      </div>
                    </foreignObject>

                    {/* Level 3 */}
                    <rect x={208} y={0} width={196} height={92} rx={10} fill="#FFFBEB" stroke="#FCD34D" strokeWidth={1.5} />
                    <foreignObject x={218} y={14} width={176} height={66}>
                      <div style={{ fontFamily: IBM_ARABIC, direction: lang === 'ar' ? 'rtl' : 'ltr', textAlign: 'center', fontSize: 17, fontWeight: 700, color: '#92400E', lineHeight: 1.35 }}>
                        {t(lang, dim.lvl3)}
                      </div>
                    </foreignObject>

                    {/* Level 1 */}
                    <rect x={416} y={0} width={196} height={92} rx={10} fill="#ECFDF5" stroke="#6EE7B7" strokeWidth={1.5} />
                    <foreignObject x={426} y={14} width={176} height={66}>
                      <div style={{ fontFamily: IBM_ARABIC, direction: lang === 'ar' ? 'rtl' : 'ltr', textAlign: 'center', fontSize: 17, fontWeight: 700, color: '#065F46', lineHeight: 1.35 }}>
                        {t(lang, dim.lvl1)}
                      </div>
                    </foreignObject>

                    {/* Dimension label */}
                    <rect x={624} y={0} width={250} height={92} rx={10} fill={isEhs ? '#0F172A' : '#F8FAFC'} stroke={dim.color} strokeWidth={isEhs ? 3 : 2} />
                    <text x={749} y={34} textAnchor="middle" fill={isEhs ? '#FB7185' : dim.color} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                      {`#${dim.rank} • ${dim.code}`}
                    </text>
                    <SvgBiText lang={lang} x={749} y={68} textAnchor="middle" fill={isEhs ? '#FFFFFF' : '#0F172A'} fontSize={19} fontWeight={800}>
                      {t(lang, dim.label)}
                    </SvgBiText>
                  </g>
                );
              })}
            </g>

            {/* LEFT HALF: 3D GAS VESSEL V-101 & PSV-101 SAFETY OVERRIDE */}
            <g opacity={psvP} transform="translate(24, 152)">
              <rect x={0} y={0} width={814} height={580} rx={16} fill="#FBF9F5" stroke={ovP > 0.3 ? '#BE123C' : EDITORIAL.rule} strokeWidth={ovP > 0.3 ? 3.5 : 2} />
              <rect x={0} y={0} width={814} height={58} rx={12} fill={ovP > 0.3 ? '#BE123C' : '#334155'} />
              <SvgBiText lang={lang} x={786} y={38} textAnchor="end" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? 'صمام الأمان (PSV-101) — قاعدة تجاوز السلامة' : 'Safety Valve (PSV-101) — Safety Override'}
              </SvgBiText>

              {/* Vessel Cutaway */}
              <g transform="translate(46, 108)">
                {/* Overpressure glow */}
                <ellipse cx={250} cy={70} rx={96 + pulse * 18} ry={58 + pulse * 12} fill="rgba(239,68,68,0.18)" />
                {/* Steel legs */}
                <rect x={112} y={248} width={28} height={66} rx={3} fill="#475569" stroke="#0F172A" strokeWidth={2} />
                <rect x={362} y={248} width={28} height={66} rx={3} fill="#475569" stroke="#0F172A" strokeWidth={2} />
                {/* Horizontal pressure vessel */}
                <rect x={54} y={136} width={394} height={124} rx={62} fill="#334155" stroke="#0F172A" strokeWidth={3} />
                <rect x={106} y={166} width={290} height={64} rx={10} fill="#0F172A" stroke="#64748B" strokeWidth={2} />
                <rect x={112} y={172} width={278} height={52} rx={8} fill="#DC2626" />
                <text x={251} y={206} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  V-101 GAS • EHS 5 / 5
                </text>

                {/* Neck & PSV valve body */}
                <rect x={228} y={92} width={46} height={46} fill="#64748B" stroke="#0F172A" strokeWidth={2} />
                <rect x={218} y={54} width={66} height={40} rx={6} fill="#DC2626" stroke="#0F172A" strokeWidth={2.5} />
                <rect x={232} y={18} width={38} height={36} rx={4} fill="#94A3B8" stroke="#0F172A" strokeWidth={2} />
                {/* Discharge horn */}
                <path d="M 284 64 L 336 64 L 348 48 L 348 92 L 336 80 L 284 80 Z" fill="#64748B" stroke="#0F172A" strokeWidth={2} />
                <path d="M 358 62 Q 386 50 408 62" fill="none" stroke="#EF4444" strokeWidth={4} strokeLinecap="round" opacity={1 - pulse} />
                <path d="M 358 76 Q 394 86 420 72" fill="none" stroke="#F97316" strokeWidth={3} strokeLinecap="round" opacity={1 - pulse} />
                <text x={198} y={78} textAnchor="end" fill="#0F172A" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  PSV-101
                </text>
              </g>

              {/* Right Side Score Duel inside Panel */}
              <g transform="translate(556, 108)">
                {/* Blind Multiplication Box (Wrong) */}
                <rect x={0} y={0} width={226} height={154} rx={12} fill="#1E293B" stroke="#94A3B8" strokeWidth={2} />
                <SvgBiText lang={lang} x={113} y={32} textAnchor="middle" fill="#94A3B8" fontSize={17} fontWeight={800}>
                  {lang === 'ar' ? 'الضرب الأعمى (فخ!)' : 'BLIND MATH (TRAP!)'}
                </SvgBiText>
                <text x={113} y={84} textAnchor="middle" fill="#FCA5A5" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  1 × 5 = 5
                </text>
                <text x={113} y={128} textAnchor="middle" fill="#CBD5E1" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                  TIER C  ✕
                </text>

                {/* Override Box (Correct) */}
                <rect x={0} y={178} width={226} height={162} rx={12} fill="#7F1D1D" stroke="#EF4444" strokeWidth={3.5} />
                <SvgBiText lang={lang} x={113} y={214} textAnchor="middle" fill="#FECACA" fontSize={17} fontWeight={800}>
                  {lang === 'ar' ? 'تجاوز السلامة EHS=5' : 'EHS=5 OVERRIDE'}
                </SvgBiText>
                <text x={113} y={272} textAnchor="middle" fill="#FFFFFF" fontSize={40} fontWeight={800} fontFamily={IBM_MONO}>
                  TIER A
                </text>
                <SvgBiText lang={lang} x={113} y={316} textAnchor="middle" fill="#34D399" fontSize={19} fontWeight={800}>
                  {lang === 'ar' ? 'تلقائياً بدون جدال' : 'AUTOMATICALLY'}
                </SvgBiText>
              </g>

              {/* Probability vs Consequence caption bar */}
              <rect x={32} y={472} width={750} height={82} rx={12} fill="#0F172A" />
              <text x={60} y={508} fill="#38BDF8" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                P = 1 (Once in 10 yrs)   •   C(EHS) = 5 (Catastrophic)
              </text>
              <SvgBiText lang={lang} x={752} y={538} textAnchor="end" fill="#FDE68A" fontSize={20} fontWeight={800}>
                {lang === 'ar' ? 'الأرواح ليست رقماً يُخفّف بمتوسط حسابي!' : 'Human lives are never diluted inside an average!'}
              </SvgBiText>

              <StampSlam
                x={276}
                y={416}
                width={310}
                rotate={-5}
                text={lang === 'ar' ? 'فئة A قاطعة!' : 'LOCKED: TIER A!'}
                color="#EF4444"
                bg="rgba(15,23,42,0.96)"
                fontSize={24}
                fontFamily={IBM_ARABIC}
                progress={ovP}
                rtl={lang === 'ar'}
              />
            </g>

            {/* Bottom Callout: Why Consequence beats Price/Frequency */}
            <rect x={24} y={760} width={1752} height={100} rx={14} fill="#0F172A" stroke="#0F766E" strokeWidth={2.5} />
            <SvgBiText lang={lang} x={1742} y={804} textAnchor="end" fill="#34D399" fontSize={23} fontWeight={800}>
              {lang === 'ar'
                ? 'لماذا العواقب أقوى من السعر أو التكرار؟'
                : 'Why Consequence Beats Purchase Price or Frequency'}
            </SvgBiText>
            <SvgBiText lang={lang} x={1742} y={840} textAnchor="end" fill="#F8FAFC" fontSize={21} fontWeight={600}>
              {lang === 'ar'
                ? 'حساس حرارة بـ 300 دولار قد يوقف خطاً بـ 50 مليون دولار... بينما سير مساعد متكرر إصلاحه رخيص في 20 دقيقة!'
                : 'A $300 sensor can shut down a $50M line — while a frequent aux belt costs pocket change and 20 minutes!'}
            </SvgBiText>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
