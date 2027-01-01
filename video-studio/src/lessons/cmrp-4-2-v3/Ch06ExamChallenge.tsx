import React from 'react';
import { ExamChallengeFrame } from '../../v3/ExamChallengeFrame';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch06ExamChallenge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  return (
    <ExamChallengeFrame
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      figureCode="FIG 4.2.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP PILLAR 5 • WORK MANAGEMENT EXAM TRAPS"
      chapterTitle={LESSON_COPY.ch06Title}
      scenarioEyebrow={{
        ar: 'اختبار عملي حي — سيناريو قسم الكهرباء',
        en: 'LIVE EXAM SCENARIO — ELECTRICAL DEPARTMENT',
      }}
      scenarioHeadline={{
        ar: 'يضم قسم الكهرباء 8 فنيين بمتوسط 30 ساعة صافية قابلة للجدولة أسبوعياً لكل فني، والتراكم الجاهز في نظام CMMS يبلغ 1,680 ساعة عمل.',
        en: 'The electrical shop has 8 technicians averaging 30 net schedulable hours/tech/week, with 1,680 hours of ready-to-schedule backlog in the CMMS.',
      }}
      scenarioMetrics={[
        { label: { ar: 'عدد الفنيين', en: 'Crew Size' }, value: '8 Techs', accent: '#38BDF8' },
        { label: { ar: 'الساعات الصافية', en: 'Net Hrs/Wk' }, value: '30 hrs/tech', accent: '#34D399' },
        { label: { ar: 'التراكم الجاهز', en: 'Ready Backlog' }, value: '1,680 hrs', accent: '#FBBF24' },
      ]}
      questionPrompt={{
        ar: 'ما حجم التراكم الجاهز بأسابيع العمالة (Crew-Weeks) وما تشخيصه الهندسي وفق SMRP؟',
        en: 'What is the Ready Backlog in Crew-Weeks, and what is the SMRP diagnosis?',
      }}
      options={[
        {
          letter: 'A',
          label: {
            ar: '7.0 أسابيع عمالة — تراكم خطر ومختنق فوق السقف الصحي (6 أسابيع).',
            en: '7.0 crew-weeks — Overloaded backlog above the 6-week healthy ceiling.',
          },
          isCorrect: true,
          trapNote: {
            ar: 'صحيح! المقام الصافي = 8 × 30 = 240 ساعة/أسبوع ← 1,680 ÷ 240 = 7.0 أسابيع.',
            en: 'Correct! Net capacity = 8 × 30 = 240 hrs/wk → 1,680 ÷ 240 = 7.0 wks.',
          },
        },
        {
          letter: 'B',
          label: {
            ar: '5.25 أسابيع عمالة — ضمن الهامش المقبول تماماً ولا يحتاج تدخلاً.',
            en: '5.25 crew-weeks — Comfortably inside the acceptable watch margin.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'فخ شهير! هذا ناتج القسمة على 40 ساعة خام (320) بدل 30 ساعة صافية (240).',
            en: 'Classic trap! Computed with 40 raw hrs (320) instead of 30 net hrs (240).',
          },
        },
        {
          letter: 'C',
          label: {
            ar: '2.1 أسابيع عمالة — في قلب النطاق العالمي المثالي (2–4 أسابيع).',
            en: '2.1 crew-weeks — Right inside the 2–4 week world-class band.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'خطأ في حساب المقام الأسبوعي الكلي قبل القسمة.',
            en: 'Denominator error before dividing ready backlog hours.',
          },
        },
      ]}
      solutionEquation="1,680 ÷ (8 × 30) = 1,680 ÷ 240 = 7.0 Crew-Weeks"
      solutionExplainer={{
        ar: 'استخدم دائماً الساعات الصافية القابلة للجدولة (30–34 ساعة) لا ساعات الوردية الخام (40 ساعة).',
        en: 'Always divide by Net Available Hours (30–34 hrs), never raw 40-hour shift totals.',
      }}
      extraTraps={[
        {
          code: 'TRAP 01',
          title: { ar: 'وهم التراكم الصفري (0.3 أسبوع)', en: '0.3-Week Backlog Illusion' },
          verdict: {
            ar: 'إنذار فائض عمالة أو أعمال غير مسجلة في CMMS — ليس إنجازاً!',
            en: 'Signals overstaffing or unlogged work — NOT success!',
          },
        },
        {
          code: 'TRAP 02',
          title: { ar: 'خلط الإلحاح الإداري بـ WCR', en: 'Urgency vs. True Priority' },
          verdict: {
            ar: 'ارتفاع الصوت لا يرفع WCR ولا يكسر الجدول المجمّد أبداً.',
            en: 'Loud voices never raise WCR or break the frozen week.',
          },
        },
        {
          code: 'TRAP 03',
          title: { ar: 'التراكم الكلي ≠ الجاهز', en: 'Total ≠ Ready Backlog' },
          verdict: {
            ar: 'الأوامر بانتظار قطع الغيار لا تدخل معادلة Crew-Weeks.',
            en: 'Jobs awaiting parts never enter Crew-Weeks scheduling.',
          },
        },
      ]}
      subBeats={subBeats}
    />
  );
};
