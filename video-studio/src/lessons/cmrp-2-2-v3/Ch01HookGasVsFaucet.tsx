import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { FMEA_TYPES, LESSON_COPY } from './copy';

export const Ch01HookGasVsFaucet: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const kitchenBeat = resolveBeat(subBeats, 'kitchenScene', durationInFrames, 0.05);
  const plantFlipBeat = resolveBeat(subBeats, 'plantFlip', durationInFrames, 0.36);
  const threeTypesBeat = resolveBeat(subBeats, 'threeTypes', durationInFrames, 0.56);
  const equipFocusBeat = resolveBeat(subBeats, 'equipFocus', durationInFrames, 0.78);

  const isPlantAct = frame >= plantFlipBeat;
  const dripPhase = (frame % 38) / 38;
  const gasPulse = (frame % 28) / 28;
  const focusP = beatSpring(frame, equipFocusBeat, fps, { damping: 14, stiffness: 170, mass: 0.85 });
  const stampP = beatSpring(frame, kitchenBeat + 260, fps, { damping: 15, stiffness: 180, mass: 0.8 });

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch01Title}
      figureCode="FIG 2.2.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="AIAG-VDA • FMEA PURPOSE & TYPES"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: kitchenBeat + 200, scale: 1.028, x: -16, y: 4 },
          { frame: plantFlipBeat - 12, scale: 1.0, x: 0, y: 0 },
          { frame: plantFlipBeat + 24, scale: 1.0, x: 0, y: 0 },
          { frame: threeTypesBeat + 30, scale: 1.025, x: 0, y: -6 },
          { frame: equipFocusBeat + 30, scale: 1.03, x: -18, y: 8 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', position: 'relative', padding: '14px 22px 18px' }}>
          {!isPlantAct ? (
            /* ================= ACT A: KITCHEN FAUCET vs GAS-STOVE FITTING ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <defs>
                <linearGradient id="kitchenWall" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FBF9F5" />
                  <stop offset="100%" stopColor="#ECE7DC" />
                </linearGradient>
                <linearGradient id="steelPipe" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E2E8F0" />
                  <stop offset="50%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="brassFitting" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FEF08A" />
                  <stop offset="50%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#78350F" />
                </linearGradient>
              </defs>

              <rect x={24} y={18} width={1752} height={740} rx={16} fill="url(#kitchenWall)" stroke={EDITORIAL.rule} strokeWidth={2} />
              <line x1={900} y1={104} x2={900} y2={740} stroke={EDITORIAL.rule} strokeWidth={2} strokeDasharray="10 8" />

              {/* Top Eyebrow Banner */}
              <rect x={630} y={40} width={540} height={46} rx={10} fill={EDITORIAL.brandBlueSoft} stroke={EDITORIAL.brandBlue} strokeWidth={1.8} />
              <SvgBiText lang={lang} x={900} y={71} textAnchor="middle" fill={EDITORIAL.brandBlue} fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'قبل المصنع: منطق الفرز الوقائي في حياتنا اليومية' : 'BEFORE THE PLANT: EVERYDAY PREVENTIVE LOGIC'}
              </SvgBiText>

              {/* LEFT SIDE: DRIPPING KITCHEN FAUCET */}
              <g transform="translate(80, 120)">
                <rect x={0} y={0} width={760} height={600} rx={16} fill="#F0F9FF" stroke="#0369A1" strokeWidth={2.5} />
                <rect x={28} y={24} width={704} height={58} rx={10} fill="#0369A1" />
                <SvgBiText lang={lang} x={380} y={62} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                  {lang === 'ar' ? 'حنفية المطبخ: تنقيط يومي مزعج' : 'Kitchen Faucet: Daily Annoying Drip'}
                </SvgBiText>

                {/* Sink basin & Counter */}
                <rect x={110} y={338} width={540} height={30} rx={6} fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
                <path d="M 160 368 L 190 456 L 570 456 L 600 368 Z" fill="#E2E8F0" stroke="#475569" strokeWidth={2.5} />
                {/* Water puddle at bottom */}
                <ellipse cx={380} cy={444} rx={138} ry={10} fill="#38BDF8" opacity={0.65} />

                {/* Faucet neck */}
                <rect x={270} y={208} width={34} height={130} rx={6} fill="url(#steelPipe)" stroke="#334155" strokeWidth={2} />
                <path d="M 287 212 Q 287 136 375 136 Q 430 136 430 198" fill="none" stroke="url(#steelPipe)" strokeWidth={28} strokeLinecap="round" />
                <rect x={410} y={196} width={40} height={16} rx={4} fill="#334155" />

                {/* Falling animated drop */}
                <circle
                  cx={430}
                  cy={226 + dripPhase * 208}
                  r={10}
                  fill="#0284C7"
                  opacity={1 - Math.max(0, (dripPhase - 0.85) / 0.15)}
                />

                {/* Metrics Row */}
                <g transform="translate(36, 488)">
                  <rect x={0} y={0} width={324} height={82} rx={10} fill="#FFFFFF" stroke="#0369A1" strokeWidth={2} />
                  <SvgBiText lang={lang} x={162} y={32} textAnchor="middle" fill="#475569" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'التكرار (Occurrence)' : 'Occurrence (O)'}
                  </SvgBiText>
                  <text x={162} y={66} textAnchor="middle" fill="#0369A1" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                    DAILY (O = 10)
                  </text>
                </g>
                <g transform="translate(396, 488)">
                  <rect x={0} y={0} width={328} height={82} rx={10} fill="#FFFFFF" stroke="#10B981" strokeWidth={2} />
                  <SvgBiText lang={lang} x={164} y={32} textAnchor="middle" fill="#475569" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'خطورة الأثر (Severity)' : 'Severity (S)'}
                  </SvgBiText>
                  <text x={164} y={66} textAnchor="middle" fill="#0F766E" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                    LOW (S = 2)
                  </text>
                </g>
              </g>

              {/* RIGHT SIDE: LEAKING GAS-STOVE FITTING */}
              <g transform="translate(960, 120)">
                <rect x={0} y={0} width={760} height={600} rx={16} fill="#FFF1F2" stroke="#BE123C" strokeWidth={3} />
                <rect x={28} y={24} width={704} height={58} rx={10} fill="#BE123C" />
                <SvgBiText lang={lang} x={380} y={62} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                  {lang === 'ar' ? 'وصلة غاز البوتاجاز: خطر انفجار قاتل' : 'Gas-Stove Fitting: Lethal Explosion Risk'}
                </SvgBiText>

                {/* Gas pipeline & brass union */}
                <rect x={84} y={266} width={220} height={36} rx={4} fill="url(#brassFitting)" stroke="#451A03" strokeWidth={2} />
                <rect x={456} y={266} width={220} height={36} rx={4} fill="url(#brassFitting)" stroke="#451A03" strokeWidth={2} />
                {/* Hex union nut */}
                <rect x={304} y={246} width={152} height={76} rx={8} fill="url(#brassFitting)" stroke="#451A03" strokeWidth={2.5} />
                <line x1={380} y1={246} x2={380} y2={322} stroke="#451A03" strokeWidth={2.5} />

                {/* Pulsing gas hazard rings */}
                {[0, 0.35, 0.7].map((offset) => {
                  const p = (gasPulse + offset) % 1;
                  return (
                    <circle
                      key={offset}
                      cx={380}
                      cy={246}
                      r={24 + p * 86}
                      fill="none"
                      stroke="#E11D48"
                      strokeWidth={3.5}
                      opacity={1 - p}
                    />
                  );
                })}
                {/* Micro leak plume */}
                <path
                  d={`M 374 244 Q 360 ${202 - gasPulse * 30} 380 ${178 - gasPulse * 38} Q 402 ${206 - gasPulse * 24} 386 244 Z`}
                  fill="#F43F5E"
                  opacity={0.78}
                />

                {/* Engineer pointing urgently */}
                <CartoonCharacter x={180} y={388} scale={1.18} role="pm" mood="worried" facing="right" hasHardhat={true} />
                <CartoonSpeechBubble
                  x={435}
                  y={166}
                  w={286}
                  text={lang === 'ar' ? 'نصلح الغاز فوراً!' : 'Fix the GAS first!'}
                  color="#BE123C"
                  bg="#FFFFFF"
                />

                {/* Priority Stamp */}
                <StampSlam
                  x={520}
                  y={386}
                  width={290}
                  rotate={-6}
                  text={lang === 'ar' ? 'أولوية قصوى فوراً!' : 'FIX IMMEDIATELY!'}
                  color="#BE123C"
                  fontSize={22}
                  fontFamily={IBM_ARABIC}
                  progress={stampP}
                  rtl={lang === 'ar'}
                />

                {/* Metrics Row */}
                <g transform="translate(36, 488)">
                  <rect x={0} y={0} width={324} height={82} rx={10} fill="#FFFFFF" stroke="#64748B" strokeWidth={2} />
                  <SvgBiText lang={lang} x={162} y={32} textAnchor="middle" fill="#475569" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'التكرار (Occurrence)' : 'Occurrence (O)'}
                  </SvgBiText>
                  <text x={162} y={66} textAnchor="middle" fill="#475569" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                    RARE (O = 1)
                  </text>
                </g>
                <g transform="translate(396, 488)">
                  <rect x={0} y={0} width={328} height={82} rx={10} fill="#BE123C" />
                  <SvgBiText lang={lang} x={164} y={32} textAnchor="middle" fill="#FFE4E6" fontSize={18} fontWeight={700}>
                    {lang === 'ar' ? 'خطورة الأثر (Severity)' : 'Severity (S)'}
                  </SvgBiText>
                  <text x={164} y={66} textAnchor="middle" fill="#FFFFFF" fontSize={28} fontWeight={800} fontFamily={IBM_MONO}>
                    FATAL (S = 10)
                  </text>
                </g>
              </g>

              {/* Bottom Conclusion Strip */}
              <rect x={24} y={778} width={1752} height={82} rx={12} fill="#0F172A" />
              <SvgBiText lang={lang} x={900} y={828} textAnchor="middle" fill="#F8FAFC" fontSize={27} fontWeight={800}>
                {lang === 'ar'
                  ? 'هذا المنطق الوقائي هو جوهر FMEA: مثل قائمة فحص الطيار قبل الإقلاع، لا ننتظر الكارثة لنبدأ التفكير!'
                  : 'That exact instinct powers FMEA: like a pilot pre-flight checklist, never wait for failure mid-air!'}
              </SvgBiText>
            </svg>
          ) : (
            /* ================= ACT B: THREE TYPES OF FMEA (DFMEA / PFMEA / EQUIPMENT) ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <rect x={24} y={18} width={1752} height={844} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />

              {/* Header */}
              <SvgBiText lang={lang} x={1740} y={86} textAnchor="end" fill={EDITORIAL.ink} fontSize={36} fontWeight={800}>
                {lang === 'ar'
                  ? 'الأنواع الثلاثة لتحليل FMEA: أين نبدأ ومتى؟'
                  : 'Three Types of FMEA: Choosing the Right Scope'}
              </SvgBiText>
              <text x={60} y={82} fill={EDITORIAL.brandBlue} fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                FMEA SCOPE SELECTION • LESSON 2.2
              </text>
              <line x1={60} y1={112} x2={1740} y2={112} stroke={EDITORIAL.rule} strokeWidth={2} />

              {/* Progress Arrow connecting Design -> Process -> Equipment */}
              <line x1={260} y1={174} x2={1540} y2={174} stroke="#CBD5E1" strokeWidth={8} strokeLinecap="round" />
              <line x1={260} y1={174} x2={260 + 1280 * focusP} y2={174} stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />

              {FMEA_TYPES.map((item, idx) => {
                const enterP = beatSpring(frame, threeTypesBeat + idx * 24, fps);
                const px = 60 + idx * 572;
                const isEquip = idx === 2;
                const lift = isEquip ? focusP * 10 : 0;

                return (
                  <g
                    key={item.code}
                    opacity={Math.max(0.25, enterP)}
                    transform={`translate(${px}, ${212 - lift + interpolate(enterP, [0, 1], [28, 0])})`}
                  >
                    <rect
                      x={0}
                      y={0}
                      width={536}
                      height={506}
                      rx={18}
                      fill={item.bgTint}
                      stroke={item.color}
                      strokeWidth={isEquip ? 4.5 : 2.5}
                    />
                    <rect x={0} y={0} width={536} height={82} rx={16} fill={item.color} />
                    <text x={28} y={50} fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                      {item.code}
                    </text>
                    <SvgBiText lang={lang} x={508} y={52} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                      {t(lang, item.title)}
                    </SvgBiText>

                    {/* Timeline marker node above card */}
                    <circle cx={268} cy={-38} r={18} fill={item.color} stroke="#FFFFFF" strokeWidth={4} />
                    <text x={268} y={-32} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                      {idx + 1}
                    </text>

                    {/* Scope Body */}
                    <foreignObject x={28} y={104} width={480} height={368}>
                      <div
                        style={{
                          fontFamily: IBM_ARABIC,
                          direction: lang === 'ar' ? 'rtl' : 'ltr',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 18,
                          height: '100%',
                        }}
                      >
                        <div style={{ fontSize: 23, fontWeight: 800, color: '#0F172A', lineHeight: 1.45 }}>
                          {t(lang, item.scope)}
                        </div>

                        <div style={{ backgroundColor: '#FFFFFF', borderRadius: 10, padding: '14px 16px', border: `1.5px solid ${item.color}44` }}>
                          <div style={{ fontSize: 16, fontWeight: 800, color: item.color, marginBottom: 4 }}>
                            {lang === 'ar' ? 'القيادة والتوقيت' : 'Owner & Timing'}
                          </div>
                          <div style={{ fontSize: 19, fontWeight: 700, color: '#334155', lineHeight: 1.4 }}>
                            {t(lang, item.owner)} • {t(lang, item.timing)}
                          </div>
                        </div>

                        <div style={{ backgroundColor: '#0F172A', borderRadius: 10, padding: '14px 16px', color: '#F8FAFC' }}>
                          <div style={{ fontSize: 15, fontWeight: 700, color: '#94A3B8', marginBottom: 4 }}>
                            {lang === 'ar' ? 'أمثلة صناعية' : 'Industrial Examples'}
                          </div>
                          <div style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.4 }}>
                            {t(lang, item.example)}
                          </div>
                        </div>
                      </div>
                    </foreignObject>
                  </g>
                );
              })}

              {/* Highlighted CMRP Focus Ribbon */}
              <g opacity={focusP} transform={`translate(60, ${752 + interpolate(focusP, [0, 1], [16, 0])})`}>
                <rect x={0} y={0} width={1680} height={82} rx={12} fill="#0F172A" stroke="#10B981" strokeWidth={2.5} />
                <rect x={1410} y={16} width={246} height={50} rx={8} fill="#10B981" />
                <SvgBiText lang={lang} x={1533} y={49} textAnchor="middle" fill="#0F172A" fontSize={21} fontWeight={800}>
                  {lang === 'ar' ? 'تركيز CMRP الأساسي' : 'PRIMARY CMRP FOCUS'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1382} y={50} textAnchor="end" fill="#F8FAFC" fontSize={24} fontWeight={700}>
                  {lang === 'ar'
                    ? 'Equipment FMEA هو المدخل المباشر لبناء خطط الصيانة لمعدات الفئة A — وإذا ظهر عيب تصميم نرفع توصية DFMEA!'
                    : 'Equipment FMEA drives Tier A maintenance plans — escalate chronic design flaws back to DFMEA!'}
                </SvgBiText>
              </g>
            </svg>
          )}
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
