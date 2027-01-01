import React from 'react';
import { ExamChallengeFrame } from '../../v3/ExamChallengeFrame';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch06ExamChallenge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  return (
    <ExamChallengeFrame
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      figureCode="FIG 2.2.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP QUIZ 2.2 • FMEA RPN TRAP"
      chapterTitle={LESSON_COPY.ch06Title}
      scenarioEyebrow={{
        ar: 'اختبار عملي حي — مصنع أسمدة (مضخة ضغط عالٍ)',
        en: 'LIVE EXAM SCENARIO — FERTILIZER PLANT PUMP',
      }}
      scenarioHeadline={{
        ar: 'أثناء تحليل FMEA لمضخة ضغط عالٍ ظهر نمطان: النمط (1) برقم RPN = 160 والنمط (2) برقم RPN = 90 مع خطر انفجار كيميائي يهدد الأرواح.',
        en: 'During FMEA of a high-pressure pump, Mode (1) scored RPN = 160 while Mode (2) scored RPN = 90 with a lethal chemical explosion effect.',
      }}
      scenarioMetrics={[
        { label: { ar: 'النمط (1)', en: 'Mode 1' }, value: 'S=4 O=8 D=5 (160)', accent: '#FBBF24' },
        { label: { ar: 'النمط (2)', en: 'Mode 2' }, value: 'S=10 O=1 D=9 (90)', accent: '#FB7185' },
      ]}
      questionPrompt={{
        ar: 'وفق معايير SMRP و AIAG-VDA، ما القرار الهندسي الصحيح لأولوية المعالجة؟',
        en: 'Per SMRP and AIAG-VDA standards, which failure mode receives top priority?',
      }}
      options={[
        {
          letter: 'A',
          label: {
            ar: 'الأولوية المطلقة للنمط (2) لأن شدته S = 10 تمثل خطراً كارثياً على الأرواح.',
            en: 'Absolute priority to Mode (2) because Severity S = 10 threatens lives.',
          },
          isCorrect: true,
          trapNote: {
            ar: 'صحيح! أي نمط بشدة 9 أو 10 يتصدر المعالجة فوراً مهما انخفض رقم RPN.',
            en: 'Correct! Any S = 9 or 10 mode leads immediately regardless of RPN.',
          },
        },
        {
          letter: 'B',
          label: {
            ar: 'معالجة النمط (1) أولاً لأن 160 أكبر رياضياً من 90 بصرامة.',
            en: 'Treat Mode (1) first strictly because 160 is larger than 90.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'فخ RPN الشهير! الاتباع الأعمى لحاصل الضرب يتجاهل السلامة المهنية.',
            en: 'Classic RPN trap! Blind product sorting ignores life safety.',
          },
        },
        {
          letter: 'C',
          label: {
            ar: 'تجاهل النمطين والتركيز فقط على الأنماط التي تفوق 200.',
            en: 'Ignore both modes and treat only scores above 200.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'خطأ جسيم! حدود القطع الاعتباطية مرفوضة في SMRP و AIAG-VDA.',
            en: 'Fatal error! Arbitrary RPN cutoffs are banned by SMRP & AIAG-VDA.',
          },
        },
      ]}
      solutionEquation="Rule: S = 9 or 10  →  AP = HIGH (First!)"
      solutionExplainer={{
        ar: 'ممنوع فرز FMEA بحاصل الضرب وحده؛ الشدة القصوى (9–10) تتقدم دائماً قبل أي بند آخر.',
        en: 'Never sort FMEA by raw RPN alone; Severity 9–10 always takes top priority.',
      }}
      extraTraps={[
        {
          code: 'TRAP 01',
          title: { ar: 'اتجاه الكشف (D) معكوس', en: 'Reversed D Scale' },
          verdict: {
            ar: 'D = 1 أفضل كشف ممكن، و D = 10 عطل مخفي تماماً!',
            en: 'D = 1 is best detection; D = 10 is completely blind!',
          },
        },
        {
          code: 'TRAP 02',
          title: { ar: 'علاج الشدة بالحساسات', en: 'Sensors Cannot Cut S' },
          verdict: {
            ar: 'الحساسات تخفض D فقط؛ إعادة التصميم وحدها تخفض S.',
            en: 'Sensors lower D only; only redesign lowers S.',
          },
        },
        {
          code: 'TRAP 03',
          title: { ar: 'كتابة FMEA منفرداً', en: 'Solo Desk FMEA' },
          verdict: {
            ar: 'مرفوض — يلزم فريق متعدد التخصصات لشمولية التحليل.',
            en: 'Rejected — cross-functional team is mandatory.',
          },
        },
      ]}
      subBeats={subBeats}
    />
  );
};
