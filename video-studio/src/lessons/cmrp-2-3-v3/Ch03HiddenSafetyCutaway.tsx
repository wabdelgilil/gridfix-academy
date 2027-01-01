import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatProgress, beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

const GAUGE_TICKS = [0, 2, 4, 6, 8, 10, 12, 14];

export const Ch03HiddenSafetyCutaway: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const faultBeat = resolveBeat(subBeats, 'injectFault', durationInFrames, 0.34);
  const multiBeat = resolveBeat(subBeats, 'multipleFailure', durationInFrames, 0.56);
  const fftBeat = resolveBeat(subBeats, 'fftRescue', durationInFrames, 0.78);
  const gensetBeat = resolveBeat(subBeats, 'gensetLink', durationInFrames, 0.90);

  const isFaulted = frame >= faultBeat && frame < fftBeat;
  const isMultipleFailure = frame >= multiBeat && frame < fftBeat;
  const isRescued = frame >= fftBeat;

  const pressureP = isRescued
    ? 0.5 + 0.5 * beatProgress(frame, fftBeat, 30)
    : isMultipleFailure
      ? beatProgress(frame, multiBeat, 40)
      : 0;
  const pressureBar = isMultipleFailure ? 7.2 + pressureP * 4.2 : isRescued ? 10.6 : 7.2;
  const needleAngle = -120 + (pressureBar / 14) * 240;
  const discLift = isRescued ? interpolate(beatProgress(frame, fftBeat, 26), [0, 1], [0, 26]) : 0;
  const leverAngle = isRescued ? -12 : 0;

  const gensetP = beatSpring(frame, gensetBeat, fps);
  const dangerPulse = isMultipleFailure ? 0.65 + 0.35 * Math.sin(frame * 0.3) : 1;

  const bannerColor = isMultipleFailure
    ? '#BE123C'
    : isRescued
      ? '#0F766E'
      : isFaulted
        ? '#B45309'
        : '#1482DB';

  const bannerLabel = isMultipleFailure
    ? lang === 'ar'
      ? 'فشل مزدوج كارثي: ضغط أعلى من 10 بار + صمام متجمد!'
      : 'MULTIPLE FAILURE: OVERPRESSURE + FROZEN PRV!'
    : isRescued
      ? lang === 'ar'
        ? 'نجاح اختبار FFT: تحرير القرص وتصريف البخار بأمان'
        : 'FFT PROOF TEST PASS: SAFE STEAM VENTING'
      : isFaulted
        ? lang === 'ar'
          ? 'عطل مخفي صامت: تكلّس المقعد دون أي إنذار في غرفة التحكم!'
          : 'SILENT HIDDEN FAULT: SEIZED SEAT, ZERO ALARM!'
        : lang === 'ar'
          ? 'تشغيل طبيعي: الضغط 7.2 بار والصمام ساكن وجاهز للطلب'
          : 'NORMAL DUTY: 7.2 BAR — PRV DORMANT & READY';

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch03Title}
      figureCode="FIG 2.3.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="PRV-401 CUTAWAY • MULTIPLE FAILURE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: faultBeat, scale: 1.025, x: 18, y: 6 },
          { frame: multiBeat, scale: 1.03, x: -12, y: 0 },
          { frame: fftBeat, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Status Strip */}
            <rect x={44} y={20} width={1712} height={64} rx={12} fill={bannerColor} />
            <text x={82} y={60} fill="rgba(255,255,255,0.88)" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
              {`PRV-401 • ${pressureBar.toFixed(1)} BAR / MAWP 10.0 BAR`}
            </text>
            <SvgBiText lang={lang} x={1720} y={61} textAnchor="end" fill="#FFFFFF" fontSize={27} fontWeight={800}>
              {bannerLabel}
            </SvgBiText>

            {/* Left 2/3 Stage: Large PRV-401 Cutaway & Analog Pressure Gauge */}
            <g transform="translate(44, 108)">
              <rect x={0} y={0} width={1180} height={600} rx={20} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2.5} />

              {/* Pressurized Steam Header Pipe */}
              <rect
                x={60}
                y={442}
                width={1060}
                height={102}
                rx={8}
                fill={isMultipleFailure ? '#991B1B' : '#334155'}
                stroke="#0F172A"
                strokeWidth={4}
              />
              <rect
                x={74}
                y={462}
                width={1032}
                height={62}
                rx={4}
                fill={isMultipleFailure ? '#DC2626' : '#0284C7'}
                opacity={isMultipleFailure ? 0.85 : 0.45}
              />
              <text x={100} y={502} fill="#F8FAFC" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                {`STEAM HEADER: ${pressureBar.toFixed(1)} BAR`}
              </text>
              <text x={1084} y={502} textAnchor="end" fill="#FEF08A" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                MAWP: 10.0 BAR
              </text>

              {/* Analog Bourdon Pressure Gauge */}
              <g transform="translate(216, 256)">
                <line x1={0} y1={186} x2={0} y2={92} stroke="#CA8A04" strokeWidth={12} strokeLinecap="round" />
                <circle cx={0} cy={0} r={104} fill="#334155" stroke="#0F172A" strokeWidth={4} />
                <circle cx={0} cy={0} r={88} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={3} />
                {/* Green Safe Arc & Red Overpressure Arc */}
                <path d="M -64 37 A 74 74 0 0 1 39 -63" fill="none" stroke="#10B981" strokeWidth={10} />
                <path d="M 39 -63 A 74 74 0 0 1 64 37" fill="none" stroke="#DC2626" strokeWidth={12} />
                {GAUGE_TICKS.map((val) => {
                  const ang = ((-120 + (val / 14) * 240 - 90) * Math.PI) / 180;
                  return (
                    <text
                      key={val}
                      x={Math.cos(ang) * 56}
                      y={Math.sin(ang) * 56 + 6}
                      textAnchor="middle"
                      fontSize={16}
                      fontWeight={800}
                      fontFamily={IBM_MONO}
                      fill={val >= 10 ? '#B91C1C' : '#1E293B'}
                    >
                      {val}
                    </text>
                  );
                })}
                <g transform={`rotate(${needleAngle})`}>
                  <line x1={0} y1={16} x2={0} y2={-72} stroke={isMultipleFailure ? '#DC2626' : '#0F172A'} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={0} cy={0} r={10} fill="#0F172A" />
                </g>
                <text x={0} y={50} textAnchor="middle" fontSize={18} fontWeight={800} fontFamily={IBM_MONO} fill="#0F172A">
                  {pressureBar.toFixed(1)} BAR
                </text>
              </g>

              {/* Valve Body Cutaway */}
              <g transform="translate(560, 42)">
                {/* Inlet Neck */}
                <rect x={44} y={310} width={104} height={90} fill="#64748B" stroke="#0F172A" strokeWidth={3.5} />
                <rect x={64} y={310} width={64} height={90} fill={isMultipleFailure ? '#DC2626' : '#38BDF8'} opacity={0.6} />

                {/* Main Chamber & Discharge Side */}
                <path
                  d="M 10 214 H 182 V 236 H 336 V 314 H 182 V 336 H 10 Z"
                  fill="#475569"
                  stroke="#0F172A"
                  strokeWidth={3.5}
                />
                <rect x={36} y={234} width={120} height={82} fill="#0F172A" />
                <rect x={152} y={252} width={182} height={46} fill="#0F172A" />

                {/* Tapered Brass Seat */}
                <polygon points="40,304 152,304 140,318 52,318" fill={isFaulted ? '#78350F' : '#CA8A04'} stroke="#0F172A" strokeWidth={2} />

                {/* Hidden Mineral Scale Crust */}
                {isFaulted && (
                  <g>
                    <path
                      d="M 42 302 Q 62 282 82 296 Q 100 278 122 298 Q 140 282 152 304 H 42 Z"
                      fill="#B45309"
                      stroke="#FBBF24"
                      strokeWidth={2.5}
                    />
                    <rect x={28} y={340} width={136} height={32} rx={6} fill="#92400E" stroke="#FDE047" strokeWidth={2} />
                    <text x={96} y={362} textAnchor="middle" fill="#FEF08A" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                      SEIZED SCALE
                    </text>
                  </g>
                )}

                {/* Moving Disc & Stem */}
                <g transform={`translate(0, ${-discLift})`}>
                  <polygon points="48,278 144,278 132,304 60,304" fill="#EAB308" stroke="#0F172A" strokeWidth={2} />
                  <rect x={86} y={76} width={20} height={202} fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
                </g>

                {/* Bonnet & Helical Spring Coils */}
                <rect x={30} y={66} width={132} height={148} rx={6} fill="#334155" stroke="#0F172A" strokeWidth={3.5} />
                <rect x={48} y={82} width={96} height={116} fill="#0F172A" />
                {[0, 1, 2, 3, 4].map((i) => {
                  const y1 = 94 + i * 20;
                  return (
                    <g key={i}>
                      <line x1={54} y1={y1} x2={138} y2={y1 + 10} stroke="#CBD5E1" strokeWidth={7} strokeLinecap="round" />
                      <line x1={138} y1={y1 + 10} x2={54} y2={y1 + 20} stroke="#64748B" strokeWidth={6} strokeLinecap="round" />
                    </g>
                  );
                })}

                {/* Top Nut & FFT Test Lever */}
                <rect x={52} y={34} width={88} height={32} rx={6} fill="#CA8A04" stroke="#0F172A" strokeWidth={2.5} />
                <g transform={`rotate(${leverAngle} 96 42)`}>
                  <path d="M 96 36 L 204 16 L 210 28 L 96 48 Z" fill="#EAB308" stroke="#0F172A" strokeWidth={2} />
                </g>
                <text x={96} y={18} textAnchor="middle" fill="#334155" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  FFT TEST LEVER
                </text>

                {/* Vented Steam Plume on FFT Rescue */}
                {isRescued && (
                  <g>
                    <polygon points="336,244 590,176 590,368 336,306" fill="#38BDF8" opacity={0.28} />
                    <path d="M 346 260 Q 430 236 568 214" fill="none" stroke="#0284C7" strokeWidth={5} strokeDasharray="14 10" />
                    <path d="M 346 276 Q 430 272 568 272" fill="none" stroke="#0284C7" strokeWidth={5} strokeDasharray="16 10" />
                    <path d="M 346 292 Q 430 314 568 336" fill="none" stroke="#0284C7" strokeWidth={5} strokeDasharray="12 10" />
                    <rect x={364} y={142} width={202} height={42} rx={8} fill="#0F766E" />
                    <SvgBiText lang={lang} x={465} y={170} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800}>
                      {lang === 'ar' ? 'تصريف بخار آمن' : 'VENTING SAFELY'}
                    </SvgBiText>
                  </g>
                )}

                {/* Multiple Failure Pulse Badge */}
                {isMultipleFailure && (
                  <g opacity={dangerPulse}>
                    <rect x={338} y={102} width={268} height={96} rx={12} fill="#450A0A" stroke="#EF4444" strokeWidth={3.5} />
                    <text x={472} y={142} textAnchor="middle" fill="#FECACA" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                      MULTIPLE FAILURE
                    </text>
                    <SvgBiText lang={lang} x={472} y={178} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={800}>
                      {lang === 'ar' ? 'الصمام متجمد مغلقاً!' : 'VALVE STUCK CLOSED!'}
                    </SvgBiText>
                  </g>
                )}
              </g>
            </g>

            {/* Right Sidebar: Control Room Panel + Dormant Standby Trio */}
            <g transform="translate(1254, 108)">
              {/* Control Room Blindness Panel */}
              <rect x={0} y={0} width={502} height={242} rx={18} fill="#0F172A" stroke={isMultipleFailure ? '#EF4444' : '#334155'} strokeWidth={3} />
              <text x={251} y={40} textAnchor="middle" fill="#94A3B8" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                CONTROL ROOM PANEL
              </text>
              <circle cx={96} cy={128} r={34} fill={isMultipleFailure ? '#EF4444' : '#10B981'} />
              <SvgBiText lang={lang} x={468} y={118} textAnchor="end" fill="#FFFFFF" fontSize={25} fontWeight={800}>
                {isMultipleFailure
                  ? lang === 'ar' ? 'تجاوز الضغط!' : 'OVERPRESSURE!'
                  : isFaulted
                    ? lang === 'ar' ? 'صفر إنذارات!' : 'ZERO ALARMS!'
                    : lang === 'ar' ? 'مؤشر أخضر طبيعي' : 'GREEN / NORMAL'}
              </SvgBiText>
              <SvgBiText lang={lang} x={468} y={162} textAnchor="end" fill={isFaulted ? '#FBBF24' : '#94A3B8'} fontSize={19} fontWeight={700}>
                {isFaulted
                  ? lang === 'ar' ? 'العطل المخفي لا يُظهر أي علامة!' : 'Hidden fault gives zero warning!'
                  : lang === 'ar' ? 'الجهاز الساكن يحتاج فحصاً متعمداً' : 'Dormant gear needs deliberate test'}
              </SvgBiText>
              <text x={251} y={214} textAnchor="middle" fill="#38BDF8" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                NO RTF ALLOWED ON SAFETY DEVICES
              </text>

              {/* Standby Assets Trio */}
              <g opacity={Math.max(0.35, gensetP)} transform="translate(0, 266)">
                <rect x={0} y={0} width={502} height={334} rx={18} fill="#FFFFFF" stroke="#0F766E" strokeWidth={2.5} />
                <SvgBiText lang={lang} x={470} y={48} textAnchor="end" fill="#0F172A" fontSize={24} fontWeight={800}>
                  {lang === 'ar' ? 'أمثلة الأجهزة المخفية (FFT)' : 'Classic Hidden Assets (FFT)'}
                </SvgBiText>
                {[
                  { tag: 'DG-01', ar: 'مولد ديزل الطوارئ (ساكن 99%)', en: 'Standby Diesel Genset (99% idle)' },
                  { tag: 'FP-02', ar: 'مضخة مكافحة الحريق الاحتياطية', en: 'Standby Fire Water Pump' },
                  { tag: 'GD-14', ar: 'كاشفات الغاز والدخان ومفاتيح الفصل', en: 'Gas/Smoke Detectors & Trips' },
                ].map((asset, i) => (
                  <g key={asset.tag} transform={`translate(24, ${74 + i * 80})`}>
                    <rect x={0} y={0} width={454} height={66} rx={10} fill="#F1F5F9" stroke="#CBD5E1" strokeWidth={1.5} />
                    <rect x={14} y={13} width={88} height={40} rx={8} fill="#0F766E" />
                    <text x={58} y={39} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                      {asset.tag}
                    </text>
                    <SvgBiText lang={lang} x={436} y={41} textAnchor="end" fill="#0F172A" fontSize={20} fontWeight={800}>
                      {lang === 'ar' ? asset.ar : asset.en}
                    </SvgBiText>
                  </g>
                ))}
              </g>
            </g>

            {/* Bottom Key Takeaway Strip */}
            <rect x={44} y={736} width={1712} height={116} rx={16} fill="#0F172A" stroke="#FBBF24" strokeWidth={2.5} />
            <SvgBiText lang={lang} x={1720} y={784} textAnchor="end" fill="#FBBF24" fontSize={26} fontWeight={800}>
              {lang === 'ar'
                ? 'معادلة الفشل المزدوج = (فشل المعدة المحمية) + (جهاز حماية معطل في صمت)'
                : 'Multiple Failure = (Protected Asset Failure) + (Silently Failed Safety Device)'}
            </SvgBiText>
            <SvgBiText lang={lang} x={1720} y={826} textAnchor="end" fill="#E2E8F0" fontSize={22} fontWeight={600}>
              {lang === 'ar'
                ? 'الحل الإلزامي في RCM: مهمة اكتشاف العطل الدورية (FFT) — ويُحظر تماماً ترك أجهزة السلامة بنهج RTF.'
                : 'Mandatory RCM defense: Periodic Failure-Finding Task (FFT) — RTF is strictly forbidden on safety assets.'}
            </SvgBiText>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
