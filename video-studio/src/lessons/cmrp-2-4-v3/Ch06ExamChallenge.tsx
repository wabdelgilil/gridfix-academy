import React from 'react';
import { ExamChallengeFrame } from '../../v3/ExamChallengeFrame';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch06ExamChallenge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  return (
    <ExamChallengeFrame
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      figureCode="FIG 2.4.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP PILLAR 3 • WEIBULL & AVAILABILITY EXAM TRAPS"
      chapterTitle={LESSON_COPY.ch06Title}
      scenarioEyebrow={{
        ar: 'اختبار عملي حي — سيناريو المضخة البترولية',
        en: 'LIVE EXAM SCENARIO — PETROLEUM PUMP',
      }}
      scenarioHeadline={{
        ar: 'عملت مضخة بترولية لمدة 8,000 ساعة تشغيل خلال العام، وتعرضت لـ 4 أعطال مفاجئة استغرقت زمناً إجمالياً للإصلاح الفعلي قدره 40 ساعة.',
        en: 'An oil pump operated for 8,000 hours during the year and experienced 4 sudden failures taking 40 total hours of active repair.',
      }}
      scenarioMetrics={[
        { label: { ar: 'ساعات التشغيل', en: 'Run Hours' }, value: '8,000 h', accent: '#38BDF8' },
        { label: { ar: 'عدد الأعطال', en: 'Failures' }, value: '4 Fails', accent: '#FBBF24' },
        { label: { ar: 'الإصلاح الفعلي', en: 'Repair Hrs' }, value: '40 hrs', accent: '#34D399' },
      ]}
      questionPrompt={{
        ar: 'ما هي قيم MTBF و MTTR والإتاحة الذاتية (Ai) لهذه المضخة؟',
        en: 'What are MTBF, MTTR, and Inherent Availability (Ai) for this pump?',
      }}
      options={[
        {
          letter: 'A',
          label: {
            ar: 'MTBF = 2,000 ساعة، MTTR = 10 ساعات، والإتاحة الذاتية Ai = 99.50%.',
            en: 'MTBF = 2,000 hrs, MTTR = 10 hrs, and Inherent Availability Ai = 99.50%.',
          },
          isCorrect: true,
          trapNote: {
            ar: 'صحيح! قسّمنا التشغيل والإصلاح على 4 أعطال ثم عوضنا في معادلة Ai.',
            en: 'Correct! Divide both run and repair hours by 4, then apply Ai.',
          },
        },
        {
          letter: 'B',
          label: {
            ar: 'MTBF = 8,000 ساعة، MTTR = 40 ساعة، والإتاحة = 80%.',
            en: 'MTBF = 8,000 hrs, MTTR = 40 hrs, and availability = 80%.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'فخ شهير! لم يتم القسمة على عدد الأعطال (4) لحساب المتوسطات.',
            en: 'Trap! Forgot to divide by the 4 failures to compute the means.',
          },
        },
        {
          letter: 'C',
          label: {
            ar: 'MTBF = 400 ساعة، MTTR = 4 ساعات، والإتاحة = 90%.',
            en: 'MTBF = 400 hrs, MTTR = 4 hrs, and availability = 90%.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'أرقام وحسابات لا تطابق معطيات التشغيل والإصلاح في السؤال.',
            en: 'Incorrect calculation that does not match the prompt data.',
          },
        },
      ]}
      solutionEquation="8,000 ÷ 4 = 2,000h | 40 ÷ 4 = 10h | Ai = 99.50%"
      solutionExplainer={{
        ar: 'احسب دائماً المتوسطات لكل عطل أولاً، ثم طبّق Ai = MTBF ÷ (MTBF + MTTR).',
        en: 'Always compute per-failure means first, then apply Ai = MTBF ÷ (MTBF + MTTR).',
      }}
      extraTraps={[
        {
          code: 'TRAP 01',
          title: { ar: 'MTBF للمصلَّح ≠ MTTF للمرمي', en: 'MTBF vs. MTTF' },
          verdict: {
            ar: 'اللمبة والفيوز والمحمل المستبدَل تأخذ MTTF وليس MTBF أبداً.',
            en: 'Non-repairables (bulbs/fuses) strictly use MTTF.',
          },
        },
        {
          code: 'TRAP 02',
          title: { ar: 'إيتا η ليست الوسيط 50%', en: 'Eta ≠ 50% Median' },
          verdict: {
            ar: 'عند t = η يكون الفشل 63.2% دائماً مهما كانت قيمة بيتا.',
            en: 'At t = η, cumulative failure is always 63.2%.',
          },
        },
        {
          code: 'TRAP 03',
          title: { ar: 'PM بالزمن عند β ≤ 1', en: 'Time PM at β ≤ 1' },
          verdict: {
            ar: 'تحت 1 ضارة وتزيد الأعطال، وعند 1 هدر ميزانية كامل!',
            en: 'Below 1 it harms; at 1 it wastes budget.',
          },
        },
      ]}
      subBeats={subBeats}
    />
  );
};
