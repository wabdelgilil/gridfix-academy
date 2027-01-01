import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

const WEEK_SLOTS = [
  { day: 'SUN', arDay: 'الأحد', job: 'PM-102', descAr: 'فحص طلمبة التبريد', descEn: 'Chiller PM' },
  { day: 'MON', arDay: 'الاثنين', job: 'CBM-204', descAr: 'مسار اهتزاز المحامل', descEn: 'CBM Route' },
  { day: 'TUE', arDay: 'الثلاثاء', job: 'WO-408', descAr: 'صيانة صمام مساعد', descEn: 'Aux Valve Repair' },
  { day: 'WED', arDay: 'الأربعاء', job: 'PM-118', descAr: 'معايرة حساسات الضغط', descEn: 'Pressure Calib' },
  { day: 'THU', arDay: 'الخميس', job: 'WO-415', descAr: 'استبدال سيور ناقلة', descEn: 'Belt Replace' },
];

const FOUR_CONTROLS = [
  { num: '01', ar: 'توقيع مشترك (صيانة + تشغيل)', en: 'Joint Sign-Off (Maint + Ops)' },
  { num: '02', ar: 'تسمية المهمة المزاحة لـ W+1', en: 'Name Displaced Job to W+1' },
  { num: '03', ar: 'حظر التسلل الصامت على أمر الطوارئ', en: 'Ban Silent Scope Piggybacking' },
  { num: '04', ar: 'مراجعة أسبوعية للانحرافات', en: 'Weekly Break-In Root Review' },
];

