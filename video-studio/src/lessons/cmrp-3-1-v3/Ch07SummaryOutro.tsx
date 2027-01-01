import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { BRAND_COPY, SvgBiText, t } from '../../v3/i18n';
import { beatSpring, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

const GOLDEN_PILLARS = [
  {
    num: '01',
    title: { ar: 'قانون الحد الأدنى', en: 'Minimum Rule' },
    desc: { ar: 'سقف الخط المتسلسل يساوي أبطأ محطة min لا المتوسط الحسابي.', en: 'Line output equals min(Ri), never the mean.' },
    color: '#0284C7',
  },
  {
    num: '02',
    title: { ar: 'الخطوات الخمس بالترتيب', en: '5 Focusing Steps' },
    desc: { ar: 'حدّد ← استغل ← أخضع قبل أي إنفاق رأسمالي في الرفع.', en: 'Identify, Exploit, Subordinate before Capex.' },
    color: '#D97706',
  },
  {
    num: '03',
    title: { ar: 'منظومة DBR الحية', en: 'DBR Protection' },
    desc: { ar: 'الطبلة تقود الإيقاع والمخزن يحمي من الجوع والحبل يمنع التكدس.', en: 'Drum paces, Buffer shields, Rope limits WIP.' },
    color: '#0F766E',
  },
  {
    num: '04',
    title: { ar: 'أولوية الصيانة المالية', en: 'Bottleneck ROI' },
    desc: { ar: 'ساعة ضائعة على القيد = 24,000$ مفقودة من المصنع للأبد.', en: '1 lost hr at constraint = $24,000 gone forever.' },
    color: '#BE123C',
  },
  {
    num: '05',
    title: { ar: 'حظر القصور الذاتي', en: 'No Inertia Trap' },
    desc: { ar: 'حدّث علامة القيد في CMMS فور انتقال الاختناق لمحطة أخرى.', en: 'Update CMMS Constraint Flag when it moves.' },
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
      figureCode="FIG 3.1.7"
      sheetLabel="SHEET 07 / 07"
      referenceNote="COURSE RECAP • NEXT LESSON 3.2 (OEE)"
    >
      <div style={{ width: '100%', height: '100%', padding: '16px 26px 20px' }}>
        <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <SvgBiText lang={lang} x={1752} y={56} textAnchor="end" fill={EDITORIAL.ink} fontSize={34} fontWeight={800}>
            {lang === 'ar'
              ? 'الخلاصة الذهبية للدرس 3.1 — خمس قواعد للمصنع والامتحان'
              : 'Lesson 3.1 Golden Recap — Five Plant & Exam Rules'}
          </SvgBiText>
          <text x={48} y={52} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
            CMRP 3.1 // COMPLETE MASTERCLASS RECAP
          </text>
          <line x1={48} y1={76} x2={1752} y2={76} stroke={EDITORIAL.rule} strokeWidth={2} />

          {/* 5 Numbered Pillars */}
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
                      fontFamily: IBM_ARABIC,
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

          {/* Bridge to Lesson 3.2 (OEE) */}
          <g opacity={bridgeP} transform={`translate(48, ${448 + interpolate(bridgeP, [0, 1], [18, 0])})`}>
            <rect x={0} y={0} width={1704} height={154} rx={16} fill="#FBF9F5" stroke="#1482DB" strokeWidth={2.5} />
            <rect x={28} y={32} width={274} height={90} rx={12} fill="#1482DB" />
            <text x={165} y={68} textAnchor="middle" fill="#DBEAFE" fontSize={15} fontWeight={800} fontFamily={IBM_MONO}>
              UP NEXT IN COURSE
            </text>
            <text x={165} y={104} textAnchor="middle" fill="#FFFFFF" fontSize={30} fontWeight={800} fontFamily={IBM_MONO}>
              CMRP 3.2 →
            </text>

            <SvgBiText lang={lang} x={1666} y={68} textAnchor="end" fill="#0F172A" fontSize={29} fontWeight={800}>
              {lang === 'ar'
                ? 'الجسر للدرس القادم (3.2): الفعالية الكلية للمعدات (OEE) والخسائر الست الكبار'
                : 'Next Lesson (3.2): Overall Equipment Effectiveness (OEE) & Six Big Losses'}
            </SvgBiText>
            <SvgBiText lang={lang} x={1666} y={114} textAnchor="end" fill="#475569" fontSize={22} fontWeight={600}>
              {lang === 'ar'
                ? 'بعد ما حددنا نقطة الاختناق وحميناها... كيف نقيس الإتاحة والأداء والجودة داخل القيد نفسه؟'
                : 'Now that we identified and shielded the bottleneck — how do we measure its Availability, Performance & Quality?'}
            </SvgBiText>
          </g>

          {/* Bottom Platform CTA (Strictly academy.gridfix.net) */}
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
                ? 'جرّب «محاكي الاختناق» التفاعلي و6 سيناريوهات امتحانية مجاناً'
                : 'Try the Free Bottleneck Simulator & 6 CMRP Exam Scenarios'}
            </SvgBiText>
            <SvgBiText lang={lang} x={1662} y={142} textAnchor="end" fill="#CBD5E1" fontSize={24} fontWeight={600}>
              {lang === 'ar'
                ? 'تفاعل مع الرسوم الهندسية الخمسة وشرائح المذاكرة لدرس CMRP 3.1 — الرابط في الوصف'
                : 'Interact with all 5 engineering visuals and study deck for Lesson 3.1 — link in description'}
            </SvgBiText>
          </g>
        </svg>
      </div>
    </EditorialSheetV3>
  );
};
