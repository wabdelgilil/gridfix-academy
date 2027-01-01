import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { BRAND_COPY, SvgBiText, t } from '../../v3/i18n';
import { beatSpring, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

const GOLDEN_PILLARS = [
  {
    num: '01',
    title: { ar: 'الأسئلة السبعة بالترتيب', en: '7 Questions in Order' },
    desc: { ar: 'ابدأ بالوظيفة ومعيار الأداء الكمي وفق معيار SAE JA1011.', en: 'Start with quantified functions under SAE JA1011.' },
    color: '#1482DB',
  },
  {
    num: '02',
    title: { ar: 'سياق التشغيل يحكم', en: 'Context Drives Plan' },
    desc: { ar: 'نفس المضخة تعطي CBM في التبريد الحرج و RTF في ري الحديقة.', en: 'Same pump: CBM in critical duty, RTF in garden.' },
    color: '#0F766E',
  },
  {
    num: '03',
    title: { ar: 'حماية الأعطال المخفية', en: 'Guard Hidden Failures' },
    desc: { ar: 'أجهزة الطوارئ وصمامات PRV تتطلب اختبار FFT دورياً.', en: 'PRVs & gensets require periodic FFT proof tests.' },
    color: '#BE123C',
  },
  {
    num: '04',
    title: { ar: 'إعادة التصميم للسلامة', en: 'Redesign for Safety' },
    desc: { ar: 'بلا مهمة وقائية لخطر سلامة أو بيئة → إعادة تصميم إلزامية.', en: 'No proactive task for S/E → Mandatory Redesign.' },
    color: '#D97706',
  },
  {
    num: '05',
    title: { ar: 'قرّب FFI للأسفل', en: 'Round FFI Down' },
    desc: { ar: 'حمّل المهام كأوامر عمل حية في CMMS وتجنّب الملفات الراكدة.', en: 'Load live CMMS WOs; avoid shelfware & paralysis.' },
    color: '#7C3AED',
  },
];

export const Ch07SummaryOutro: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const pillarsBeat = resolveBeat(subBeats, 'pillars', durationInFrames, 0.12);
  const bridgeBeat = resolveBeat(subBeats, 'bridgeNext', durationInFrames, 0.52);
  const ctaBeat = resolveBeat(subBeats, 'ctaPlatform', durationInFrames, 0.72);

  const bridgeP = beatSpring(frame, bridgeBeat, fps);
  const ctaP = beatSpring(frame, ctaBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch07Title}
      figureCode="FIG 2.3.7"
      sheetLabel="SHEET 07 / 07"
      referenceNote="COURSE RECAP • NEXT LESSON 2.4"
    >
      <div style={{ width: '100%', height: '100%', padding: '16px 26px 20px' }}>
        <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Section Title */}
          <SvgBiText lang={lang} x={1752} y={56} textAnchor="end" fill={EDITORIAL.ink} fontSize={34} fontWeight={800}>
            {lang === 'ar'
              ? 'الخلاصة الذهبية للدرس 2.3 — خمس قواعد للمصنع والامتحان'
              : 'Lesson 2.3 Golden Recap — Five Plant & Exam Rules'}
          </SvgBiText>
          <text x={48} y={52} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
            CMRP 2.3 // COMPLETE MASTERCLASS RECAP
          </text>
          <line x1={48} y1={76} x2={1752} y2={76} stroke={EDITORIAL.rule} strokeWidth={2} />

          {/* 5 Visual Numbered Pillar Ribbons */}
          {GOLDEN_PILLARS.map((item, idx) => {
            const p = beatSpring(frame, pillarsBeat + idx * 24, fps);
            const px = 48 + idx * 344;
            return (
              <g key={item.num} opacity={p} transform={`translate(${px}, ${106 + interpolate(p, [0, 1], [24, 0])})`}>
                <rect x={0} y={0} width={324} height={310} rx={16} fill="#FFFFFF" stroke={item.color} strokeWidth={2.5} />
                <rect x={0} y={0} width={324} height={14} rx={6} fill={item.color} />
                <circle cx={162} cy={72} r={34} fill={item.color} />
                <text x={162} y={83} textAnchor="middle" fill="#FFFFFF" fontSize={26} fontWeight={800} fontFamily={IBM_MONO}>
                  {item.num}
                </text>
                <SvgBiText lang={lang} x={162} y={146} textAnchor="middle" fill="#0F172A" fontSize={23} fontWeight={800}>
                  {t(lang, item.title)}
                </SvgBiText>
                <foreignObject x={18} y={168} width={288} height={124}>
                  <div
                    style={{
                      fontFamily: 'IBM Plex Sans Arabic, sans-serif',
                      direction: lang === 'ar' ? 'rtl' : 'ltr',
                      textAlign: 'center',
                      fontSize: 19,
                      fontWeight: 600,
                      lineHeight: 1.55,
                      color: '#475569',
                    }}
                  >
                    {t(lang, item.desc)}
                  </div>
                </foreignObject>
              </g>
            );
          })}

          {/* Bridge to Lesson 2.4 */}
          <g opacity={bridgeP} transform={`translate(48, ${448 + interpolate(bridgeP, [0, 1], [18, 0])})`}>
            <rect x={0} y={0} width={1704} height={154} rx={16} fill="#FBF9F5" stroke="#1482DB" strokeWidth={2.5} />
            <rect x={28} y={32} width={274} height={90} rx={12} fill="#1482DB" />
            <text x={165} y={68} textAnchor="middle" fill="#DBEAFE" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
              UP NEXT IN COURSE
            </text>
            <text x={165} y={104} textAnchor="middle" fill="#FFFFFF" fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
              CMRP 2.4 →
            </text>

            <SvgBiText lang={lang} x={1666} y={68} textAnchor="end" fill="#0F172A" fontSize={29} fontWeight={800}>
              {lang === 'ar'
                ? 'الجسر للدرس القادم (2.4): تحليل ويبول (Weibull) ومزيج الصيانة الأمثل'
                : 'Next Lesson (2.4): Weibull Analysis & Optimal Maintenance Mix'}
            </SvgBiText>
            <SvgBiText lang={lang} x={1666} y={114} textAnchor="end" fill="#475569" fontSize={22} fontWeight={600}>
              {lang === 'ar'
                ? 'كيف نحسب معامل الشكل بيتا (β) بالأرقام لنعرف متى نستبدل بالزمن ومتى نعتمد على CBM؟'
                : 'How do we compute the Weibull shape parameter (β) to separate wear-out from random faults?'}
            </SvgBiText>
          </g>

          {/* Bottom Clean Platform CTA (Strictly academy.gridfix.net) */}
          <g opacity={ctaP} transform={`translate(48, ${634 + interpolate(ctaP, [0, 1], [22, 0])})`}>
            <rect x={0} y={0} width={1704} height={212} rx={18} fill="#0F172A" stroke="#10B981" strokeWidth={3} />
            <rect x={42} y={48} width={488} height={116} rx={14} fill="#064E3B" stroke="#10B981" strokeWidth={2.5} />
            <text x={286} y={92} textAnchor="middle" fill="#A7F3D0" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
              FREE INTERACTIVE PLATFORM
            </text>
            <text x={286} y={138} textAnchor="middle" fill="#34D399" fontSize={34} fontWeight={800} fontFamily={IBM_MONO}>
              {BRAND_COPY.platformUrl}
            </text>

            <SvgBiText lang={lang} x={1662} y={90} textAnchor="end" fill="#FFFFFF" fontSize={34} fontWeight={800}>
              {lang === 'ar'
                ? 'جرّب «شجرة قرار RCM» التفاعلية و6 سيناريوهات امتحانية مجاناً'
                : 'Try the Free RCM Decision Tree & 6 CMRP Exam Scenarios'}
            </SvgBiText>
            <SvgBiText lang={lang} x={1662} y={142} textAnchor="end" fill="#CBD5E1" fontSize={24} fontWeight={600}>
              {lang === 'ar'
                ? 'تفاعل بنفسك مع الـ 5 رسوم هندسية وشرائح المذاكرة البصرية لدرس CMRP 2.3 — الرابط في الوصف'
                : 'Interact directly with all 5 engineering visuals and study deck for Lesson 2.3 — link in description'}
            </SvgBiText>
          </g>
        </svg>
      </div>
    </EditorialSheetV3>
  );
};
