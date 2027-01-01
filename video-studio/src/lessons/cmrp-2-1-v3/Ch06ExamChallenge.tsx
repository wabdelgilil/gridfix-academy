import React from 'react';
import { ExamChallengeFrame } from '../../v3/ExamChallengeFrame';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch06ExamChallenge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  return (
    <ExamChallengeFrame
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      figureCode="FIG 2.1.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP PILLAR 3 • ASSET CRITICALITY EXAM"
      chapterTitle={LESSON_COPY.ch06Title}
      scenarioEyebrow={{
        ar: 'اختبار عملي حي — سؤال حقيقي من بنك CMRP 2.1',
        en: 'LIVE EXAM SCENARIO — FROM CMRP 2.1 QUIZ BANK',
      }}
      scenarioHeadline={{
        ar: 'مصنع أغذية لديه مضختان متطابقتان (إتاحة كل واحدة 95%): الأولى منفردة على خط البسترة، والثانية معها بديل احتياطي جاهز (1+1).',
        en: 'A food plant runs two identical pumps (95% standalone availability): Pump 1 runs solo on pasteurization; Pump 2 has a ready 1+1 standby.',
      }}
      scenarioMetrics={[
        { label: { ar: 'إتاحة المضخة', en: 'Pump A' }, value: '95%', accent: '#38BDF8' },
        { label: { ar: 'التهيئة', en: 'Setup' }, value: '1+1 Standby', accent: '#34D399' },
        { label: { ar: 'احتمال التوقف q', en: 'Unavail q' }, value: '0.05', accent: '#FBBF24' },
      ]}
      questionPrompt={{
        ar: 'كيف يؤثر وجود المضخة البديلة على إتاحة المنظومة وتصنيف الحرجية للمضخة الثانية؟',
        en: 'How does the installed standby affect system availability and the criticality tier of Pump 2?',
      }}
      options={[
        {
          letter: 'A',
          label: {
            ar: 'ترتفع الإتاحة إلى 99.75% وتنخفض المضخة الثانية إلى فئة B، بينما تبقى الأولى فئة A.',
            en: 'Availability jumps to 99.75% and Pump 2 drops to Tier B; Pump 1 stays Tier A.',
          },
          isCorrect: true,
          trapNote: {
            ar: 'صحيح! في التوازي: 1 − (0.05 × 0.05) = 99.75% لأن الخط لا يقف إلا إذا فشلتا معاً.',
            en: 'Correct! Parallel 1+1: 1 − 0.05² = 99.75%. Both must fail simultaneously.',
          },
        },
        {
          letter: 'B',
          label: {
            ar: 'تنخفض الإتاحة إلى 90.25% بضرب 0.95 × 0.95، وتزيد الحرجية.',
            en: 'Availability drops to 90.25% (0.95 × 0.95), raising criticality.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'فخ شهير! الضرب المباشر للأنظمة المتسلسلة (Series) فقط وليس المتوازية!',
            en: 'Classic trap! Direct multiplication is for Series systems only, never Parallel!',
          },
        },
        {
          letter: 'C',
          label: {
            ar: 'لا فرق إطلاقاً لأن المضختين من نفس الموديل والسعر.',
            en: 'Zero difference because both pumps share the same model and price.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'الحرجية صفة الوظيفة وسياق التشغيل وليست صفة المعدن أو الفاتورة.',
            en: 'Criticality belongs to operating context, never to steel or purchase price.',
          },
        },
      ]}
      solutionEquation="A_sys = 1 − (1 − 0.95)² = 1 − 0.0025 = 99.75%"
      solutionExplainer={{
        ar: 'سياق التشغيل يغيّر الحرجية حتى للمعدات المتطابقة تماماً: 21.9 ساعة توقف فقط بدلاً من 438 ساعة.',
        en: 'Operating context shifts criticality even for identical hardware: 21.9 hrs/yr vs. 438 hrs/yr.',
      }}
      extraTraps={[
        {
          code: 'TRAP 01',
          title: { ar: 'صمام الأمان (PSV)', en: 'PSV Blind Math' },
          verdict: {
            ar: 'EHS = 5 يقفله فئة A تلقائياً — ممنوع الضرب 1×5 = C.',
            en: 'EHS = 5 locks Tier A automatically — never 1×5 = C.',
          },
        },
        {
          code: 'TRAP 02',
          title: { ar: 'القطع التأمينية (Rotor)', en: 'Insurance Spares' },
          verdict: {
            ar: 'بوليصة تأمين ضد توقف 16 أسبوعاً — ليست مخزوناً راكداً.',
            en: 'Protects against a 16-week outage — NOT dead stock.',
          },
        },
        {
          code: 'TRAP 03',
          title: { ar: 'تسرب زيت فئة C', en: 'Tier C Oil Spill' },
          verdict: {
            ar: 'يرفع أمر الشغل إلى P1 فوراً مع بقاء المضخة فئة C.',
            en: 'Escalates WO to P1 immediately; asset stays Tier C.',
          },
        },
      ]}
      subBeats={subBeats}
    />
  );
};
