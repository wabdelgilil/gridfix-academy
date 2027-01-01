import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { ACA_WORKFLOW_STEPS, LESSON_COPY } from './copy';

export const Ch01HookErTriage: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const erBeat = resolveBeat(subBeats, 'erScene', durationInFrames, 0.05);
  const plantFlipBeat = resolveBeat(subBeats, 'plantFlip', durationInFrames, 0.34);
  const fourStepsBeat = resolveBeat(subBeats, 'fourSteps', durationInFrames, 0.56);
  const warnBeat = resolveBeat(subBeats, 'loudestWarn', durationInFrames, 0.80);

  const isPlantAct = frame >= plantFlipBeat;
  const pulse = (frame % 36) / 36;
  const warnP = beatSpring(frame, warnBeat, fps, { damping: 14, stiffness: 170, mass: 0.85 });

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch01Title}
      figureCode="FIG 2.1.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="SMRP • ISO 31000 • ISO 14224"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: erBeat + 240, scale: 1.028, x: -16, y: 4 },
          { frame: plantFlipBeat - 15, scale: 1.0, x: 0, y: 0 },
          { frame: plantFlipBeat + 20, scale: 1.0, x: 0, y: 0 },
          { frame: fourStepsBeat + 60, scale: 1.02, x: 0, y: -8 },
          { frame: warnBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', position: 'relative', padding: '14px 22px 18px' }}>
          {!isPlantAct ? (
            /* ================= ACT A: HOSPITAL EMERGENCY ROOM TRIAGE ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <defs>
                <linearGradient id="erBg21" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FBF9F5" />
                  <stop offset="100%" stopColor="#ECE7DC" />
                </linearGradient>
              </defs>

              <rect x={24} y={18} width={1752} height={742} rx={16} fill="url(#erBg21)" stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={24} y={640} width={1752} height={120} fill="#E0DBD0" />
              <line x1={24} y1={640} x2={1776} y2={640} stroke="#94A3B8" strokeWidth={3} />

              {/* Eyebrow Badge */}
              <rect x={1256} y={44} width={488} height={44} rx={8} fill={EDITORIAL.brandBlueSoft} stroke={EDITORIAL.brandBlue} strokeWidth={1.8} />
              <SvgBiText lang={lang} x={1500} y={73} textAnchor="middle" fill={EDITORIAL.brandBlue} fontSize={20} fontWeight={800}>
                {lang === 'ar' ? 'قبل المصنع: فكرة فرز الطوارئ (ER Triage)' : 'BEFORE THE PLANT: ER TRIAGE ANALOGY'}
              </SvgBiText>

              {/* ER Overhead Sign */}
              <g transform="translate(300, 76)">
                <rect x={-196} y={-32} width={392} height={70} rx={12} fill="#0F172A" stroke="#BE123C" strokeWidth={3} />
                <rect x={-170} y={-12} width={10} height={30} fill="#EF4444" />
                <rect x={-180} y={-2} width={30} height={10} fill="#EF4444" />
                <SvgBiText lang={lang} x={18} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={25} fontWeight={800}>
                  {lang === 'ar' ? 'قسم الطوارئ • 3 حالات معاً' : 'EMERGENCY ROOM • 3 CASES'}
                </SvgBiText>
              </g>

              {/* Doctor on Left */}
              <g transform="translate(135, 455)">
                <CartoonCharacter x={110} y={85} scale={1.42} role="pm" mood="worried" facing="right" shirtColor="#0F766E" holding="clipboard" />
                <rect x={-8} y={115} width={236} height={82} rx={10} fill="#1E293B" stroke="#0F172A" strokeWidth={2} />
                <SvgBiText lang={lang} x={110} y={150} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={800}>
                  {lang === 'ar' ? 'قرار الفرز الطبي' : 'TRIAGE DECISION'}
                </SvgBiText>
                <text x={110} y={180} textAnchor="middle" fill="#CBD5E1" fontSize={15} fontWeight={700} fontFamily={IBM_MONO}>
                  ICU RESOURCES: LIMITED
                </text>
              </g>

              {/* Case 1: Cardiac Arrest (Red - Priority 1) */}
              <g transform="translate(490, 410)">
                <rect x={0} y={0} width={360} height={212} rx={16} fill="#FFF1F2" stroke="#BE123C" strokeWidth={3.5} />
                <rect x={0} y={0} width={360} height={46} rx={12} fill="#BE123C" />
                <text x={180} y={31} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  PRIORITY 1 • CRITICAL
                </text>
                {/* Heartbeat ECG Waveform */}
                <path
                  d="M 36 112 L 110 112 L 130 74 L 154 148 L 178 64 L 200 128 L 222 112 L 324 112"
                  fill="none"
                  stroke="#BE123C"
                  strokeWidth={4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={178}
                  cy={106}
                  r={18 + pulse * 30}
                  fill="none"
                  stroke="#BE123C"
                  strokeWidth={2.5}
                  opacity={1 - pulse}
                />
                <SvgBiText lang={lang} x={180} y={186} textAnchor="middle" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'توقف قلب — عناية فوراً' : 'Cardiac Arrest — ICU Now'}
                </SvgBiText>
              </g>

              {/* Case 2: Broken Leg (Amber - Priority 2) */}
              <g transform="translate(910, 410)">
                <rect x={0} y={0} width={360} height={212} rx={16} fill="#FFFBEB" stroke="#D97706" strokeWidth={3} />
                <rect x={0} y={0} width={360} height={46} rx={12} fill="#D97706" />
                <text x={180} y={31} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  PRIORITY 2 • MODERATE
                </text>
                <rect x={140} y={84} width={80} height={54} rx={10} fill="#FDE68A" stroke="#D97706" strokeWidth={2.5} />
                <line x1={154} y1={111} x2={206} y2={111} stroke="#B45309" strokeWidth={4} strokeDasharray="6 4" />
                <SvgBiText lang={lang} x={180} y={186} textAnchor="middle" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'كسر ساق — علاج مجدول' : 'Broken Leg — Urgent Care'}
                </SvgBiText>
              </g>

              {/* Case 3: Mild Cold (Teal - Priority 3) */}
              <g transform="translate(1330, 410)">
                <rect x={0} y={0} width={360} height={212} rx={16} fill="#ECFDF5" stroke="#0F766E" strokeWidth={3} />
                <rect x={0} y={0} width={360} height={46} rx={12} fill="#0F766E" />
                <text x={180} y={31} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                  PRIORITY 3 • MINOR
                </text>
                <circle cx={180} cy={112} r={30} fill="#A7F3D0" stroke="#0F766E" strokeWidth={2.5} />
                <path d="M 168 112 L 178 122 L 194 102" fill="none" stroke="#0F766E" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
                <SvgBiText lang={lang} x={180} y={186} textAnchor="middle" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'رشح خفيف — علاج بسيط' : 'Mild Cold — Simple Care'}
                </SvgBiText>
              </g>

              {/* Bottom Speech Connection Strip */}
              <CartoonSpeechBubble
                x={380}
                y={270}
                w={420}
                text={lang === 'ar' ? 'تحليل الحرجية ACA = فرز طوارئ للمعدات!' : 'ACA = Emergency Triage for Assets!'}
                color="#0F766E"
                bg="#ECFDF5"
              />

              <rect x={24} y={778} width={1752} height={82} rx={12} fill="#0F172A" />
              <SvgBiText lang={lang} x={900} y={828} textAnchor="middle" fill="#F8FAFC" fontSize={27} fontWeight={800}>
                {lang === 'ar'
                  ? 'هل العدل علاج الـ 3 حالات بنفس الترتيب؟ نفس القاعدة داخل مصنع فيه 3,000 معدة وميزانية محدودة!'
                  : 'Fairness is NOT treating all 3 identically — same law applies inside a 3,000-asset industrial plant!'}
              </SvgBiText>
            </svg>
          ) : (
            /* ================= ACT B: 3,000-ASSET PLANT & 4-STEP ACA WORKFLOW ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <rect x={22} y={18} width={1756} height={320} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />

              {/* Left Comparison: Warehouse Exhaust Fan vs Main Gas Compressor */}
              <g transform="translate(56, 52)">
                <rect x={0} y={0} width={520} height={248} rx={14} fill="#ECFDF5" stroke="#0F766E" strokeWidth={2.5} />
                <text x={24} y={36} fill="#0F766E" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  ASSET #2418 • TIER C
                </text>
                {/* Fan icon */}
                <g transform="translate(104, 146)">
                  <circle cx={0} cy={0} r={54} fill="#FFFFFF" stroke="#0F766E" strokeWidth={3} />
                  <g transform={`rotate(${(frame * 3) % 360})`}>
                    {[0, 120, 240].map((d) => (
                      <ellipse key={d} cx={0} cy={-22} rx={10} ry={20} fill="#14B8A6" transform={`rotate(${d})`} />
                    ))}
                  </g>
                  <circle cx={0} cy={0} r={9} fill="#0F172A" />
                </g>
                <SvgBiText lang={lang} x={492} y={118} textAnchor="end" fill="#0F172A" fontSize={27} fontWeight={800}>
                  {lang === 'ar' ? 'مروحة مخزن الكراتين' : 'Warehouse Exhaust Fan'}
                </SvgBiText>
                <SvgBiText lang={lang} x={492} y={162} textAnchor="end" fill="#475569" fontSize={20} fontWeight={600}>
                  {lang === 'ar' ? 'فحص أسبوعي هنا = هدر وقت!' : 'Weekly PM here = Wasted crew!'}
                </SvgBiText>
                <rect x={210} y={184} width={282} height={42} rx={8} fill="#0F766E" />
                <SvgBiText lang={lang} x={351} y={212} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800}>
                  {lang === 'ar' ? 'أثر ضئيل — RTF ذكي' : 'Minor Impact — Smart RTF'}
                </SvgBiText>
              </g>

              {/* Center VS + Plant Scale Badge */}
              <g transform="translate(900, 176)">
                <rect x={-196} y={-88} width={392} height={176} rx={16} fill="#0F172A" stroke="#1482DB" strokeWidth={3} />
                <text x={0} y={-34} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  PLANT REALITY
                </text>
                <text x={0} y={28} textAnchor="middle" fill="#FFFFFF" fontSize={54} fontWeight={800} fontFamily={IBM_MONO}>
                  3,000
                </text>
                <SvgBiText lang={lang} x={0} y={66} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={700}>
                  {lang === 'ar' ? 'معدة وميزانية محدودة!' : 'Assets & Finite Budget!'}
                </SvgBiText>
              </g>

              {/* Right: Main Gas Compressor */}
              <g transform="translate(1224, 52)">
                <rect x={0} y={0} width={520} height={248} rx={14} fill="#FFF1F2" stroke="#BE123C" strokeWidth={3} />
                <text x={24} y={36} fill="#BE123C" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  ASSET #0012 • TIER A
                </text>
                {/* Compressor unit */}
                <g transform="translate(104, 146)">
                  <circle cx={0} cy={0} r={56} fill="#1E293B" stroke="#BE123C" strokeWidth={4} />
                  <circle cx={0} cy={0} r={34} fill="#0F172A" />
                  <circle cx={0} cy={0} r={56 + pulse * 14} fill="none" stroke="#EF4444" strokeWidth={2.5} opacity={1 - pulse} />
                  <path d="M -20 0 L -8 -14 L 4 14 L 16 -8 L 24 0" fill="none" stroke="#FB7185" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <SvgBiText lang={lang} x={492} y={118} textAnchor="end" fill="#0F172A" fontSize={27} fontWeight={800}>
                  {lang === 'ar' ? 'ضاغط الغاز الرئيسي' : 'Main Gas Compressor'}
                </SvgBiText>
                <SvgBiText lang={lang} x={492} y={162} textAnchor="end" fill="#BE123C" fontSize={20} fontWeight={700}>
                  {lang === 'ar' ? 'إهمال الاهتزازات = كارثة!' : 'No CBM sensors = Disaster!'}
                </SvgBiText>
                <rect x={210} y={184} width={282} height={42} rx={8} fill="#BE123C" />
                <SvgBiText lang={lang} x={351} y={212} textAnchor="middle" fill="#FFFFFF" fontSize={19} fontWeight={800}>
                  {lang === 'ar' ? 'حرج جداً — CBM مستمر' : 'Critical — Online CBM'}
                </SvgBiText>
              </g>

              {/* 4-STEP ACA WORKSHOP WORKFLOW */}
              <SvgBiText lang={lang} x={1756} y={396} textAnchor="end" fill="#0F172A" fontSize={30} fontWeight={800}>
                {lang === 'ar'
                  ? 'الخطوات الأربع العملية لبناء دراسة حرجية (ACA) وفق SMRP و ISO 31000'
                  : '4 Practical Steps to Build an ACA Study (SMRP & ISO 31000)'}
              </SvgBiText>
              <line x1={24} y1={414} x2={1776} y2={414} stroke={EDITORIAL.rule} strokeWidth={2} />

              {ACA_WORKFLOW_STEPS.map((st, idx) => {
                const sp = beatSpring(frame, fourStepsBeat + idx * 18, fps);
                const x = 24 + idx * 444;
                return (
                  <g
                    key={st.step}
                    opacity={sp}
                    transform={`translate(${x}, ${440 + interpolate(sp, [0, 1], [24, 0])})`}
                  >
                    <rect x={0} y={0} width={420} height={290} rx={16} fill="#FFFFFF" stroke={st.color} strokeWidth={3} />
                    <rect x={0} y={0} width={420} height={58} rx={12} fill={st.color} />
                    <text x={24} y={38} fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                      {`STEP ${st.step}`}
                    </text>
                    <text x={396} y={37} textAnchor="end" fill="rgba(255,255,255,0.9)" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                      {st.code}
                    </text>

                    <SvgBiText lang={lang} x={210} y={118} textAnchor="middle" fill="#0F172A" fontSize={26} fontWeight={800}>
                      {t(lang, st.title)}
                    </SvgBiText>
                    <foreignObject x={22} y={142} width={376} height={116}>
                      <div
                        style={{
                          fontFamily: IBM_ARABIC,
                          direction: lang === 'ar' ? 'rtl' : 'ltr',
                          textAlign: 'center',
                          fontSize: 21,
                          fontWeight: 600,
                          lineHeight: 1.5,
                          color: '#475569',
                        }}
                      >
                        {t(lang, st.detail)}
                      </div>
                    </foreignObject>

                    {idx < 3 && (
                      <path
                        d="M 426 145 L 440 145"
                        stroke="#64748B"
                        strokeWidth={4}
                        strokeLinecap="round"
                      />
                    )}
                  </g>
                );
              })}

              {/* Warning Banner against Solo Office Scoring */}
              <g opacity={warnP} transform={`translate(0, ${interpolate(warnP, [0, 1], [18, 0])})`}>
                <rect x={24} y={766} width={1752} height={94} rx={14} fill="#0F172A" stroke={EDITORIAL.redline} strokeWidth={3} />
                <SvgBiText lang={lang} x={1740} y={822} textAnchor="end" fill="#F8FAFC" fontSize={24} fontWeight={700}>
                  {lang === 'ar'
                    ? 'تحذير: تقييم 1,400 معدة وحيداً في مكتب مغلق يغفل مخاطر السلامة ومهل التوريد ويكرّس تحيّز الصوت الأعلى!'
                    : 'Warning: Solo office scoring of 1,400 assets misses EHS hazards, lead times, and bakes in loudest-voice bias!'}
                </SvgBiText>
                <StampSlam
                  x={224}
                  y={813}
                  width={310}
                  rotate={-4}
                  text={lang === 'ar' ? 'ممنوع التقييم الفردي!' : 'NO SOLO SCORING!'}
                  color="#EF4444"
                  bg="rgba(15,23,42,0.96)"
                  fontSize={22}
                  fontFamily={IBM_ARABIC}
                  progress={warnP}
                  rtl={lang === 'ar'}
                />
              </g>
            </svg>
          )}
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
