import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY, TRIAGE_TRAYS } from './copy';

const TRAY_CENTERS_X = [255, 685, 1115, 1545];

export const Ch02MorningGatekeeping: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const phantomBeat = resolveBeat(subBeats, 'phantomWarn', durationInFrames, 0.12);
  const rejectBeat = resolveBeat(subBeats, 'trayReject', durationInFrames, 0.28);
  const dupBeat = resolveBeat(subBeats, 'trayDuplicate', durationInFrames, 0.44);
  const quickBeat = resolveBeat(subBeats, 'trayQuickfix', durationInFrames, 0.60);
  const authBeat = resolveBeat(subBeats, 'trayAuthorize', durationInFrames, 0.75);
  const ruleBeat = resolveBeat(subBeats, 'threeMinRule', durationInFrames, 0.89);

  const trayBeats = [rejectBeat, dupBeat, quickBeat, authBeat];

  // Determine currently highlighted tray index (-1 before first tray)
  let activeTrayIdx = -1;
  if (frame >= authBeat) activeTrayIdx = 3;
  else if (frame >= quickBeat) activeTrayIdx = 2;
  else if (frame >= dupBeat) activeTrayIdx = 1;
  else if (frame >= rejectBeat) activeTrayIdx = 0;

  const phantomP = beatSpring(frame, phantomBeat, fps);
  const ruleP = beatSpring(frame, ruleBeat, fps);
  const dashFlow = -(frame * 2.2) % 48;

  // Sweep of the 15-minute morning clock hand (0 -> 90 deg = 15 min)
  const clockDeg = interpolate(frame, [0, durationInFrames], [0, 90], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch02Title}
      figureCode="FIG 4.2.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="DAILY GATEKEEPING • 15-MIN SCREENING DESK"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: rejectBeat + 20, scale: 1.03, x: 42, y: -12 },
          { frame: dupBeat + 20, scale: 1.03, x: 14, y: -12 },
          { frame: quickBeat + 20, scale: 1.03, x: -14, y: -12 },
          { frame: authBeat + 20, scale: 1.04, x: -42, y: -12 },
          { frame: ruleBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '12px 20px 16px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <defs>
              <linearGradient id="hopperGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
            </defs>

            {/* ================= TOP ROW: 15-MIN CLOCK + 50 WR INTAKE + PHANTOM WARNING ================= */}
            {/* Left: 15-Minute Mechanical Stopwatch */}
            <g transform="translate(160, 102)">
              <circle cx={0} cy={0} r={68} fill="#FFFFFF" stroke="#0F172A" strokeWidth={5} />
              {/* Green 15-min arc (12 o'clock to 3 o'clock) */}
              <path d="M 0 0 L 0 -58 A 58 58 0 0 1 58 0 Z" fill="rgba(15, 118, 110, 0.22)" />
              <path d="M 0 -58 A 58 58 0 0 1 58 0" fill="none" stroke="#0F766E" strokeWidth={8} strokeLinecap="round" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
                <line
                  key={a}
                  x1={0}
                  y1={-60}
                  x2={0}
                  y2={-51}
                  stroke="#475569"
                  strokeWidth={a % 90 === 0 ? 3.5 : 2}
                  transform={`rotate(${a})`}
                />
              ))}
              {/* Moving Minute Hand */}
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={-44}
                stroke="#BE123C"
                strokeWidth={5}
                strokeLinecap="round"
                transform={`rotate(${clockDeg})`}
              />
              <circle cx={0} cy={0} r={7} fill="#0F172A" />
              <rect x={-82} y={76} width={164} height={32} rx={8} fill="#0F172A" />
              <text x={0} y={98} textAnchor="middle" fill="#34D399" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                15 MIN / DAY
              </text>
            </g>

            {/* Center: 50 Incoming WR Gatekeeper Funnel Desk */}
            <g transform="translate(566, 34)">
              <rect x={0} y={0} width={664} height={164} rx={16} fill="url(#hopperGrad)" stroke="#38BDF8" strokeWidth={2.5} />
              <text x={332} y={36} textAnchor="middle" fill="#38BDF8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                CMMS INBOX • MORNING SCREENING DESK
              </text>
              <g transform="translate(26, 56)">
                <rect x={0} y={0} width={156} height={84} rx={10} fill="#1E293B" stroke="#F59E0B" strokeWidth={2} />
                <text x={78} y={50} textAnchor="middle" fill="#FBBF24" fontSize={44} fontWeight={800} fontFamily={IBM_MONO}>
                  50
                </text>
                <text x={78} y={74} textAnchor="middle" fill="#CBD5E1" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                  RAW REQUESTS (WR)
                </text>
              </g>
              <SvgBiText lang={lang} x={636} y={96} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                {lang === 'ar' ? 'اجتماع حراسة البوابة الصباحي' : 'Daily Gatekeeping Meeting'}
              </SvgBiText>
              <SvgBiText lang={lang} x={636} y={132} textAnchor="end" fill="#CBD5E1" fontSize={18} fontWeight={600}>
                {lang === 'ar' ? 'المخطط + ممثل التشغيل: تصفية الضوضاء قبل التخطيط' : 'Planner + Operations Lead: filter noise before planning'}
              </SvgBiText>
            </g>

            {/* Right: Phantom Backlog Warning Badge */}
            <g opacity={phantomP} transform={`translate(1258, ${46 + interpolate(phantomP, [0, 1], [-18, 0])})`}>
              <rect x={0} y={0} width={508} height={140} rx={14} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.5} />
              <rect x={312} y={14} width={178} height={32} rx={6} fill="#BE123C" />
              <text x={401} y={35} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                PHANTOM BACKLOG
              </text>
              <SvgBiText lang={lang} x={486} y={78} textAnchor="end" fill="#9F1239" fontSize={23} fontWeight={800}>
                {lang === 'ar' ? 'بدون تصفية = تراكم وهمي قاتل!' : 'No screening = Phantom Backlog!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={486} y={114} textAnchor="end" fill="#475569" fontSize={18} fontWeight={600}>
                {lang === 'ar' ? '76% من البلاغات الخام مكررة أو تجميلية أو بسيطة' : '76% of raw tickets are duplicates, cosmetic, or quick fixes'}
              </SvgBiText>
            </g>

            {/* ================= ANIMATED SANKEY CONDUITS TO 4 MAGNETIC TRAYS ================= */}
            {TRIAGE_TRAYS.map((tray, idx) => {
              const tx = TRAY_CENTERS_X[idx];
              const startX = 760 + idx * 92;
              const isUnlocked = frame >= trayBeats[idx];
              const isFocused = activeTrayIdx === idx;
              const pathD = `M ${startX} 198 C ${startX} 290, ${tx} 245, ${tx} 336`;

              return (
                <g key={tray.id}>
                  {/* Conduit track */}
                  <path
                    d={pathD}
                    fill="none"
                    stroke={isUnlocked ? tray.color : '#CBD5E1'}
                    strokeWidth={isFocused ? 14 : 9}
                    opacity={isUnlocked ? (isFocused ? 0.35 : 0.22) : 0.4}
                  />
                  {/* Flowing animated ticket dashes */}
                  {isUnlocked && (
                    <path
                      d={pathD}
                      fill="none"
                      stroke={tray.color}
                      strokeWidth={isFocused ? 6 : 4}
                      strokeDasharray="16 32"
                      strokeDashoffset={dashFlow}
                      strokeLinecap="round"
                    />
                  )}
                  {/* Junction percentage pill */}
                  {isUnlocked && (
                    <g transform={`translate(${(startX + tx) / 2}, 266)`}>
                      <rect x={-44} y={-19} width={88} height={38} rx={19} fill={tray.color} />
                      <text x={0} y={7} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                        {tray.pct}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* ================= FOUR MAGNETIC PLANNING TRAYS ================= */}
            {TRIAGE_TRAYS.map((tray, idx) => {
              const cx = TRAY_CENTERS_X[idx];
              const p = beatSpring(frame, trayBeats[idx], fps);
              const isFocused = activeTrayIdx === idx;
              const dimOthers = activeTrayIdx !== -1 && !isFocused;
              const cardW = 398;
              const cardH = 408;

              return (
                <g
                  key={tray.id}
                  opacity={Math.max(0.22, p * (dimOthers ? 0.62 : 1))}
                  transform={`translate(${cx - cardW / 2}, ${336 + interpolate(p, [0, 1], [28, 0])})`}
                >
                  {/* Tray steel magnetic rim */}
                  <rect
                    x={0}
                    y={0}
                    width={cardW}
                    height={cardH}
                    rx={16}
                    fill={tray.bgTint}
                    stroke={tray.color}
                    strokeWidth={isFocused ? 4 : 2.2}
                  />
                  {/* Tray top header band */}
                  <rect x={0} y={0} width={cardW} height={68} rx={14} fill={tray.color} />
                  <text x={24} y={42} fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                    {tray.code}
                  </text>
                  <rect x={cardW - 148} y={14} width={128} height={40} rx={8} fill="rgba(15,23,42,0.28)" />
                  <text x={cardW - 84} y={42} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
                    {`${tray.count} WR`}
                  </text>

                  {/* Tray Title */}
                  <SvgBiText lang={lang} x={cardW / 2} y={108} textAnchor="middle" fill="#0F172A" fontSize={25} fontWeight={800}>
                    {t(lang, tray.title)}
                  </SvgBiText>

                  {/* Unique Visual Icon Illustration inside Each Tray (Zero Generic Boxes!) */}
                  <g transform={`translate(${cardW / 2}, 182)`}>
                    {tray.id === 'reject' && (
                      <g>
                        {/* Transparent notice envelope + X badge */}
                        <rect x={-72} y={-36} width={144} height={76} rx={10} fill="#FFFFFF" stroke="#64748B" strokeWidth={2.5} />
                        <polyline points="-72,-32 0,10 72,-32" fill="none" stroke="#64748B" strokeWidth={2.5} />
                        <circle cx={64} cy={-30} r={20} fill="#BE123C" />
                        <line x1={55} y1={-39} x2={73} y2={-21} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
                        <line x1={73} y1={-39} x2={55} y2={-21} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" />
                      </g>
                    )}
                    {tray.id === 'duplicate' && (
                      <g>
                        {/* 3 Shift Reports merging into 1 Parent WO */}
                        {[-96, 0, 96].map((ox, i) => (
                          <g key={i}>
                            <rect x={ox - 34} y={-44} width={68} height={32} rx={6} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={2} />
                            <text x={ox} y={-23} textAnchor="middle" fill="#5B21B6" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                              {`SH-${i + 1}`}
                            </text>
                            <line x1={ox} y1={-12} x2={0} y2={14} stroke="#7C3AED" strokeWidth={2.5} />
                          </g>
                        ))}
                        <rect x={-112} y={14} width={224} height={34} rx={8} fill="#7C3AED" />
                        <text x={0} y={36} textAnchor="middle" fill="#FFFFFF" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
                          1 PARENT WO (P-104)
                        </text>
                      </g>
                    )}
                    {tray.id === 'quickfix' && (
                      <g>
                        {/* Fast <30 min gauge + wrench icon */}
                        <circle cx={-48} cy={0} r={38} fill="#FFFFFF" stroke="#D97706" strokeWidth={3} />
                        <path d="M -48 0 L -48 -32 A 32 32 0 0 1 -48 32 Z" fill="rgba(217,119,6,0.22)" />
                        <text x={-48} y={7} textAnchor="middle" fill="#B45309" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                          30m
                        </text>
                        <rect x={6} y={-28} width={118} height={56} rx={10} fill="#FEF3C7" stroke="#D97706" strokeWidth={2} />
                        <text x={65} y={-3} textAnchor="middle" fill="#92400E" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                          OPERATOR
                        </text>
                        <text x={65} y={18} textAnchor="middle" fill="#92400E" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                          MINOR WO
                        </text>
                      </g>
                    )}
                    {tray.id === 'authorize' && (
                      <g>
                        {/* Official Authorized WO Card with Checkmark Seal */}
                        <rect x={-105} y={-40} width={210} height={82} rx={10} fill="#0F172A" stroke="#10B981" strokeWidth={3} />
                        <text x={-15} y={-8} textAnchor="middle" fill="#34D399" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                          WO + RIME
                        </text>
                        <text x={-15} y={20} textAnchor="middle" fill="#E2E8F0" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                          TO PLANNER DESK
                        </text>
                        <circle cx={72} cy={0} r={24} fill="#10B981" />
                        <path d="M 60 0 L 68 9 L 84 -9" fill="none" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
                      </g>
                    )}
                  </g>

                  {/* Sample Line */}
                  <rect x={20} y={248} width={cardW - 40} height={60} rx={8} fill="#FFFFFF" stroke="rgba(15,23,42,0.12)" />
                  <SvgBiText lang={lang} x={cardW / 2} y={284} textAnchor="middle" fill="#334155" fontSize={17} fontWeight={700}>
                    {t(lang, tray.sample)}
                  </SvgBiText>

                  {/* Governance Rule Pill */}
                  <rect x={20} y={322} width={cardW - 40} height={68} rx={8} fill="#0F172A" />
                  <SvgBiText lang={lang} x={cardW / 2} y={362} textAnchor="middle" fill="#F8FAFC" fontSize={16} fontWeight={700}>
                    {t(lang, tray.rule)}
                  </SvgBiText>
                </g>
              );
            })}

            {/* ================= BOTTOM RULE BAR: 3-MINUTE MEETING RULE ================= */}
            <g opacity={ruleP} transform={`translate(0, ${interpolate(ruleP, [0, 1], [18, 0])})`}>
              <rect x={56} y={774} width={1688} height={82} rx={12} fill="#0F172A" stroke="#1482DB" strokeWidth={2.5} />
              <rect x={1482} y={790} width={238} height={50} rx={8} fill="#1482DB" />
              <SvgBiText lang={lang} x={1601} y={823} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? 'قاعدة الـ 3 دقائق' : '3-MINUTE RULE'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1454} y={824} textAnchor="end" fill="#F8FAFC" fontSize={24} fontWeight={700}>
                {lang === 'ar'
                  ? 'أي طلب يتجاوز نقاشه 3 دقائق يُؤجل لتفتيش ميداني سريع بعد الاجتماع حتى لا تتعطل التذاكر التسع والأربعون!'
                  : 'Any request needing over 3 minutes is deferred to a post-meeting walkdown so the other 49 never stall!'}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
