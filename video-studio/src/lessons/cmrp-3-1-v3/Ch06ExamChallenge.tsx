import React from 'react';
import { ExamChallengeFrame } from '../../v3/ExamChallengeFrame';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch06ExamChallenge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  return (
    <ExamChallengeFrame
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      figureCode="FIG 3.1.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP PILLAR 2 • PROCESS FLOW EXAM TRAPS"
      chapterTitle={LESSON_COPY.ch06Title}
      scenarioEyebrow={{
        ar: 'اختبار عملي حي — قرار استثمار رأسمالي 350,000$',
        en: 'LIVE EXAM SCENARIO — $350,000 CAPEX DECISION',
      }}
      scenarioHeadline={{
        ar: 'يطالب المدير المالي بشراء فوهة تعبئة موازية بقيمة 350,000$ فوراً، بينما تكشف السجلات فقدان 90 دقيقة في كل وردية (8 ساعات) بسبب الاستراحات وتبديل الورديات.',
        en: 'Finance wants a $350,000 parallel filler immediately, yet downtime logs reveal 90 minutes lost per 8-hour shift to breaks, handovers, and un-staged supplies.',
      }}
      scenarioMetrics={[
        { label: { ar: 'طول الوردية', en: 'Shift Length' }, value: '480 min', accent: '#38BDF8' },
        { label: { ar: 'الوقت الضائع', en: 'Lost Time' }, value: '90 min', accent: '#F43F5E' },
        { label: { ar: 'تكلفة الفوهة', en: 'Capex Ask' }, value: '$350,000', accent: '#FBBF24' },
      ]}
      questionPrompt={{
        ar: 'أي ترتيب للقرارات يتطابق مع خطوات التركيز الخمس قبل صرف الميزانية الرأسمالية؟',
        en: 'Which decision order aligns with Goldratt’s Five Focusing Steps before spending capex?',
      }}
      options={[
        {
          letter: 'A',
          label: {
            ar: 'الاستغلال والإخضاع أولاً (استرداد 90 دقيقة/وردية) ثم تقييم الرفع الرأسمالي.',
            en: 'Exploit & Subordinate first (recover 90 min/shift), then evaluate capex.',
          },
          isCorrect: true,
          trapNote: {
            ar: 'صحيح! استرداد 90 ÷ 480 = 18.75% من وقت الوردية يرفع المبيعات فوراً بأقل تكلفة.',
            en: 'Correct! Recovering 90 ÷ 480 = 18.75% shift time unlocks revenue cheaply.',
          },
        },
        {
          letter: 'B',
          label: {
            ar: 'شراء فوهة التعبئة الموازية فوراً لأن الرفع الرأسمالي أسرع من التنسيق.',
            en: 'Buy the parallel filler right away — capex beats cross-team coordination.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'فخ شهير! نفس العادات التنظيمية ستضيع 18.75% من وقت الماكينة الجديدة أيضاً.',
            en: 'Classic trap! Unfixed habits waste 18.75% of the new machine too.',
          },
        },
        {
          letter: 'C',
          label: {
            ar: 'رفع سرعة محطة التغليف الكرتوني أولاً لتقليص انتظار المنتج النهائي.',
            en: 'Speed up carton packing first to shorten finished-goods wait time.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'التغليف محطة غير خانقة — تسريعها لا يعوّض دقيقة واحدة من توقفات التعبئة.',
            en: 'Packing is a non-constraint — recovers zero filler downtime.',
          },
        },
      ]}
      solutionEquation="90 ÷ 480 = 18.75% Lost → Step 2 Exploit First"
      solutionExplainer={{
        ar: 'لا تقفز من التحديد (1) إلى الرفع الرأسمالي (4) قبل استنفاد الاستغلال (2) والإخضاع (3).',
        en: 'Never jump from Step 1 (Identify) to Step 4 (Elevate) before Steps 2 & 3.',
      }}
      extraTraps={[
        {
          code: 'TRAP 01',
          title: { ar: 'فخ المتوسط الحسابي', en: 'Arithmetic Mean Trap' },
          verdict: {
            ar: 'سقف الخط المتسلسل يساوي الحد الأدنى min لا متوسط المحطات.',
            en: 'Sequential line output is min(Ri), never the average.',
          },
        },
        {
          code: 'TRAP 02',
          title: { ar: 'تصفير المخزن قبل القيد', en: 'Zero-Buffer Fallacy' },
          verdict: {
            ar: 'إلغاء المخزن الواقي يترك القيد يجوع عند أول توقف قصير.',
            en: 'Zero buffer starves the constraint on any micro-stop.',
          },
        },
        {
          code: 'TRAP 03',
          title: { ar: 'القصور الذاتي (Inertia)', en: 'Constraint Inertia' },
          verdict: {
            ar: 'بعد كسر التعبئة (150)، ينتقل القيد فوراً للتغطية (110).',
            en: 'After lifting Filling to 150, Capping (110) leads.',
          },
        },
      ]}
      subBeats={subBeats}
    />
  );
};