export const Ch04FrozenScheduleBreakIn: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const frozenBeat = resolveBeat(subBeats, 'frozenWeek', durationInFrames, 0.08);
  const twoCondBeat = resolveBeat(subBeats, 'twoConditions', durationInFrames, 0.23);
  const brkBottleneckBeat = resolveBeat(subBeats, 'brkBottleneck', durationInFrames, 0.40);
  const displaceBeat = resolveBeat(subBeats, 'displaceWo', durationInFrames, 0.56);
  const brkVipBeat = resolveBeat(subBeats, 'brkVipBlock', durationInFrames, 0.70);
  const controlsBeat = resolveBeat(subBeats, 'fourControls', durationInFrames, 0.84);

  const isVipPhase = frame >= brkVipBeat;
  const isBottleneckPhase = frame >= brkBottleneckBeat && !isVipPhase;

  // Barrier arm angle: 0 deg = closed horizontal, -68 deg = open lifted!
  const gateOpenProgress = isBottleneckPhase
    ? beatProgress(frame, brkBottleneckBeat + 18, 28)
    : isVipPhase
      ? 1 - beatProgress(frame, brkVipBeat, 18)
      : 0;
  const armDeg = -68 * gateOpenProgress;

  // Conservation of Hours: WO-408 lifts out of TUE slot (x=756, y=172, w=276) and arcs to W+1 tray (x=1432, y=492)
  const displaceP = beatProgress(frame, displaceBeat, 44);
  const wo408X = interpolate(displaceP, [0, 1], [756, 1432]);
  const wo408Y = interpolate(displaceP, [0, 0.5, 1], [172, 108, 492]);

  // BRK-02 glides into Tuesday slot after gate opens
  const brk02EnterP = beatProgress(frame, displaceBeat + 8, 36);
  const brk02X = interpolate(brk02EnterP, [0, 1], [630, 756], { easing: Easing.out(Easing.cubic) });
  const brk02Y = interpolate(brk02EnterP, [0, 1], [496, 172], { easing: Easing.out(Easing.cubic) });

  // VIP ticket BRK-03 bounces off closed gate and routes to W+1
  const vipMoveP = beatProgress(frame, brkVipBeat + 16, 48);
  const vipX = interpolate(vipMoveP, [0, 0.45, 1], [620, 790, 1432]);
  const vipY = interpolate(vipMoveP, [0, 0.45, 1], [520, 520, 616]);

  const allowStampP = beatSpring(frame, brkBottleneckBeat + 34, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const blockStampP = beatSpring(frame, brkVipBeat + 36, fps, { damping: 14, stiffness: 180, mass: 0.8 });
  const condP = beatSpring(frame, twoCondBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch04Title}
      figureCode="FIG 4.2.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="FROZEN SCHEDULE • BREAK-IN GATE GOVERNANCE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: brkBottleneckBeat + 40, scale: 1.03, x: 20, y: -10 },
          { frame: displaceBeat + 40, scale: 1.02, x: -16, y: 8 },
          { frame: brkVipBeat + 40, scale: 1.03, x: -10, y: -14 },
          { frame: controlsBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '12px 22px 16px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* ================= TOP: MAGNETIC FROZEN WEEKLY WALLBOARD (SUN -> THU) ================= */}
            <g opacity={beatSpring(frame, frozenBeat, fps)}>
              <rect x={28} y={20} width={1744} height={352} rx={16} fill="#FBF9F5" stroke="#0F172A" strokeWidth={2.5} />
              {/* Board Header Bar */}
              <rect x={28} y={20} width={1744} height={66} rx={14} fill="#0F172A" />
              <rect x={52} y={35} width={274} height={36} rx={8} fill="#0284C7" />
              <text x={189} y={59} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                FROZEN • 100% NET HOURS
              </text>
              <SvgBiText lang={lang} x={1742} y={62} textAnchor="end" fill="#F8FAFC" fontSize={25} fontWeight={800}>
                {lang === 'ar'
                  ? 'لوحة الجدول الأسبوعي المجمَّد (الأحد ← الخميس) — كل الحزم مُجهَّزة بالكامل'
                  : 'Frozen Weekly Wallboard (Sun → Thu) — 100% Net Crew Hours Kitted'}
              </SvgBiText>

              {/* 5 Day Columns */}
              {WEEK_SLOTS.map((slot, i) => {
                const sx = 66 + i * 336;
                const isTuesday = i === 2;
                return (
                  <g key={slot.day} transform={`translate(${sx}, 106)`}>
                    <rect
                      x={0}
                      y={0}
                      width={312}
                      height={244}
                      rx={12}
                      fill={isTuesday && frame >= displaceBeat ? '#FFFBEB' : '#F1F5F9'}
                      stroke={isTuesday && frame >= displaceBeat ? '#D97706' : '#CBD5E1'}
                      strokeWidth={isTuesday && frame >= displaceBeat ? 3 : 2}
                    />
                    <rect x={0} y={0} width={312} height={44} rx={10} fill="#334155" />
                    <text x={22} y={28} fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                      {slot.day}
                    </text>
                    <SvgBiText lang={lang} x={290} y={29} textAnchor="end" fill="#FFFFFF" fontSize={19} fontWeight={800}>
                      {lang === 'ar' ? slot.arDay : slot.day}
                    </SvgBiText>

                    {/* Standard Job Ticket (except TUE WO-408 which animates out!) */}
                    {!isTuesday && (
                      <g transform="translate(18, 66)">
                        <rect x={0} y={0} width={276} height={154} rx={10} fill="#FFFFFF" stroke="#0284C7" strokeWidth={2} />
                        {/* Magnet Pin */}
                        <circle cx={138} cy={-2} r={8} fill="#1482DB" />
                        <text x={138} y={40} textAnchor="middle" fill="#0284C7" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                          {slot.job}
                        </text>
                        <SvgBiText lang={lang} x={138} y={84} textAnchor="middle" fill="#0F172A" fontSize={20} fontWeight={800}>
                          {lang === 'ar' ? slot.descAr : slot.descEn}
                        </SvgBiText>
                        <rect x={44} y={108} width={188} height={30} rx={6} fill="#ECFDF5" />
                        <text x={138} y={128} textAnchor="middle" fill="#0F766E" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                          KITTED • LOCKED
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>

            {/* ================= MIDDLE: SECURITY BARRIER GATE + 2 AUTHORIZED KEYS + W+1 TRAY ================= */}
            {/* Left-Center: Two Authorized Keys Panel */}
            <g opacity={condP} transform="translate(28, 396)">
              <rect x={0} y={0} width={540} height={336} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
              <rect x={0} y={0} width={540} height={52} rx={14} fill="#1E293B" />
              <SvgBiText lang={lang} x={516} y={34} textAnchor="end" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? 'شرطا كسر الجدول الوحيدان (SMRP)' : 'Only 2 Legal Break-In Keys (SMRP)'}
              </SvgBiText>

              {/* Key 1: Safety / Env */}
              <g transform="translate(20, 74)">
                <rect x={0} y={0} width={500} height={110} rx={12} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.2} />
                <rect x={16} y={16} width={96} height={78} rx={10} fill="#BE123C" />
                <text x={64} y={52} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  KEY 01
                </text>
                <text x={64} y={76} textAnchor="middle" fill="#FECDD3" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                  RIME 95+
                </text>
                <SvgBiText lang={lang} x={480} y={46} textAnchor="end" fill="#9F1239" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'خطر داهم على السلامة أو البيئة' : 'Imminent Safety / Env Hazard'}
                </SvgBiText>
                <SvgBiText lang={lang} x={480} y={82} textAnchor="end" fill="#475569" fontSize={17} fontWeight={600}>
                  {lang === 'ar' ? 'تسريب غاز، بخار حار، صمام أمان غلاية' : 'Gas leak, hot steam, stuck boiler PSV'}
                </SvgBiText>
              </g>

              {/* Key 2: Bottleneck Halt */}
              <g transform="translate(20, 204)">
                <rect x={0} y={0} width={500} height={110} rx={12} fill="#FFFBEB" stroke="#D97706" strokeWidth={2.2} />
                <rect x={16} y={16} width={96} height={78} rx={10} fill="#D97706" />
                <text x={64} y={52} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                  KEY 02
                </text>
                <text x={64} y={76} textAnchor="middle" fill="#FEF3C7" fontSize={14} fontWeight={700} fontFamily={IBM_MONO}>
                  RIME 75+
                </text>
                <SvgBiText lang={lang} x={480} y={46} textAnchor="end" fill="#92400E" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'توقف كامل لمعدة خانقة بالإنتاج' : 'Full Stoppage on Bottleneck Asset'}
                </SvgBiText>
                <SvgBiText lang={lang} x={480} y={82} textAnchor="end" fill="#475569" fontSize={17} fontWeight={600}>
                  {lang === 'ar' ? 'خسارة إنتاج فورية تفوق تكلفة الإزاحة' : 'Direct hourly loss far exceeding displacement'}
                </SvgBiText>
              </g>
            </g>

            {/* Center: Mechanical Security Barrier Gate */}
            <g transform="translate(596, 396)">
              <rect x={0} y={0} width={776} height={336} rx={16} fill="#F8FAFC" stroke={EDITORIAL.rule} strokeWidth={2} />
              <text x={388} y={38} textAnchor="middle" fill="#475569" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                SCHEDULE BREAK-IN CHECKPOINT • TUESDAY LIVE TEST
              </text>

              {/* Gate Pedestal */}
              <rect x={96} y={190} width={64} height={116} rx={8} fill="#334155" stroke="#0F172A" strokeWidth={3} />
              <circle cx={128} cy={222} r={14} fill={gateOpenProgress > 0.5 ? '#10B981' : '#DC2626'} />

              {/* Rotating Barrier Arm */}
              <g transform={`translate(128, 222) rotate(${armDeg})`}>
                <rect x={0} y={-11} width={370} height={22} rx={6} fill="#FFFFFF" stroke="#0F172A" strokeWidth={2.5} />
                {[28, 92, 156, 220, 284].map((rx) => (
                  <polygon key={rx} points={`${rx},-10 ${rx + 28},-10 ${rx + 14},10 ${rx - 14},10`} fill="#DC2626" />
                ))}
              </g>

              {/* Joint Sign-Off Badge shown cleanly during Bottleneck Approved phase */}
              {isBottleneckPhase && frame >= displaceBeat + 12 && (
                <g opacity={beatSpring(frame, displaceBeat + 12, fps)} transform="translate(465, 228)">
                  <rect x={0} y={0} width={286} height={84} rx={10} fill="#ECFDF5" stroke="#0F766E" strokeWidth={2.2} />
                  <SvgBiText lang={lang} x={143} y={34} textAnchor="middle" fill="#0F766E" fontSize={18} fontWeight={800}>
                    {lang === 'ar' ? 'توقيع مشترك موثَّق' : 'JOINT SIGN-OFF LOGGED'}
                  </SvgBiText>
                  <SvgBiText lang={lang} x={143} y={64} textAnchor="middle" fill="#334155" fontSize={16} fontWeight={700}>
                    {lang === 'ar' ? 'مدير الصيانة + مدير التشغيل' : 'Maintenance + Operations Mgr'}
                  </SvgBiText>
                </g>
              )}

              {/* Gate Status Stamp */}
              {isBottleneckPhase && (
                <StampSlam
                  x={520}
                  y={128}
                  width={310}
                  text={lang === 'ar' ? 'كسر مسموح • RIME 84' : 'BREAK ALLOWED • RIME 84'}
                  color="#0F766E"
                  fontSize={22}
                  fontFamily={IBM_ARABIC}
                  progress={allowStampP}
                  rtl={lang === 'ar'}
                />
              )}
              {isVipPhase && (
                <StampSlam
                  x={490}
                  y={128}
                  width={330}
                  text={lang === 'ar' ? 'ممنوع الكسر • انتظر W+1' : 'BLOCKED • ROUTE TO W+1'}
                  color="#BE123C"
                  fontSize={22}
                  fontFamily={IBM_ARABIC}
                  progress={blockStampP}
                  rtl={lang === 'ar'}
                />
              )}
            </g>

            {/* Right: Next Week (W+1) Deferred Tray */}
            <g transform="translate(1400, 396)">
              <rect x={0} y={0} width={372} height={336} rx={16} fill="#F0F9FF" stroke="#0284C7" strokeWidth={2.5} />
              <rect x={0} y={0} width={372} height={54} rx={14} fill="#0284C7" />
              <SvgBiText lang={lang} x={186} y={35} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? 'صينية الأسبوع القادم (W+1)' : 'Next Week Tray (W+1)'}
              </SvgBiText>
              <SvgBiText lang={lang} x={186} y={84} textAnchor="middle" fill="#0369A1" fontSize={16} fontWeight={700}>
                {lang === 'ar' ? 'لا شيء يُحذف... الكل مُسجَّل' : 'Nothing silently dropped'}
              </SvgBiText>
            </g>

            {/* ================= MOVING TICKET #1: WO-408 (Displaced cleanly from TUE -> W+1) ================= */}
            <g transform={`translate(${wo408X}, ${wo408Y})`}>
              <rect
                x={0}
                y={0}
                width={276}
                height={108}
                rx={10}
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth={2.5}
              />
              <text x={16} y={34} fill="#0284C7" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                WO-408
              </text>
              <SvgBiText lang={lang} x={260} y={35} textAnchor="end" fill="#0F172A" fontSize={17} fontWeight={800}>
                {lang === 'ar' ? 'صيانة صمام مساعد' : 'Aux Valve Repair'}
              </SvgBiText>
              <rect x={16} y={56} width={244} height={36} rx={6} fill={displaceP > 0.8 ? '#E0F2FE' : '#ECFDF5'} />
              <SvgBiText lang={lang} x={138} y={80} textAnchor="middle" fill={displaceP > 0.8 ? '#0369A1' : '#0F766E'} fontSize={15} fontWeight={800}>
                {displaceP > 0.8
                  ? lang === 'ar' ? 'مُرحَّل رسمياً لـ W+1' : 'Officially moved to W+1'
                  : lang === 'ar' ? 'مجدول الثلاثاء • جاهز' : 'Scheduled TUE • Kitted'}
              </SvgBiText>
            </g>

            {/* ================= MOVING TICKET #2: BRK-02 (Bottleneck Halt RIME 84 -> enters TUE!) ================= */}
            {frame >= brkBottleneckBeat && (
              <g opacity={beatSpring(frame, brkBottleneckBeat, fps)} transform={`translate(${brk02X}, ${brk02Y})`}>
                <rect x={0} y={0} width={276} height={154} rx={10} fill="#FFFBEB" stroke="#D97706" strokeWidth={3.5} />
                <rect x={14} y={14} width={118} height={30} rx={6} fill="#BE123C" />
                <text x={73} y={34} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                  BRK-02 • 84
                </text>
                <SvgBiText lang={lang} x={262} y={76} textAnchor="end" fill="#92400E" fontSize={20} fontWeight={800}>
                  {lang === 'ar' ? 'توقف سير التعبئة' : 'Bottleneck Halt'}
                </SvgBiText>
                <SvgBiText lang={lang} x={138} y={108} textAnchor="middle" fill="#BE123C" fontSize={17} fontWeight={800}>
                  {lang === 'ar' ? 'خسارة تفوق 20,000$/ساعة' : 'Loss over $20,000 / hr'}
                </SvgBiText>
                <rect x={24} y={120} width={228} height={24} rx={5} fill="#ECFDF5" />
                <text x={138} y={137} textAnchor="middle" fill="#0F766E" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                  AUTHORIZED BREAK-IN
                </text>
              </g>
            )}

            {/* ================= MOVING TICKET #3: BRK-03 (VIP Office RIME 12 -> deflected to W+1!) ================= */}
            {frame >= brkVipBeat && (
              <g opacity={beatSpring(frame, brkVipBeat, fps)} transform={`translate(${vipX}, ${vipY})`}>
                <rect x={0} y={0} width={276} height={96} rx={10} fill="#FFFFFF" stroke="#BE123C" strokeWidth={2.5} />
                <rect x={14} y={12} width={110} height={28} rx={6} fill="#475569" />
                <text x={69} y={31} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={800} fontFamily={IBM_MONO}>
                  BRK-03 • 12
                </text>
                <SvgBiText lang={lang} x={262} y={33} textAnchor="end" fill="#0F172A" fontSize={17} fontWeight={800}>
                  {lang === 'ar' ? 'طلب مكتب إداري' : 'VIP Office Ask'}
                </SvgBiText>
                <SvgBiText lang={lang} x={138} y={74} textAnchor="middle" fill="#BE123C" fontSize={16} fontWeight={800}>
                  {lang === 'ar' ? 'لا كسر للجدول ← W+1' : 'Denied break-in → W+1'}
                </SvgBiText>
              </g>
            )}

            {/* ================= BOTTOM: 4 GOVERNANCE CONTROLS STRIP ================= */}
            <g transform="translate(28, 756)">
              {FOUR_CONTROLS.map((ctrl, idx) => {
                const p = beatSpring(frame, controlsBeat + idx * 14, fps);
                const cx = idx * 442;
                return (
                  <g key={ctrl.num} opacity={p} transform={`translate(${cx}, ${interpolate(p, [0, 1], [18, 0])})`}>
                    <rect x={0} y={0} width={420} height={98} rx={12} fill="#0F172A" stroke="#38BDF8" strokeWidth={1.8} />
                    <rect x={14} y={24} width={52} height={50} rx={8} fill="#1482DB" />
                    <text x={40} y={56} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                      {ctrl.num}
                    </text>
                    <SvgBiText lang={lang} x={400} y={58} textAnchor="end" fill="#F8FAFC" fontSize={20} fontWeight={800}>
                      {lang === 'ar' ? ctrl.ar : ctrl.en}
                    </SvgBiText>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
