import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat, StampSlam } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch04DrumBufferRope: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const introBeat = resolveBeat(subBeats, 'dbrIntro', durationInFrames, 0.08);
  const layersBeat = resolveBeat(subBeats, 'twoLayers', durationInFrames, 0.25);
  const zeroBeat = resolveBeat(subBeats, 'microStopZero', durationInFrames, 0.44);
  const safeBeat = resolveBeat(subBeats, 'bufferSafe', durationInFrames, 0.65);
  const ropeBeat = resolveBeat(subBeats, 'ropeSync', durationInFrames, 0.82);

  const isMicroStopZero = frame >= zeroBeat && frame < safeBeat;
  const isBufferSafe = frame >= safeBeat;
  const isRopeMode = frame >= ropeBeat;

  const layersP = beatSpring(frame, layersBeat, fps);
  const zeroStampP = beatSpring(frame, zeroBeat + 50, fps, { damping: 14, stiffness: 190, mass: 0.8 });
  const safeStampP = beatSpring(frame, safeBeat + 50, fps, { damping: 14, stiffness: 190, mass: 0.8 });

  const bufferMin = isMicroStopZero ? 0 : isBufferSafe ? 5 : 15;
  const fillRatio = bufferMin / 15;
  const tankInnerH = 148;
  const fillH = Math.round(tankInnerH * fillRatio);
  const fillY = 266 + tankInnerH - fillH;
  const fillColor = isMicroStopZero ? '#E11D48' : isBufferSafe ? '#F59E0B' : '#10B981';
  const flowDash = isMicroStopZero ? 0 : -(frame * 3.2);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch04Title}
      figureCode="FIG 3.1.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="DRUM-BUFFER-ROPE (DBR) CONTROL"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1, x: 0, y: 0 },
          { frame: zeroBeat, scale: 1.03, x: 0, y: -6 },
          { frame: safeBeat, scale: 1.03, x: 0, y: -6 },
          { frame: ropeBeat, scale: 1, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Header */}
            <text x={48} y={48} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              {isMicroStopZero
                ? 'TEST A: 10-MIN UPSTREAM STOP • BUFFER = 0 MIN'
                : isBufferSafe
                  ? 'TEST B: 10-MIN UPSTREAM STOP • BUFFER = 15 MIN (PROTECTED)'
                  : 'SYNCHRONIZED DBR SCHEDULING ARCHITECTURE'}
            </text>
            <SvgBiText lang={lang} x={1752} y={54} textAnchor="end" fill={EDITORIAL.ink} fontSize={33} fontWeight={800}>
              {lang === 'ar'
                ? 'الطبلة والمخزن المؤقت والحبل: حماية القيد من الجوع والتكدس'
                : 'Drum-Buffer-Rope: Shielding the Constraint from Starvation & WIP'}
            </SvgBiText>
            <line x1={48} y1={76} x2={1752} y2={76} stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Two-layer clarification badges */}
            <g opacity={layersP}>
              <rect x={48} y={96} width={820} height={46} rx={23} fill="#ECFDF5" stroke="#059669" strokeWidth={2} />
              <SvgBiText lang={lang} x={458} y={127} textAnchor="middle" fill="#065F46" fontSize={20} fontWeight={800}>
                {lang === 'ar'
                  ? 'الطبقة العلوية: قرار جدولة إداري (إشارة الحبل — ليست سلكاً حقيقياً)'
                  : 'Upper Layer: Scheduling Signal (The Rope — Administrative Control)'}
              </SvgBiText>

              <rect x={932} y={96} width={820} height={46} rx={23} fill="#FFFBEB" stroke="#D97706" strokeWidth={2} />
              <SvgBiText lang={lang} x={1342} y={127} textAnchor="middle" fill="#78350F" fontSize={20} fontWeight={800}>
                {lang === 'ar'
                  ? 'الطبقة السفلية: تدفق مادي فعلي (خامات ← مخزن ← اختناق ← مبيعات)'
                  : 'Lower Layer: Physical Flow (Raw → Buffer → Drum → Sales)'}
              </SvgBiText>
            </g>

            {/* Main Schematic Canvas */}
            <rect x={48} y={162} width={1704} height={484} rx={18} fill="#F7F5F0" stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Overhead Rope Signal Arc */}
            <path
              d="M 1190 250 C 1090 144, 380 144, 290 250"
              fill="none"
              stroke={isRopeMode || !isMicroStopZero ? '#059669' : '#64748B'}
              strokeWidth={5}
              strokeDasharray="14 8"
              strokeDashoffset={flowDash}
            />
            <polygon points="290,256 280,234 304,236" fill={isRopeMode || !isMicroStopZero ? '#059669' : '#64748B'} />
            <rect x={548} y={172} width={400} height={44} rx={22} fill="#064E3B" stroke="#10B981" strokeWidth={2.5} />
            <SvgBiText lang={lang} x={748} y={202} textAnchor="middle" fill="#ECFDF5" fontSize={20} fontWeight={800}>
              {lang === 'ar' ? 'الحبل: ضخ 80 زجاجة/دقيقة فقط' : 'ROPE: Release 80 bpm Only'}
            </SvgBiText>

            {/* Base Skid */}
            <rect x={100} y={530} width={1600} height={24} rx={6} fill="#334155" stroke="#0F172A" strokeWidth={2.5} />
            {/* Conveyor Track */}
            <rect x={280} y={448} width={1200} height={28} rx={8} fill="#1E293B" stroke="#0F172A" strokeWidth={2.5} />
            <line
              x1={296}
              y1={462}
              x2={1464}
              y2={462}
              stroke="#94A3B8"
              strokeWidth={3}
              strokeDasharray="16 12"
              strokeDashoffset={flowDash}
            />

            {/* Station 1: Raw Gate Hopper */}
            <g opacity={beatSpring(frame, introBeat, fps)}>
              <polygon points="160,264 360,264 308,426 212,426" fill="#64748B" stroke="#0F172A" strokeWidth={3} />
              <rect x={148} y={248} width={224} height={20} rx={4} fill="#CBD5E1" stroke="#0F172A" strokeWidth={2} />
              <rect x={218} y={426} width={84} height={104} fill="#475569" stroke="#0F172A" strokeWidth={2.5} />
              <rect x={156} y={566} width={208} height={52} rx={10} fill="#0F172A" stroke="#38BDF8" strokeWidth={2} />
              <SvgBiText lang={lang} x={260} y={600} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'بوابة الخامات' : 'Raw Gate'}
              </SvgBiText>
              {(isMicroStopZero || isBufferSafe) && (
                <g>
                  <rect x={166} y={322} width={188} height={42} rx={8} fill="#BE123C" stroke="#FECDD3" strokeWidth={2} />
                  <text x={260} y={350} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                    STOP 10 MIN!
                  </text>
                </g>
              )}
            </g>

            {/* Station 2: Glass Protective Buffer Tank */}
            <g opacity={beatSpring(frame, introBeat + 18, fps)}>
              <rect x={600} y={260} width={220} height={164} rx={16} fill="#E2E8F0" fillOpacity={0.65} stroke="#0F172A" strokeWidth={3.5} />
              {fillH > 0 && (
                <rect x={606} y={fillY} width={208} height={fillH} rx={10} fill={fillColor} />
              )}
              <rect x={588} y={244} width={244} height={20} rx={6} fill="#94A3B8" stroke="#0F172A" strokeWidth={2} />
              <rect x={650} y={424} width={120} height={106} fill="#475569" stroke="#0F172A" strokeWidth={2.5} />
              <text x={710} y={352} textAnchor="middle" fill={isMicroStopZero ? '#BE123C' : '#0F172A'} fontSize={36} fontWeight={800} fontFamily={IBM_MONO}>
                {`${bufferMin} min`}
              </text>
              <SvgBiText lang={lang} x={710} y={392} textAnchor="middle" fill="#0F172A" fontSize={18} fontWeight={800}>
                {lang === 'ar' ? `${bufferMin * 80} زجاجة` : `${bufferMin * 80} bottles`}
              </SvgBiText>
              <rect x={592} y={566} width={236} height={52} rx={10} fill="#0F172A" stroke={fillColor} strokeWidth={2.5} />
              <SvgBiText lang={lang} x={710} y={600} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'المخزن المؤقت (Buffer)' : 'Time Buffer'}
              </SvgBiText>
            </g>

            {/* Station 3: Drum (Bottleneck Filler) */}
            <g opacity={beatSpring(frame, introBeat + 36, fps)}>
              <circle cx={1190} cy={340} r={86} fill={isMicroStopZero ? '#BE123C' : '#D97706'} stroke="#0F172A" strokeWidth={4} />
              <circle cx={1190} cy={340} r={54} fill="#0F172A" stroke="#FEF3C7" strokeWidth={3} />
              <text x={1190} y={338} textAnchor="middle" fill="#FBBF24" fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
                {isMicroStopZero ? '0' : '80'}
              </text>
              <text x={1190} y={366} textAnchor="middle" fill="#FEF3C7" fontSize={16} fontWeight={700} fontFamily={IBM_MONO}>
                bpm
              </text>
              <rect x={1130} y={426} width={120} height={104} fill="#475569" stroke="#0F172A" strokeWidth={2.5} />
              <rect x={1054} y={566} width={272} height={52} rx={10} fill="#0F172A" stroke="#F59E0B" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1190} y={600} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? 'الطبلة / التعبئة (Drum)' : 'Drum (Bottleneck)'}
              </SvgBiText>
            </g>

            {/* Station 4: Shipped Sales */}
            <g opacity={beatSpring(frame, introBeat + 54, fps)}>
              <rect x={1488} y={304} width={150} height={124} rx={8} fill="#D6B48A" stroke="#78350F" strokeWidth={3} />
              <line x1={1488} y1={342} x2={1638} y2={342} stroke="#92400E" strokeWidth={3} />
              <SvgBiText lang={lang} x={1563} y={388} textAnchor="middle" fill="#451A03" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? 'مبيعات' : 'SALES'}
              </SvgBiText>
              <rect x={1460} y={566} width={206} height={52} rx={10} fill="#0F172A" stroke="#10B981" strokeWidth={2} />
              <SvgBiText lang={lang} x={1563} y={600} textAnchor="middle" fill="#34D399" fontSize={22} fontWeight={800}>
                {lang === 'ar' ? '$24,000 / ساعة' : '$24,000 / hr'}
              </SvgBiText>
            </g>

            {/* Stamps */}
            {isMicroStopZero && (
              <StampSlam
                x={950}
                y={496}
                width={460}
                rotate={-5}
                text={lang === 'ar' ? 'المخزن 0 = خسارة 4,000$ فوراً!' : '0 BUFFER = $4,000 LOST!'}
                color="#BE123C"
                bg="rgba(255,241,242,0.97)"
                fontSize={24}
                fontFamily={IBM_ARABIC}
                progress={zeroStampP}
                rtl={lang === 'ar'}
              />
            )}
            {isBufferSafe && (
              <StampSlam
                x={950}
                y={496}
                width={480}
                rotate={-3}
                text={lang === 'ar' ? 'مخزن 15 د = 0$ خسارة مبيعات!' : '15-MIN BUFFER = $0 LOST!'}
                color="#047857"
                bg="rgba(236,253,245,0.97)"
                fontSize={24}
                fontFamily={IBM_ARABIC}
                progress={safeStampP}
                rtl={lang === 'ar'}
              />
            )}

            {/* Bottom 3 Legend Cards */}
            {[
              {
                title: lang === 'ar' ? '1. الطبلة (Drum)' : '1. Drum',
                desc: lang === 'ar'
                  ? 'إيقاع نقطة الاختناق: 80 زجاجة/دقيقة يضبط سرعة المصنع بأكمله.'
                  : 'Constraint pace (80 bpm) setting the entire factory beat.',
                border: '#D97706',
                bg: '#FFFBEB',
              },
              {
                title: lang === 'ar' ? '2. المخزن المؤقت (Buffer)' : '2. Buffer',
                desc: lang === 'ar'
                  ? '15 دقيقة = 1,200 زجاجة جاهزة تحمي التعبئة من توقفات الـ 10 دقائق.'
                  : '15 min (1,200 bottles) shielding Filler from 10-min micro-stops.',
                border: '#059669',
                bg: '#ECFDF5',
              },
              {
                title: lang === 'ar' ? '3. الحبل (Rope)' : '3. Rope',
                desc: lang === 'ar'
                  ? 'يوقف ضخ الخامات الزائدة فلا يتكرر تكدّس الـ WIP في الممرات.'
                  : 'Caps raw material release to Drum rate — stops WIP flooding.',
                border: '#0284C7',
                bg: '#F0F9FF',
              },
            ].map((card, idx) => (
              <g key={idx} transform={`translate(${48 + idx * 580}, ${672 + interpolate(layersP, [0, 1], [12, 0])})`}>
                <rect x={0} y={0} width={544} height={178} rx={14} fill={card.bg} stroke={card.border} strokeWidth={2.5} />
                <SvgBiText lang={lang} x={516} y={54} textAnchor="end" fill="#0F172A" fontSize={27} fontWeight={800}>
                  {card.title}
                </SvgBiText>
                <foreignObject x={24} y={76} width={492} height={88}>
                  <div
                    style={{
                      fontFamily: IBM_ARABIC,
                      direction: lang === 'ar' ? 'rtl' : 'ltr',
                      textAlign: lang === 'ar' ? 'right' : 'left',
                      fontSize: 22,
                      fontWeight: 600,
                      lineHeight: 1.5,
                      color: '#334155',
                    }}
                  >
                    {card.desc}
                  </div>
                </foreignObject>
              </g>
            ))}
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
