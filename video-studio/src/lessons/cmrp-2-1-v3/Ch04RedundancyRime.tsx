import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch04RedundancyRime: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const soloBeat = resolveBeat(subBeats, 'pidSolo', durationInFrames, 0.08);
  const standbyBeat = resolveBeat(subBeats, 'pidStandby', durationInFrames, 0.34);
  const drainBeat = resolveBeat(subBeats, 'pumpDrain', durationInFrames, 0.56);
  const rimeBeat = resolveBeat(subBeats, 'rimeJump', durationInFrames, 0.78);

  const hasStandby = frame >= standbyBeat;
  const standbyP = beatProgress(frame, standbyBeat, 30);
  const isRimeAct = frame >= drainBeat;
  const spillP = beatProgress(frame, rimeBeat - 120, 48);
  const jumpP = beatSpring(frame, rimeBeat, fps, { damping: 14, stiffness: 170, mass: 0.85 });

  const flowDash = -((frame * 2.2) % 24);
  const needleAngle = interpolate(jumpP, [0, 1], [-68, 72]);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch04Title}
      figureCode="FIG 2.1.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="P&ID CONTEXT • RIME = CRITICALITY × URGENCY"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: soloBeat + 120, scale: 1.02, x: 0, y: 6 },
          { frame: standbyBeat + 40, scale: 1.03, x: -16, y: 0 },
          { frame: drainBeat - 15, scale: 1.0, x: 0, y: 0 },
          { frame: drainBeat + 20, scale: 1.0, x: 0, y: 0 },
          { frame: rimeBeat + 40, scale: 1.025, x: -18, y: 4 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          {!isRimeAct ? (
            /* ================= ACT A: P&ID PASTEURIZATION LINE HX-201 ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <rect x={24} y={18} width={1752} height={106} rx={16} fill="#0F172A" />
              <SvgBiText lang={lang} x={1740} y={62} textAnchor="end" fill="#FFFFFF" fontSize={28} fontWeight={800}>
                {lang === 'ar'
                  ? 'الحرجية صفة الوظيفة وسياق التشغيل — وليست صفة المعدن أو فاتورة الشراء!'
                  : 'Criticality Belongs to Function & Operating Context — Never to Steel or Price!'}
              </SvgBiText>
              <text x={58} y={66} fill="#38BDF8" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                P&ID // LINE-PST-04 (HX-201)
              </text>
              <text x={58} y={98} fill={hasStandby ? '#34D399' : '#FB7185'} fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                {hasStandby ? 'MODE: 1+1 INSTALLED STANDBY (TIER B)' : 'MODE: SINGLE POINT OF FAILURE (TIER A)'}
              </text>

              {/* Left Big P&ID Schematic Canvas */}
              <rect x={24} y={148} width={1180} height={592} rx={16} fill="#FBF9F5" stroke={hasStandby ? '#059669' : '#BE123C'} strokeWidth={3} />

              {/* Tank TK-101 */}
              <g transform="translate(88, 344)">
                <rect x={0} y={0} width={136} height={186} rx={14} fill="#334155" stroke="#0F172A" strokeWidth={3} />
                <rect x={10} y={66} width={116} height={108} rx={8} fill="#0284C7" opacity={0.85} />
                <text x={68} y={42} textAnchor="middle" fill="#F8FAFC" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  TK-101
                </text>
                <SvgBiText lang={lang} x={68} y={222} textAnchor="middle" fill="#334155" fontSize={19} fontWeight={800}>
                  {lang === 'ar' ? 'خزان التغذية' : 'Feed Tank'}
                </SvgBiText>
              </g>

              {/* Suction Main Header */}
              <line x1={224} y1={436} x2={340} y2={436} stroke="#0284C7" strokeWidth={10} />
              <line x1={224} y1={436} x2={340} y2={436} stroke="#E0F2FE" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={flowDash} />

              {/* Branch A: P-101A Active */}
              <path d="M 340 436 L 340 296 L 548 296" fill="none" stroke={hasStandby ? '#0284C7' : '#DC2626'} strokeWidth={10} />
              <path d="M 340 436 L 340 296 L 548 296" fill="none" stroke="#E0F2FE" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={flowDash} />
              <path d="M 664 296 L 876 296 L 876 436" fill="none" stroke={hasStandby ? '#0284C7' : '#DC2626'} strokeWidth={10} />
              <path d="M 664 296 L 876 296 L 876 436" fill="none" stroke="#E0F2FE" strokeWidth={4} strokeDasharray="10 14" strokeDashoffset={flowDash} />

              <g transform="translate(606, 296)">
                <circle cx={0} cy={0} r={58} fill="#FFFFFF" stroke={hasStandby ? '#0284C7' : '#DC2626'} strokeWidth={5} />
                <polygon points="-20,-28 34,0 -20,28" fill={hasStandby ? '#0284C7' : '#DC2626'} />
                <text x={0} y={-76} textAnchor="middle" fill="#0F172A" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  P-101A (ACTIVE)
                </text>
              </g>

              {/* Branch B: P-101B Standby (transitions in at standbyBeat) */}
              <g opacity={0.35 + standbyP * 0.65}>
                <path
                  d="M 340 436 L 340 578 L 548 578"
                  fill="none"
                  stroke={hasStandby ? '#059669' : '#94A3B8'}
                  strokeWidth={hasStandby ? 10 : 4}
                  strokeDasharray={hasStandby ? undefined : '12 10'}
                />
                <path
                  d="M 664 578 L 876 578 L 876 436"
                  fill="none"
                  stroke={hasStandby ? '#059669' : '#94A3B8'}
                  strokeWidth={hasStandby ? 10 : 4}
                  strokeDasharray={hasStandby ? undefined : '12 10'}
                />
                <g transform="translate(606, 578)">
                  <circle
                    cx={0}
                    cy={0}
                    r={58}
                    fill="#FFFFFF"
                    stroke={hasStandby ? '#059669' : '#94A3B8'}
                    strokeWidth={hasStandby ? 5 : 3}
                    strokeDasharray={hasStandby ? undefined : '8 6'}
                  />
                  {hasStandby ? (
                    <>
                      <polygon points="-20,-28 34,0 -20,28" fill="#059669" />
                      <text x={0} y={88} textAnchor="middle" fill="#047857" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                        P-101B (1+1 STANDBY)
                      </text>
                    </>
                  ) : (
                    <text x={0} y={8} textAnchor="middle" fill="#64748B" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                      NO BACKUP
                    </text>
                  )}
                </g>
              </g>

              {/* Heat Exchanger HX-201 */}
              <line x1={876} y1={436} x2={960} y2={436} stroke={hasStandby ? '#0284C7' : '#DC2626'} strokeWidth={10} />
              <g transform="translate(960, 344)">
                <rect x={0} y={0} width={196} height={184} rx={16} fill="#1E293B" stroke="#0F172A" strokeWidth={3} />
                <path d="M 26 48 L 170 48 L 26 92 L 170 92 L 26 136 L 170 136" fill="none" stroke="#F59E0B" strokeWidth={5.5} strokeLinejoin="round" />
                <text x={98} y={220} textAnchor="middle" fill="#334155" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  HX-201 LINE
                </text>
              </g>

              {/* Right Telemetry Panel */}
              <g transform="translate(1232, 148)">
                <rect x={0} y={0} width={544} height={592} rx={16} fill="#111317" stroke={hasStandby ? '#10B981' : '#EF4444'} strokeWidth={3} />
                <text x={272} y={50} textAnchor="middle" fill="#94A3B8" fontSize={19} fontWeight={800} fontFamily={IBM_MONO}>
                  RESULTING ASSET TIER
                </text>

                <rect x={72} y={84} width={400} height={134} rx={16} fill={hasStandby ? '#78350F' : '#7F1D1D'} stroke={hasStandby ? '#F59E0B' : '#EF4444'} strokeWidth={3.5} />
                <text x={272} y={168} textAnchor="middle" fill="#FFFFFF" fontSize={68} fontWeight={800} fontFamily={IBM_MONO}>
                  {hasStandby ? 'TIER B' : 'TIER A'}
                </text>

                <SvgBiText lang={lang} x={272} y={272} textAnchor="middle" fill={hasStandby ? '#FCD34D' : '#FCA5A5'} fontSize={28} fontWeight={800}>
                  {hasStandby
                    ? lang === 'ar' ? 'أصل أساسي محمي ببديل' : 'Protected by 1+1 Standby'
                    : lang === 'ar' ? 'نقطة فشل مفردة (SPOF)' : 'Single Point of Failure'}
                </SvgBiText>

                <line x1={38} y1={308} x2={506} y2={308} stroke="#334155" strokeWidth={2} />

                <SvgBiText lang={lang} x={506} y={366} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={700}>
                  {lang === 'ar' ? 'تكتيك الصيانة:' : 'Maintenance Tactic:'}
                </SvgBiText>
                <SvgBiText lang={lang} x={506} y={406} textAnchor="end" fill="#FFFFFF" fontSize={25} fontWeight={800}>
                  {hasStandby
                    ? lang === 'ar' ? 'PM دوري + فحص شهري' : 'Periodic PM + Monthly Route'
                    : lang === 'ar' ? 'مراقبة مشروطة CBM مستمرة' : 'Online Continuous CBM'}
                </SvgBiText>

                <SvgBiText lang={lang} x={506} y={474} textAnchor="end" fill="#94A3B8" fontSize={20} fontWeight={700}>
                  {lang === 'ar' ? 'سياسة قطع الغيار:' : 'Spares Policy:'}
                </SvgBiText>
                <SvgBiText lang={lang} x={506} y={514} textAnchor="end" fill={hasStandby ? '#34D399' : '#FB7185'} fontSize={25} fontWeight={800}>
                  {hasStandby
                    ? lang === 'ar' ? 'مخزون قياسي (Min/Max)' : 'Standard Min/Max Stock'
                    : lang === 'ar' ? 'قطع تأمينية (Insurance)' : 'Insurance Spares'}
                </SvgBiText>
              </g>

              <rect x={24} y={766} width={1752} height={92} rx={12} fill={hasStandby ? '#064E3B' : '#7F1D1D'} />
              <SvgBiText lang={lang} x={900} y={822} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                {hasStandby
                  ? lang === 'ar'
                    ? 'نفس المضخة ونفس السعر بالظبط! لكن إضافة P-101B خفّضت الفئة من A إلى B!'
                    : 'Exact same pump and price — adding P-101B drops the tier from A to B!'
                  : lang === 'ar'
                    ? 'المضخة P-101A تعمل بمفردها — أي عطل يوقف خط البسترة HX-201 بالكامل!'
                    : 'P-101A runs solo — any single failure halts pasteurization line HX-201!'}
              </SvgBiText>
            </svg>
          ) : (
            /* ================= ACT B: STATIC TIER C vs DYNAMIC RIME WORK ORDER PRIORITY ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <rect x={24} y={18} width={1752} height={106} rx={16} fill="#0F172A" />
              <text x={58} y={70} fill="#FBBF24" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                Priority = Asset Criticality (Static) × Work Urgency (Dynamic)
              </text>
              <SvgBiText lang={lang} x={1740} y={74} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                {lang === 'ar'
                  ? 'الحرجية الثابتة مقابل أولوية أمر الشغل (RIME)'
                  : 'Static Asset Criticality vs. Dynamic RIME Priority'}
              </SvgBiText>

              {/* Left Scene: Drainage Pump P-304 with fixed bolted TIER C nameplate + oil spill */}
              <rect x={24} y={148} width={1084} height={592} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2.5} />

              {/* Fixed Nameplate */}
              <g transform="translate(68, 192)">
                <rect x={0} y={0} width={360} height={108} rx={10} fill="#065F46" stroke="#0F172A" strokeWidth={3} />
                <circle cx={16} cy={16} r={4} fill="#CBD5E1" />
                <circle cx={344} cy={16} r={4} fill="#CBD5E1" />
                <circle cx={16} cy={92} r={4} fill="#CBD5E1" />
                <circle cx={344} cy={92} r={4} fill="#CBD5E1" />
                <text x={180} y={42} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                  CMMS STATIC NAMEPLATE
                </text>
                <text x={180} y={84} textAnchor="middle" fill="#FFFFFF" fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                  TIER C (FIXED)
                </text>
              </g>

              {/* Small Pump P-304 */}
              <g transform="translate(560, 412)">
                <rect x={-120} y={44} width={240} height={28} rx={6} fill="#334155" />
                <rect x={-86} y={-46} width={132} height={90} rx={12} fill="#475569" stroke="#0F172A" strokeWidth={3} />
                <rect x={46} y={-16} width={58} height={32} rx={4} fill="#64748B" stroke="#0F172A" strokeWidth={2} />
                <text x={-20} y={8} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                  P-304
                </text>
                {/* Oil leak stream */}
                {spillP > 0.1 && (
                  <line x1={74} y1={16} x2={74} y2={180} stroke="#451A03" strokeWidth={8} strokeDasharray="10 8" strokeDashoffset={flowDash} />
                )}
              </g>

              {/* Walkway Concrete Floor */}
              <rect x={54} y={584} width={1024} height={116} rx={10} fill="#CBD5E1" stroke="#64748B" strokeWidth={2} />
              {[84, 210, 336, 462, 588, 714, 840, 966].map((sx) => (
                <rect key={sx} x={sx} y={592} width={76} height={12} fill={jumpP > 0.4 ? '#DC2626' : '#F59E0B'} />
              ))}
              <text x={84} y={680} fill="#1E293B" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                MAIN TECHNICIAN WALKWAY
              </text>

              {/* Expanding Oil Puddle */}
              {spillP > 0.05 && (
                <ellipse
                  cx={634}
                  cy={638}
                  rx={40 + spillP * 235}
                  ry={14 + spillP * 28}
                  fill="#1E293B"
                  stroke="#EF4444"
                  strokeWidth={4}
                />
              )}

              <StampSlam
                x={634}
                y={270}
                width={350}
                rotate={-5}
                text={lang === 'ar' ? 'خطر انزلاق فوري!' : 'IMMEDIATE SLIP HAZARD!'}
                color="#BE123C"
                bg="rgba(255,241,242,0.96)"
                fontSize={24}
                fontFamily={IBM_ARABIC}
                progress={jumpP}
                rtl={lang === 'ar'}
              />

              {/* Right SCADA Dial Panel for Work Order Priority */}
              <g transform="translate(1136, 148)">
                <rect x={0} y={0} width={640} height={592} rx={16} fill="#111317" stroke={jumpP > 0.4 ? '#EF4444' : '#10B981'} strokeWidth={3.5} />
                <text x={320} y={52} textAnchor="middle" fill="#94A3B8" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                  DYNAMIC WORK ORDER PRIORITY
                </text>

                {/* Analog Gauge */}
                <g transform="translate(320, 276)">
                  <path d="M -165 60 A 175 175 0 1 1 165 60" fill="none" stroke="#334155" strokeWidth={24} strokeLinecap="round" />
                  <path d="M -165 60 A 175 175 0 0 1 -55 -105" fill="none" stroke="#10B981" strokeWidth={24} strokeLinecap="round" />
                  <path d="M -55 -105 A 175 175 0 0 1 55 -105" fill="none" stroke="#F59E0B" strokeWidth={24} />
                  <path d="M 55 -105 A 175 175 0 0 1 165 60" fill="none" stroke="#EF4444" strokeWidth={24} strokeLinecap="round" />

                  <g transform={`rotate(${needleAngle})`}>
                    <line x1={0} y1={0} x2={0} y2={-136} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
                    <circle cx={0} cy={0} r={18} fill="#F59E0B" />
                  </g>
                </g>

                <text x={320} y={392} textAnchor="middle" fill="#CBD5E1" fontSize={24} fontWeight={700} fontFamily={IBM_MONO}>
                  {jumpP > 0.4 ? 'C(1) × U(5) = 5  →  ESCALATE' : 'C(1) × U(1) = 1  →  ROUTINE'}
                </text>

                <rect x={92} y={424} width={456} height={116} rx={14} fill={jumpP > 0.4 ? '#7F1D1D' : '#064E3B'} stroke={jumpP > 0.4 ? '#EF4444' : '#10B981'} strokeWidth={3} />
                <text x={320} y={498} textAnchor="middle" fill="#FFFFFF" fontSize={50} fontWeight={800} fontFamily={IBM_MONO}>
                  {jumpP > 0.4 ? 'P1 • URGENT' : 'P3 • ROUTINE'}
                </text>
              </g>

              <rect x={24} y={766} width={1752} height={92} rx={12} fill="#0F172A" stroke="#10B981" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={900} y={822} textAnchor="middle" fill="#F8FAFC" fontSize={26} fontWeight={800}>
                {lang === 'ar'
                  ? 'ارفع أمر الشغل إلى P1 فوراً — لكن تظل المضخة P-304 فئة C في سجل CMMS بعد الإصلاح!'
                  : 'Escalate the Work Order to P1 immediately — while keeping P-304 fixed at Tier C in the CMMS!'}
              </SvgBiText>
            </svg>
          )}
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
