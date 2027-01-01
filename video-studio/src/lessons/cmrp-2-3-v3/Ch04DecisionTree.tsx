import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch04DecisionTree: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const proBeat = resolveBeat(subBeats, 'proactiveRow', durationInFrames, 0.14);
  const defBeat = resolveBeat(subBeats, 'defaultRow', durationInFrames, 0.34);
  const treeBeat = resolveBeat(subBeats, 'treeWalk', durationInFrames, 0.54);
  const barBeat = resolveBeat(subBeats, 'patternBars', durationInFrames, 0.78);

  const proP = beatSpring(frame, proBeat, fps);
  const defP = beatSpring(frame, defBeat, fps);
  const treeP = beatSpring(frame, treeBeat, fps);
  const barP = beatSpring(frame, barBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch04Title}
      figureCode="FIG 2.3.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="PROACTIVE VS DEFAULT • DECISION LOGIC"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: treeBeat, scale: 1.015, x: 0, y: -10 },
          { frame: barBeat, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 26px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            {/* Top Row: 3 Proactive Tasks vs 3 Default Actions */}
            <g opacity={proP}>
              <rect x={44} y={20} width={836} height={198} rx={16} fill="#ECFDF5" stroke="#0F766E" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={852} y={58} textAnchor="end" fill="#065F46" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? 'المهام الاستباقية الثلاث (Proactive Tasks)' : '3 Proactive Tasks'}
              </SvgBiText>
              {[
                { code: 'CBM', ar: 'مشروطة بالحالة', en: 'On-Condition', sub: 'P-F < 2x' },
                { code: 'SR', ar: 'إصلاح مجدول', en: 'Restoration', sub: 'β > 1' },
                { code: 'SD', ar: 'استبدال مجدول', en: 'Discard', sub: 'β > 1' },
              ].map((task, idx) => (
                <g key={task.code} transform={`translate(${68 + idx * 268}, 78)`}>
                  <rect x={0} y={0} width={250} height={116} rx={12} fill="#FFFFFF" stroke="#0F766E" strokeWidth={2} />
                  <rect x={16} y={14} width={76} height={32} rx={6} fill="#0F766E" />
                  <text x={54} y={36} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                    {task.code}
                  </text>
                  <text x={234} y={36} textAnchor="end" fill="#0F766E" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                    {task.sub}
                  </text>
                  <SvgBiText lang={lang} x={125} y={88} textAnchor="middle" fill="#0F172A" fontSize={22} fontWeight={800}>
                    {lang === 'ar' ? task.ar : task.en}
                  </SvgBiText>
                </g>
              ))}
            </g>

            <g opacity={defP}>
              <rect x={920} y={20} width={836} height={198} rx={16} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.5} />
              <SvgBiText lang={lang} x={1728} y={58} textAnchor="end" fill="#9F1239" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? 'الإجراءات الافتراضية الثلاثة (Default Actions)' : '3 Default Actions'}
              </SvgBiText>
              {[
                { code: 'FFT', ar: 'اكتشاف العطل', en: 'Failure-Finding', sub: 'Hidden', color: '#1482DB' },
                { code: 'RED', ar: 'إعادة تصميم', en: 'Redesign', sub: 'Safety/Env', color: '#BE123C' },
                { code: 'RTF', ar: 'تشغيل للعطل', en: 'Run-to-Fail', sub: 'Class C', color: '#475569' },
              ].map((task, idx) => (
                <g key={task.code} transform={`translate(${944 + idx * 268}, 78)`}>
                  <rect x={0} y={0} width={250} height={116} rx={12} fill="#FFFFFF" stroke={task.color} strokeWidth={2} />
                  <rect x={16} y={14} width={76} height={32} rx={6} fill={task.color} />
                  <text x={54} y={36} textAnchor="middle" fill="#FFFFFF" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                    {task.code}
                  </text>
                  <text x={234} y={36} textAnchor="end" fill={task.color} fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                    {task.sub}
                  </text>
                  <SvgBiText lang={lang} x={125} y={88} textAnchor="middle" fill="#0F172A" fontSize={22} fontWeight={800}>
                    {lang === 'ar' ? task.ar : task.en}
                  </SvgBiText>
                </g>
              ))}
            </g>

            {/* Centerpiece: RCM Decision Logic Tree */}
            <g opacity={treeP} transform={`translate(44, ${244 + interpolate(treeP, [0, 1], [18, 0])})`}>
              <rect x={0} y={0} width={1712} height={456} rx={18} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2.5} />
              <text x={32} y={40} fill={EDITORIAL.brandBlue} fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                SAE JA1011 // CONSEQUENCE DECISION TREE
              </text>
              <SvgBiText lang={lang} x={1678} y={42} textAnchor="end" fill="#0F172A" fontSize={24} fontWeight={800}>
                {lang === 'ar' ? 'امشِ عبر البوابات الأربع لاختيار التكتيك الوحيد الصحيح' : 'Walk the 4 Consequence Gates to Select One Optimal Tactic'}
              </SvgBiText>

              {/* 4 Decision Nodes Across Left → Right */}
              {[
                {
                  cx: 220,
                  cy: 170,
                  title: lang === 'ar' ? '1. هل العطل مخفي؟' : '1. Hidden?',
                  yesLabel: 'YES → FFT',
                  yesBg: '#1482DB',
                  yesSub: lang === 'ar' ? 'حماية واحتياط' : 'Standby / PRV',
                  color: '#1482DB',
                },
                {
                  cx: 640,
                  cy: 170,
                  title: lang === 'ar' ? '2. سلامة أو بيئة؟' : '2. Safety / Env?',
                  yesLabel: 'YES → REDESIGN',
                  yesBg: '#BE123C',
                  yesSub: lang === 'ar' ? 'يُحظر RTF نهائياً' : 'RTF FORBIDDEN',
                  color: '#BE123C',
                },
                {
                  cx: 1060,
                  cy: 170,
                  title: lang === 'ar' ? '3. خسارة تشغيلية؟' : '3. Operational?',
                  yesLabel: 'COST CHECK',
                  yesBg: '#D97706',
                  yesSub: lang === 'ar' ? 'الوقاية أرخص من التوقف' : 'PM < Downtime Loss',
                  color: '#D97706',
                },
                {
                  cx: 1480,
                  cy: 170,
                  title: lang === 'ar' ? '4. نافذة P-F أم تآكل (β فوق 1)؟' : '4. P-F or β > 1?',
                  yesLabel: 'CBM / SR / SD',
                  yesBg: '#0F766E',
                  yesSub: lang === 'ar' ? 'وإلا RTF اقتصادي' : 'Else Economic RTF',
                  color: '#0F766E',
                },
              ].map((node, i) => (
                <g key={node.cx}>
                  {/* Horizontal connector to next node */}
                  {i < 3 && (
                    <g>
                      <line x1={node.cx + 126} y1={node.cy} x2={node.cx + 294} y2={node.cy} stroke="#475569" strokeWidth={4} />
                      <polygon
                        points={`${node.cx + 294},${node.cy} ${node.cx + 280},${node.cy - 9} ${node.cx + 280},${node.cy + 9}`}
                        fill="#475569"
                      />
                      <text x={node.cx + 210} y={node.cy - 12} textAnchor="middle" fill="#475569" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                        NO
                      </text>
                    </g>
                  )}

                  {/* Node Box */}
                  <rect x={node.cx - 126} y={node.cy - 54} width={252} height={108} rx={16} fill="#F8FAFC" stroke={node.color} strokeWidth={3.5} />
                  <SvgBiText lang={lang} x={node.cx} y={node.cy + 8} textAnchor="middle" fill="#0F172A" fontSize={i === 3 ? 19 : 22} fontWeight={800}>
                    {node.title}
                  </SvgBiText>

                  {/* Downward YES Arrow to Action Pill */}
                  <line x1={node.cx} y1={node.cy + 54} x2={node.cx} y2={292} stroke={node.yesBg} strokeWidth={4} />
                  <polygon points={`${node.cx},298 ${node.cx - 9},284 ${node.cx + 9},284`} fill={node.yesBg} />

                  <rect x={node.cx - 128} y={302} width={256} height={108} rx={14} fill={node.yesBg} />
                  <text x={node.cx} y={346} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                    {node.yesLabel}
                  </text>
                  <SvgBiText lang={lang} x={node.cx} y={386} textAnchor="middle" fill="rgba(255,255,255,0.92)" fontSize={19} fontWeight={700}>
                    {node.yesSub}
                  </SvgBiText>
                </g>
              ))}
            </g>

            {/* Bottom Strip: Nolan & Heap 89% vs 11% Visual Bar */}
            <g opacity={barP} transform="translate(44, 728)">
              <rect x={0} y={0} width={1712} height={124} rx={16} fill="#0F172A" stroke="#334155" strokeWidth={2} />
              <SvgBiText lang={lang} x={1676} y={44} textAnchor="end" fill="#FFFFFF" fontSize={24} fontWeight={800}>
                {lang === 'ar'
                  ? 'لماذا ترفض RCM العمرات الزمنية العمياء؟ (دراسة الطيران — نولان وهيب)'
                  : 'Why RCM Rejects Blind Time-Based Overhauls (Nowlan & Heap)'}
              </SvgBiText>

              {/* Stacked Progress Bar */}
              <rect x={36} y={64} width={1440} height={42} rx={8} fill="#1E293B" />
              <rect x={36} y={64} width={1282 * barP} height={42} rx={8} fill="#1482DB" />
              <rect x={36 + 1282 * barP} y={64} width={158 * barP} height={42} rx={8} fill="#F59E0B" />
              <text x={670} y={92} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800} fontFamily={IBM_MONO}>
                89% RANDOM / INFANT MORTALITY (D, E, F)
              </text>
              <text x={1580} y={92} textAnchor="middle" fill="#FBBF24" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                11% β &gt; 1
              </text>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
