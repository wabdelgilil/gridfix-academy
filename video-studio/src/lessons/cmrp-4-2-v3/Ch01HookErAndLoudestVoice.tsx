import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, QUEUE_TICKETS } from './copy';

const SLOT_Y = [152, 276, 400, 524];

export const Ch01HookErAndLoudestVoice: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const erBeat = resolveBeat(subBeats, 'erScene', durationInFrames, 0.04);
  const plantFlipBeat = resolveBeat(subBeats, 'plantFlip', durationInFrames, 0.36);
  const loudestBeat = resolveBeat(subBeats, 'loudestQueue', durationInFrames, 0.54);
  const rimeFlipBeat = resolveBeat(subBeats, 'rimeFlip', durationInFrames, 0.72);
  const mythBeat = resolveBeat(subBeats, 'mythStamp', durationInFrames, 0.87);

  const isPlantAct = frame >= plantFlipBeat;
  const rimeTransition = beatProgress(frame, rimeFlipBeat, 36);
  const isRimeActive = rimeTransition > 0.5;
  const stampP = beatSpring(frame, rimeFlipBeat + 28, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const mythP = beatSpring(frame, mythBeat, fps);

  // ER Act animations
  const vipPushX = interpolate(frame, [erBeat + 90, erBeat + 240], [1160, 795], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const soundPulse = (frame % 32) / 32;
  const pumpShake = !isRimeActive && isPlantAct ? Math.sin(frame * 1.4) * 3.5 : 0;
  const impellerDeg = (frame * (isRimeActive ? 4 : 9)) % 360;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch01Title}
      figureCode="FIG 4.2.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="NYMAN & LEVITT • ER TRIAGE & RIME"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: erBeat + 180, scale: 1.03, x: -18, y: 6 },
          { frame: plantFlipBeat - 15, scale: 1.0, x: 0, y: 0 },
          { frame: plantFlipBeat + 15, scale: 1.0, x: 0, y: 0 },
          { frame: loudestBeat + 40, scale: 1.025, x: -24, y: -4 },
          { frame: rimeFlipBeat + 45, scale: 1.035, x: -28, y: 6 },
          { frame: mythBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', position: 'relative', padding: '14px 22px 18px' }}>
          {!isPlantAct ? (
            /* ================= ACT A: HOSPITAL ER TRIAGE METAPHOR ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <defs>
                <linearGradient id="erWallGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FBF9F5" />
                  <stop offset="100%" stopColor="#EDE9DF" />
                </linearGradient>
                <linearGradient id="deskSteel" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
              </defs>

              <rect x={24} y={18} width={1752} height={740} rx={16} fill="url(#erWallGrad)" stroke={EDITORIAL.rule} strokeWidth={2} />
              {/* Floor line */}
              <rect x={24} y={645} width={1752} height={113} rx={0} fill="#E2DDD2" />
              <line x1={24} y1={645} x2={1776} y2={645} stroke="#94A3B8" strokeWidth={3} />

              {/* Chapter Eyebrow & Headline inside Canvas */}
              <rect x={1270} y={44} width={470} height={42} rx={8} fill={EDITORIAL.brandBlueSoft} stroke={EDITORIAL.brandBlue} strokeWidth={1.5} />
              <SvgBiText lang={lang} x={1505} y={72} textAnchor="middle" fill={EDITORIAL.brandBlue} fontSize={20} fontWeight={800}>
                {lang === 'ar' ? 'قبل المصنع: تشبيه قاعة الطوارئ (ER Triage)' : 'BEFORE THE PLANT: ER TRIAGE ANALOGY'}
              </SvgBiText>

              {/* Hospital ER Overhead Sign */}
              <g transform="translate(310, 82)">
                <rect x={-190} y={-34} width={380} height={74} rx={12} fill="#0F172A" stroke="#BE123C" strokeWidth={3} />
                <rect x={-166} y={-14} width={12} height={34} fill="#EF4444" />
                <rect x={-177} y={-3} width={34} height={12} fill="#EF4444" />
                <SvgBiText lang={lang} x={22} y={12} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                  {lang === 'ar' ? 'استقبال الطوارئ • 09:00 ص' : 'ER TRIAGE DESK • 09:00 AM'}
                </SvgBiText>
              </g>

              {/* Triage Desk & Nurse/Doctor on Left */}
              <g transform="translate(110, 465)">
                <CartoonCharacter x={125} y={62} scale={1.35} role="pm" mood="worried" facing="right" shirtColor="#0F766E" holding="clipboard" />
                <rect x={25} y={102} width={220} height={96} rx={10} fill="url(#deskSteel)" />
                <rect x={42} y={118} width={186} height={36} rx={6} fill="#1E293B" stroke="#38BDF8" strokeWidth={1.5} />
                <text x={135} y={142} textAnchor="middle" fill="#38BDF8" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  NO TRIAGE SCORE!
                </text>
              </g>

              {/* Critical Patient on Stretcher waiting in line (Center-Left) */}
              <g transform="translate(465, 495)">
                {/* Stretcher */}
                <rect x={0} y={76} width={220} height={20} rx={6} fill="#FFFFFF" stroke="#BE123C" strokeWidth={3} />
                <rect x={16} y={56} width={44} height={20} rx={6} fill="#FEE2E2" stroke="#BE123C" strokeWidth={2} />
                {/* Patient silhouette */}
                <circle cx={42} cy={46} r={16} fill="#FDE68A" stroke="#D97706" strokeWidth={1.5} />
                <rect x={62} y={50} width={135} height={26} rx={10} fill="#DC2626" opacity={0.85} />
                <line x1={28} y1={96} x2={28} y2={144} stroke="#475569" strokeWidth={6} />
                <line x1={192} y1={96} x2={192} y2={144} stroke="#475569" strokeWidth={6} />
                <circle cx={28} cy={148} r={10} fill="#1E293B" />
                <circle cx={192} cy={148} r={10} fill="#1E293B" />
                {/* Pulsing urgent alert ring */}
                <circle
                  cx={110}
                  cy={32}
                  r={22 + soundPulse * 24}
                  fill="none"
                  stroke="#BE123C"
                  strokeWidth={3}
                  opacity={1 - soundPulse}
                />
                <rect x={10} y={-24} width={200} height={42} rx={8} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={110} y={4} textAnchor="middle" fill="#BE123C" fontSize={19} fontWeight={800}>
                  {lang === 'ar' ? 'حالة حرجة (نزيف حاد)' : 'CRITICAL BLEEDING'}
                </SvgBiText>
              </g>

              {/* Second Patient (Calm fracture) waiting behind */}
              <g transform="translate(1390, 560)">
                <CartoonCharacter x={0} y={0} scale={1.32} role="worker" mood="worried" facing="left" hasHardhat={false} shirtColor="#0369A1" />
                <rect x={-110} y={-142} width={220} height={40} rx={8} fill="#F0F9FF" stroke="#0369A1" strokeWidth={2} />
                <SvgBiText lang={lang} x={0} y={-115} textAnchor="middle" fill="#0369A1" fontSize={18} fontWeight={800}>
                  {lang === 'ar' ? 'مريض هادئ (كسر)' : 'CALM PATIENT (FRACTURE)'}
                </SvgBiText>
              </g>

              {/* Loud VIP pushing past everyone with megaphone */}
              <g transform={`translate(${vipPushX}, 552)`}>
                <CartoonCharacter
                  x={0}
                  y={0}
                  scale={1.45}
                  role="sponsor"
                  mood="angry"
                  facing="left"
                  holding="megaphone"
                  bob={Math.sin(frame * 0.45) * 3}
                />
                {/* Megaphone acoustic shockwaves */}
                {[0, 0.33, 0.66].map((offset) => {
                  const p = (soundPulse + offset) % 1;
                  return (
                    <path
                      key={offset}
                      d={`M ${-65 - p * 95} ${-55 - p * 35} Q ${-85 - p * 110} -25, ${-65 - p * 95} ${5 + p * 35}`}
                      fill="none"
                      stroke="#DC2626"
                      strokeWidth={4}
                      opacity={1 - p}
                    />
                  );
                })}
                <CartoonSpeechBubble
                  x={0}
                  y={-152}
                  w={310}
                  text={lang === 'ar' ? 'عندي صداع! أنا أعرف المدير!' : 'Mild headache! I know the Director!'}
                  color="#BE123C"
                  bg="#FFF1F2"
                />
                {/* Red Jump-Line Arrow */}
                <path
                  d="M 85 110 Q 0 155, -260 110"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth={4}
                  strokeDasharray="10 8"
                />
              </g>

              {/* Bottom Narrative Strip */}
              <rect x={24} y={778} width={1752} height={82} rx={12} fill="#0F172A" />
              <SvgBiText lang={lang} x={900} y={828} textAnchor="middle" fill="#F8FAFC" fontSize={27} fontWeight={800}>
                {lang === 'ar'
                  ? 'بدون فرز موضوعي (Triage)، يدخل صاحب الصوت الأعلى أولاً ويبقى المريض الحرج ينتظر في الممر!'
                  : 'Without objective triage, the loudest visitor cuts the line while the critical patient waits!'}
              </SvgBiText>
            </svg>
          ) : (
            /* ================= ACT B: PLANT LOUDEST VOICE vs RIME QUEUE ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <defs>
                <linearGradient id="pumpBodyGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="50%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
                <linearGradient id="railGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#94A3B8" />
                </linearGradient>
              </defs>

              {/* LEFT HALF: LIVE FACTORY SCENE (Executive vs Boiler Pump + Planner) */}
              <rect x={22} y={18} width={710} height={742} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={22} y={660} width={710} height={100} fill="#E6E2D8" />
              <line x1={22} y1={660} x2={732} y2={660} stroke="#94A3B8" strokeWidth={2.5} />

              {/* Left Panel Header */}
              <rect x={44} y={38} width={666} height={54} rx={10} fill={isRimeActive ? '#ECFDF5' : '#FFF1F2'} stroke={isRimeActive ? '#0F766E' : '#BE123C'} strokeWidth={2} />
              <SvgBiText lang={lang} x={377} y={73} textAnchor="middle" fill={isRimeActive ? '#0F766E' : '#BE123C'} fontSize={23} fontWeight={800}>
                {isRimeActive
                  ? lang === 'ar'
                    ? 'بعد تفعيل RIME: الأرقام تحسم الأولوية بلا مجاملة'
                    : 'WITH RIME ACTIVE: NUMBERS SETTLE PRIORITY'
                  : lang === 'ar'
                    ? 'متلازمة الصوت الأعلى (Loudest Voice Syndrome)'
                    : 'THE LOUDEST VOICE SYNDROME'}
              </SvgBiText>

              {/* Boiler Feedwater Pump BLR-P101 (Top-Left Mechanical Unit) */}
              <g transform={`translate(${185 + pumpShake}, 224)`}>
                {/* Base Skid seated flush */}
                <rect x={-110} y={78} width={220} height={22} rx={4} fill="#334155" />
                {/* Discharge vertical pipe UP */}
                <rect x={-16} y={-88} width={32} height={60} fill="#475569" stroke="#1E293B" strokeWidth={2} />
                <rect x={-26} y={-94} width={52} height={12} rx={2} fill="#64748B" />
                {/* Suction horizontal pipe LEFT */}
                <rect x={-125} y={-14} width={58} height={28} fill="#475569" stroke="#1E293B" strokeWidth={2} />
                {/* Pump Volute Casing */}
                <circle cx={0} cy={0} r={66} fill="url(#pumpBodyGrad)" stroke={isRimeActive ? '#10B981' : '#DC2626'} strokeWidth={4} />
                <circle cx={0} cy={0} r={44} fill="#0F172A" />
                {/* Rotating Impeller */}
                <g transform={`rotate(${impellerDeg})`}>
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      d="M 0 0 Q 18 -14, 34 -4 L 30 6 Q 16 0, 0 6 Z"
                      fill={isRimeActive ? '#34D399' : '#F87171'}
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle cx={0} cy={0} r={10} fill="#CBD5E1" />
                </g>
                {/* Support Legs flush to skid */}
                <polygon points="-44,54 -62,78 -24,78 -18,62" fill="#334155" />
                <polygon points="44,54 62,78 24,78 18,62" fill="#334155" />

                {/* Vibration warning pulses when neglected */}
                {!isRimeActive && (
                  <circle
                    cx={0}
                    cy={0}
                    r={72 + soundPulse * 28}
                    fill="none"
                    stroke="#DC2626"
                    strokeWidth={3.5}
                    opacity={1 - soundPulse}
                  />
                )}
                <rect x={-110} y={110} width={220} height={54} rx={8} fill="#0F172A" />
                <text x={0} y={133} textAnchor="middle" fill="#F8FAFC" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  BLR-P101 • RIME = 81
                </text>
                <SvgBiText lang={lang} x={0} y={156} textAnchor="middle" fill={isRimeActive ? '#34D399' : '#FCA5A5'} fontSize={15} fontWeight={700}>
                  {isRimeActive
                    ? lang === 'ar' ? 'تتصدر الصف الأول فوراً!' : 'DISPATCHED #1!'
                    : lang === 'ar' ? 'تهتز وتنتظر في الصف 3!' : 'VIBRATING IN SLOT #3!'}
                </SvgBiText>
              </g>

              {/* Office AC Unit (Top-Right of Left Scene) */}
              <g transform="translate(555, 220)">
                <rect x={-115} y={-48} width={230} height={92} rx={12} fill="#F8FAFC" stroke="#64748B" strokeWidth={3} />
                <line x1={-90} y1={14} x2={90} y2={14} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
                <line x1={-90} y1={28} x2={90} y2={28} stroke="#CBD5E1" strokeWidth={4} strokeLinecap="round" />
                <circle cx={94} cy={-24} r={6} fill="#38BDF8" />
                <text x={-18} y={-18} textAnchor="middle" fill="#475569" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  ADM-AC02 • 2×3 = 6
                </text>
                <SvgBiText lang={lang} x={0} y={76} textAnchor="middle" fill="#475569" fontSize={18} fontWeight={800}>
                  {lang === 'ar' ? 'تجميل مكتب إداري (P4)' : 'Office AC Touch-Up (P4)'}
                </SvgBiText>
              </g>

              {/* Executive Yelling + Calm Planner */}
              <CartoonCharacter
                x={565}
                y={585}
                scale={1.32}
                role="sponsor"
                mood={isRimeActive ? 'worried' : 'angry'}
                facing="left"
                holding={isRimeActive ? 'none' : 'megaphone'}
                bob={!isRimeActive ? Math.sin(frame * 0.5) * 2.5 : 0}
              />
              {!isRimeActive && (
                <CartoonSpeechBubble
                  x={525}
                  y={442}
                  w={250}
                  text={lang === 'ar' ? 'ابعت الفنيين لمكتبي حالاً!' : 'Send techs to my office NOW!'}
                  color="#BE123C"
                  bg="#FFF1F2"
                />
              )}

              <CartoonCharacter
                x={185}
                y={585}
                scale={1.32}
                role="pm"
                mood={isRimeActive ? 'happy' : 'worried'}
                facing="right"
                holding="clipboard"
              />
              {isRimeActive && (
                <CartoonSpeechBubble
                  x={292}
                  y={458}
                  w={310}
                  text={lang === 'ar' ? 'الطلمبة 81 والمكتب 6... القرار رقمي!' : 'Pump is 81 vs Office 6 — objective!'}
                  color="#0F766E"
                  bg="#ECFDF5"
                />
              )}

              {/* RIGHT HALF: ANIMATED 4-TICKET MAGNETIC PRIORITY QUEUE */}
              <rect x={762} y={18} width={1016} height={742} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />

              {/* Queue Header Bar */}
              <rect x={792} y={40} width={956} height={78} rx={12} fill="#0F172A" />
              <SvgBiText lang={lang} x={1440} y={76} textAnchor="middle" fill="#F8FAFC" fontSize={26} fontWeight={800}>
                {isRimeActive
                  ? lang === 'ar' ? 'طابور الفرز الرياضي (مؤشر RIME)' : 'OBJECTIVE RIME PRIORITY QUEUE'
                  : lang === 'ar' ? 'طابور «الصوت الأعلى» (قبل تطبيق RIME)' : 'LOUDEST-VOICE QUEUE (BEFORE RIME)'}
              </SvgBiText>
              <text x={965} y={84} textAnchor="middle" fill={isRimeActive ? '#34D399' : '#F87171'} fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                {isRimeActive ? 'SORTED: RIME = ECR × WCR' : 'SORTED: WHO SHOUTS LOUDEST'}
              </text>

              {/* Magnetic Vertical Rails */}
              <rect x={820} y={142} width={8} height={520} rx={4} fill="url(#railGrad)" />
              <rect x={1712} y={142} width={8} height={520} rx={4} fill="url(#railGrad)" />

              {/* Rank Slot Numbers on Left Rail */}
              {[1, 2, 3, 4].map((rank, i) => (
                <g key={rank} transform={`translate(856, ${SLOT_Y[i] + 48})`}>
                  <circle cx={0} cy={0} r={24} fill={rank === 1 ? '#0F172A' : '#E2E8F0'} stroke="#64748B" strokeWidth={2} />
                  <text x={0} y={8} textAnchor="middle" fill={rank === 1 ? '#FFFFFF' : '#334155'} fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                    #{rank}
                  </text>
                </g>
              ))}

              {/* Animated Gliding Tickets */}
              {QUEUE_TICKETS.map((tk, idx) => {
                const startY = SLOT_Y[tk.loudestRank - 1];
                const endY = SLOT_Y[tk.rimeRank - 1];
                const currentY = startY + (endY - startY) * rimeTransition;
                const appearP = beatSpring(frame, plantFlipBeat + 14 + idx * 14, fps);
                const isVipJump = tk.blockedOnRime && !isRimeActive;

                return (
                  <g
                    key={tk.id}
                    opacity={appearP}
                    transform={`translate(902, ${currentY})`}
                  >
                    <rect
                      x={0}
                      y={0}
                      width={792}
                      height={102}
                      rx={12}
                      fill={tk.bgTint}
                      stroke={isVipJump ? '#DC2626' : tk.accent}
                      strokeWidth={isVipJump || (isRimeActive && tk.rimeRank === 1) ? 3.5 : 2}
                    />
                    {/* Color accent edge */}
                    <rect x={776} y={0} width={16} height={102} rx={4} fill={tk.accent} />

                    {/* RIME Score Box (Left) */}
                    <rect x={18} y={16} width={142} height={70} rx={10} fill="#0F172A" />
                    <text x={89} y={40} textAnchor="middle" fill="#94A3B8" fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
                      {`${tk.ecr} × ${tk.wcr} =`}
                    </text>
                    <text x={89} y={74} textAnchor="middle" fill={tk.rime >= 75 ? '#FB7185' : tk.rime >= 50 ? '#FBBF24' : tk.rime >= 25 ? '#38BDF8' : '#CBD5E1'} fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
                      {tk.rime}
                    </text>

                    {/* Ticket Codes & Title */}
                    <rect x={178} y={16} width={190} height={28} rx={6} fill="#FFFFFF" stroke={tk.accent} strokeWidth={1.2} />
                    <text x={273} y={35} textAnchor="middle" fill={tk.accent} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                      {`${tk.woCode} • ${tk.assetCode}`}
                    </text>

                    <SvgBiText lang={lang} x={752} y={45} textAnchor="end" fill="#0F172A" fontSize={26} fontWeight={800}>
                      {t(lang, tk.title)}
                    </SvgBiText>
                    <SvgBiText lang={lang} x={752} y={80} textAnchor="end" fill="#475569" fontSize={19} fontWeight={600}>
                      {t(lang, tk.requester)}
                    </SvgBiText>

                    <text x={182} y={78} textAnchor="start" fill={tk.accent} fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                      {tk.tag}
                    </text>

                    {/* Stamp Slam on Office AC after RIME Flip */}
                    {tk.blockedOnRime && isRimeActive && (
                      <StampSlam
                        x={400}
                        y={56}
                        width={254}
                        text={lang === 'ar' ? 'مرفوض القفز • مؤجل P4' : 'JUMP BLOCKED • P4'}
                        color="#BE123C"
                        fontSize={19}
                        fontFamily={IBM_ARABIC}
                        progress={stampP}
                        rtl={lang === 'ar'}
                      />
                    )}
                  </g>
                );
              })}

              {/* Bottom Myth-Buster Callout Banner */}
              <g opacity={mythP} transform={`translate(0, ${interpolate(mythP, [0, 1], [20, 0])})`}>
                <rect x={22} y={780} width={1756} height={82} rx={12} fill="#0F172A" stroke={EDITORIAL.redline} strokeWidth={2.5} />
                <rect x={1560} y={796} width={196} height={50} rx={8} fill={EDITORIAL.redline} />
                <SvgBiText lang={lang} x={1658} y={829} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                  {lang === 'ar' ? 'تبديد الخرافة' : 'MYTH BUSTED'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1534} y={830} textAnchor="end" fill="#F8FAFC" fontSize={24} fontWeight={700}>
                  {lang === 'ar'
                    ? 'إرضاء كل مدير يزعق يؤخّر الصيانة الحرجة... وبعد أسبوعين سيحاسبك نفس المدير على توقف الغلاية!'
                    : 'Chasing every loud VIP delays critical PM — weeks later the same director faults you for downtime!'}
                </SvgBiText>
              </g>
            </svg>
          )}
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
