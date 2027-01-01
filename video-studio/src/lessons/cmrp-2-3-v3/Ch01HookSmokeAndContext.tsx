import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch01HookSmokeAndContext: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const homeBeat = resolveBeat(subBeats, 'homeScene', durationInFrames, 0.05);
  const shiftBeat = resolveBeat(subBeats, 'plantShift', durationInFrames, 0.32);
  const duelBeat = resolveBeat(subBeats, 'contextDuel', durationInFrames, 0.52);
  const rcmBeat = resolveBeat(subBeats, 'rcmReveal', durationInFrames, 0.76);
  const stampBeat = resolveBeat(subBeats, 'mythStamp', durationInFrames, 0.89);

  const homeP = beatSpring(frame, homeBeat, fps);
  const shiftP = beatSpring(frame, shiftBeat, fps);
  const duelP = beatSpring(frame, duelBeat, fps);
  const rcmP = beatSpring(frame, rcmBeat, fps);
  const stampP = beatSpring(frame, stampBeat, fps, { damping: 14, stiffness: 185, mass: 0.8 });

  const fanAngle = frame < shiftBeat + 60 ? frame * 6 : (shiftBeat + 60) * 6;
  const fanStopped = frame >= homeBeat + 140;
  const smokeWave = beatProgress(frame, homeBeat + 180, 90);
  const impellerAngle = frame * 4.5;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch01Title}
      figureCode="FIG 2.3.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="OPERATING CONTEXT • HIDDEN VS EVIDENT"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: homeBeat + 80, scale: 1.02, x: 0, y: 12 },
          { frame: duelBeat, scale: 1.0, x: 0, y: -6 },
          { frame: rcmBeat, scale: 1.015, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Row: Everyday Metaphor (Ceiling Fan vs Smoke Detector) */}
            <g opacity={homeP}>
              {/* Left Panel: Ceiling Fan (Evident) */}
              <rect x={44} y={24} width={836} height={336} rx={18} fill="#FBF9F5" stroke="#1482DB" strokeWidth={2.5} />
              <rect x={68} y={44} width={220} height={34} rx={8} fill="#DBEAFE" />
              <SvgBiText lang={lang} x={178} y={67} textAnchor="middle" fill="#1E40AF" fontSize={18} fontWeight={800}>
                {lang === 'ar' ? 'وظيفة ظاهرة (Evident)' : 'Evident Function'}
              </SvgBiText>
              <SvgBiText lang={lang} x={852} y={68} textAnchor="end" fill="#0F172A" fontSize={26} fontWeight={800}>
                {lang === 'ar' ? 'مروحة السقف في البيت' : 'Home Ceiling Fan'}
              </SvgBiText>

              {/* Ceiling fan drawing */}
              <line x1={270} y1={96} x2={270} y2={148} stroke="#475569" strokeWidth={6} />
              <g transform={`translate(270, 152) rotate(${fanStopped ? 12 : fanAngle})`}>
                <ellipse cx={-66} cy={0} rx={58} ry={10} fill="#94A3B8" stroke="#1E293B" strokeWidth={2} />
                <ellipse cx={66} cy={0} rx={58} ry={10} fill="#94A3B8" stroke="#1E293B" strokeWidth={2} />
                <circle cx={0} cy={0} r={18} fill="#1E293B" />
                <circle cx={0} cy={0} r={7} fill="#38BDF8" />
              </g>
              {fanStopped && (
                <g>
                  <path d="M 218 190 Q 228 178 238 190 T 258 190" fill="none" stroke="#EA580C" strokeWidth={3} />
                  <path d="M 284 198 Q 294 186 304 198 T 324 198" fill="none" stroke="#EA580C" strokeWidth={3} />
                </g>
              )}

              <CartoonCharacter
                x={520}
                y={292}
                scale={1.08}
                role="worker"
                mood={fanStopped ? 'worried' : 'happy'}
                facing="left"
              />
              <CartoonSpeechBubble
                x={684}
                y={160}
                w={268}
                text={
                  lang === 'ar'
                    ? 'الحر اشتغل… عرفت فوراً!'
                    : 'Heat rose — saw it instantly!'
                }
                color="#1482DB"
                bg="#EFF6FF"
              />

              <rect x={68} y={292} width={350} height={46} rx={10} fill="#0F172A" />
              <SvgBiText lang={lang} x={243} y={322} textAnchor="middle" fill="#38BDF8" fontSize={19} fontWeight={800}>
                {lang === 'ar' ? 'توقفها يكشف نفسه خلال ثوانٍ' : 'Failure announces itself in seconds'}
              </SvgBiText>
            </g>

            {/* Right Panel: Smoke Detector (Hidden) */}
            <g opacity={homeP}>
              <rect x={920} y={24} width={836} height={336} rx={18} fill="#FFFBEB" stroke="#BE123C" strokeWidth={2.5} />
              <rect x={944} y={44} width={220} height={34} rx={8} fill="#FFE4E6" />
              <SvgBiText lang={lang} x={1054} y={67} textAnchor="middle" fill="#9F1239" fontSize={18} fontWeight={800}>
                {lang === 'ar' ? 'وظيفة مخفية (Hidden)' : 'Hidden Function'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1728} y={68} textAnchor="end" fill="#0F172A" fontSize={26} fontWeight={800}>
                {lang === 'ar' ? 'جهاز كشف الدخان الصامت' : 'Silent Smoke Detector'}
              </SvgBiText>

              {/* Ceiling plate & smoke detector body */}
              <rect x={1050} y={96} width={220} height={14} rx={4} fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
              <path d="M 1076 110 H 1244 L 1228 156 H 1092 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth={2.5} />
              <rect x={1112} y={136} width={38} height={14} rx={4} fill="#DC2626" />
              <text x={1131} y={147} textAnchor="middle" fill="#FFFFFF" fontSize={9} fontWeight={800} fontFamily={IBM_MONO}>
                TEST
              </text>
              {/* Dead battery badge */}
              <rect x={1174} y={124} width={44} height={22} rx={3} fill="#0F172A" stroke="#EF4444" strokeWidth={1.8} />
              <rect x={1218} y={130} width={5} height={10} rx={1} fill="#EF4444" />
              <line x1={1182} y1={142} x2={1210} y2={128} stroke="#EF4444" strokeWidth={2.8} />

              {/* Silent smoke wisps */}
              {smokeWave > 0.05 && (
                <g opacity={smokeWave}>
                  <path d="M 1110 245 Q 1090 212 1118 188 T 1110 162" fill="none" stroke="#64748B" strokeWidth={4} strokeDasharray="8 6" />
                  <path d="M 1160 250 Q 1184 214 1152 188 T 1164 162" fill="none" stroke="#64748B" strokeWidth={4} strokeDasharray="8 6" />
                  <rect x={1054} y={180} width={212} height={36} rx={8} fill="#7F1D1D" />
                  <SvgBiText lang={lang} x={1160} y={205} textAnchor="middle" fill="#FEE2E2" fontSize={18} fontWeight={800}>
                    {lang === 'ar' ? 'صامت تماماً — بطارية ميتة!' : 'TOTAL SILENCE — DEAD!'}
                  </SvgBiText>
                </g>
              )}

              <CartoonCharacter
                x={1408}
                y={292}
                scale={1.08}
                role="pm"
                mood="worried"
                facing="right"
                holding="clipboard"
              />
              <CartoonSpeechBubble
                x={1580}
                y={160}
                w={276}
                text={
                  lang === 'ar'
                    ? 'مين يختبره قبل الحريق؟'
                    : 'Who tests it before fire?'
                }
                color="#BE123C"
                bg="#FFF1F2"
              />

              <rect x={944} y={292} width={366} height={46} rx={10} fill="#7F1D1D" />
              <SvgBiText lang={lang} x={1127} y={322} textAnchor="middle" fill="#FECACA" fontSize={19} fontWeight={800}>
                {lang === 'ar' ? 'لا يُكتشف إلا بزر TEST أو لحظة الكارثة' : 'Only caught by TEST or catastrophe'}
              </SvgBiText>
            </g>

            {/* Divider Strip: Transition to Plant */}
            <g opacity={shiftP}>
              <line x1={44} y1={386} x2={1756} y2={386} stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={630} y={368} width={540} height={36} rx={18} fill="#0F172A" />
              <SvgBiText lang={lang} x={900} y={393} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={800}>
                {lang === 'ar'
                  ? 'نفس الحديد KSB-150-315 — سياقان تشغيليان متعاكسان!'
                  : 'IDENTICAL KSB-150-315 HARDWARE — OPPOSITE PLANS!'}
              </SvgBiText>
            </g>

            {/* Bottom Row: Operating Context Duel (P-101A vs P-101B) */}
            <g opacity={duelP} transform={`translate(0, ${interpolate(duelP, [0, 1], [24, 0])})`}>
              {/* Left Card: P-101A Critical Cooling */}
              <g transform="translate(44, 424)">
                <rect x={0} y={0} width={836} height={310} rx={18} fill="#FEF2F2" stroke="#DC2626" strokeWidth={3} />
                <rect x={0} y={0} width={836} height={54} rx={16} fill="#991B1B" />
                <text x={28} y={36} fill="#FEF08A" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  P-101A • KSB-150-315
                </text>
                <SvgBiText lang={lang} x={808} y={36} textAnchor="end" fill="#FFFFFF" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? 'تبريد خط إنتاج حرج (24/7)' : 'Critical Cooling Loop (24/7)'}
                </SvgBiText>

                {/* Cutaway Pump Icon */}
                <g transform="translate(150, 178)">
                  <rect x={-96} y={48} width={192} height={24} rx={4} fill="#334155" />
                  <circle cx={0} cy={0} r={54} fill="#991B1B" stroke="#0F172A" strokeWidth={4} />
                  <g transform={`rotate(${impellerAngle})`}>
                    {[0, 60, 120, 180, 240, 300].map((a) => (
                      <line key={a} x1={0} y1={0} x2={0} y2={-38} stroke="#FCA5A5" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
                    ))}
                    <circle cx={0} cy={0} r={12} fill="#F8FAFC" />
                  </g>
                </g>

                {/* Right Metrics */}
                <SvgBiText lang={lang} x={804} y={108} textAnchor="end" fill="#7F1D1D" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? '• ازدواجية إلزامية 1+1 تعمل تلقائياً' : '• Mandatory 1+1 auto-standby'}
                </SvgBiText>
                <SvgBiText lang={lang} x={804} y={154} textAnchor="end" fill="#7F1D1D" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? '• خطر سلامة وبيئة جسيم عند التوقف' : '• Severe safety & environmental hazard'}
                </SvgBiText>
                <SvgBiText lang={lang} x={804} y={200} textAnchor="end" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? '• خسارة توقف تفوق 50,000$ / ساعة' : '• Downtime loss over $50,000 / hr'}
                </SvgBiText>

                <rect x={286} y={228} width={520} height={54} rx={12} fill="#0F172A" stroke="#10B981" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={546} y={263} textAnchor="middle" fill="#34D399" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? 'خطة RCM: مراقبة CBM مستمرة + اختبار FFT' : 'RCM Plan: Continuous CBM + FFT'}
                </SvgBiText>
              </g>

              {/* Right Card: P-101B Garden Irrigation */}
              <g transform="translate(920, 424)">
                <rect x={0} y={0} width={836} height={310} rx={18} fill="#ECFDF5" stroke="#0F766E" strokeWidth={3} />
                <rect x={0} y={0} width={836} height={54} rx={16} fill="#0F766E" />
                <text x={28} y={36} fill="#CCFBF1" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  P-101B • KSB-150-315
                </text>
                <SvgBiText lang={lang} x={808} y={36} textAnchor="end" fill="#FFFFFF" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? 'ري حديقة المصنع (4 ساعات/يوم)' : 'Garden Irrigation (4 hr/day)'}
                </SvgBiText>

                {/* Identical Cutaway Pump Icon (Teal) */}
                <g transform="translate(150, 178)">
                  <rect x={-96} y={48} width={192} height={24} rx={4} fill="#334155" />
                  <circle cx={0} cy={0} r={54} fill="#0D9488" stroke="#0F172A" strokeWidth={4} />
                  <g transform={`rotate(${impellerAngle * 0.45})`}>
                    {[0, 60, 120, 180, 240, 300].map((a) => (
                      <line key={a} x1={0} y1={0} x2={0} y2={-38} stroke="#99F6E4" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
                    ))}
                    <circle cx={0} cy={0} r={12} fill="#F8FAFC" />
                  </g>
                </g>

                <SvgBiText lang={lang} x={804} y={108} textAnchor="end" fill="#115E59" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? '• لا يوجد بديل احتياطي ولا حاجة له' : '• Zero standby redundancy needed'}
                </SvgBiText>
                <SvgBiText lang={lang} x={804} y={154} textAnchor="end" fill="#115E59" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? '• صفر أثر على السلامة أو البيئة' : '• Zero safety or environmental impact'}
                </SvgBiText>
                <SvgBiText lang={lang} x={804} y={200} textAnchor="end" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? '• صفر خسارة إنتاجية عند التوقف' : '• Zero production loss on failure'}
                </SvgBiText>

                <rect x={286} y={228} width={520} height={54} rx={12} fill="#1E293B" stroke="#FBBF24" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={546} y={263} textAnchor="middle" fill="#FBBF24" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? 'خطة RCM: تشغيل مدروس حتى العطل (RTF)' : 'RCM Plan: Deliberate Run-to-Failure'}
                </SvgBiText>
              </g>
            </g>

            {/* Bottom Origin Ribbon (Boeing 747 / John Moubray / 89% vs 11%) */}
            <g opacity={rcmP} transform={`translate(44, ${756 + interpolate(rcmP, [0, 1], [16, 0])})`}>
              <rect x={0} y={0} width={1712} height={100} rx={14} fill="#0F172A" stroke="#1482DB" strokeWidth={2.5} />
              <rect x={26} y={20} width={286} height={60} rx={10} fill="#1482DB" />
              <text x={169} y={59} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                BOEING 747 • 1978
              </text>
              <SvgBiText lang={lang} x={1678} y={44} textAnchor="end" fill="#F8FAFC" fontSize={24} fontWeight={800}>
                {lang === 'ar'
                  ? 'نولان وهيب + جون موبراي: 89% من الأعطال عشوائية، و11% فقط تآكل عمر!'
                  : 'Nowlan & Heap + John Moubray: 89% Random Failures vs 11% Wear-Out!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1678} y={80} textAnchor="end" fill="#94A3B8" fontSize={19} fontWeight={600}>
                {lang === 'ar'
                  ? 'الصيانة لا تحمي قطعة الحديد؛ بل تحمي الوظيفة المطلوبة داخل سياق تشغيلها.'
                  : 'Maintenance protects the required function inside its operating context — not the steel.'}
              </SvgBiText>
            </g>

            {/* Myth Stamp Slam — positioned cleanly to the right of the BOEING 747 badge */}
            <StampSlam
              x={552}
              y={806}
              width={320}
              rotate={-6}
              text={lang === 'ar' ? 'لا لنسخ الكتالوج الأعمى' : 'NO BLIND OEM COPY'}
              color="#EF4444"
              bg="rgba(15,23,42,0.96)"
              fontSize={21}
              fontFamily={IBM_ARABIC}
              progress={stampP}
              rtl={lang === 'ar'}
            />
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
