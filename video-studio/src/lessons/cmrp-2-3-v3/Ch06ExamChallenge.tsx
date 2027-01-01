import React from 'react';
import { ExamChallengeFrame } from '../../v3/ExamChallengeFrame';
import type { V3ChapterProps } from '../../v3/types';
import { LESSON_COPY } from './copy';

export const Ch06ExamChallenge: React.FC<V3ChapterProps> = ({ lang = 'ar', subBeats }) => {
  return (
    <ExamChallengeFrame
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      figureCode="FIG 2.3.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP PILLAR 2 • RCM DECISION & FFI TRAPS"
      chapterTitle={LESSON_COPY.ch06Title}
      scenarioEyebrow={{
        ar: 'اختبار عملي حي — صمام أمان غلاية PRV',
        en: 'LIVE EXAM SCENARIO — BOILER PRV VALVE',
      }}
      scenarioHeadline={{
        ar: 'صمام أمان ضغط (PRV) في غلاية صناعية متوسط عمر عطله المخفي 10 سنوات (120 شهراً)، ويشترط فريق السلامة جاهزية لا تقل عن 99% عند الطلب (U = 0.01).',
        en: 'A boiler pressure relief valve (PRV) has a hidden failure MTBF of 10 years (120 months). Process safety mandates at least 99% availability on demand (U = 0.01).',
      }}
      scenarioMetrics={[
        { label: { ar: 'متوسط العمر المخفي', en: 'Hidden MTBF' }, value: '120 mo', accent: '#38BDF8' },
        { label: { ar: 'الجاهزية المطلوبة', en: 'Target Avail.' }, value: '99.0%', accent: '#34D399' },
        { label: { ar: 'عدم الجاهزية القصوى', en: 'Max Unavail. U' }, value: '0.01', accent: '#FBBF24' },
      ]}
      questionPrompt={{
        ar: 'باستخدام معادلة FFI = 2 × U × MTBF، ما هي فترة الاختبار الدوري (FFT) المعتمدة؟',
        en: 'Using FFI = 2 × U × MTBF, what is the compliant periodic proof-test (FFT) interval?',
      }}
      options={[
        {
          letter: 'A',
          label: {
            ar: 'كل شهرين (2.4 شهر وتُقرّب للأسفل لضمان جاهزية 99.17%).',
            en: 'Every 2 months (2.4 mo rounded down for 99.17% availability).',
          },
          isCorrect: true,
          trapNote: {
            ar: 'صحيح! FFI = 2 × 0.01 × 120 = 2.4 شهر ← نقرّب للأسفل إلى شهرين.',
            en: 'Correct! FFI = 2 × 0.01 × 120 = 2.4 mo → round down to 2 mo.',
          },
        },
        {
          letter: 'B',
          label: {
            ar: 'كل 6 أشهر لأنها دورة نصف سنوية مريحة لفريق الصيانة.',
            en: 'Every 6 months because it is a convenient semi-annual midpoint.',
          },
          isCorrect: false,
          trapNote: {
            ar: 'تعطي عدم جاهزية 2.5% (جاهزية 97.5%) — تفشل في شرط السلامة!',
            en: 'Yields U = 2.5% (97.5% availability) — misses the 99% floor!',
          },
        },
        {
          letter: 'C',
          label: {
            ar: 'كل 12 شهراً (مرة واحدة سنوياً أثناء العمرة المجدولة).',
            en: 'Every 12 months (once per year during annual turnaround).',
          },
          isCorrect: false,
          trapNote: {
            ar: 'تعطي عدم جاهزية 5.0% (جاهزية 95.0%) — خطر كارثي على الغلاية!',
            en: 'Yields U = 5.0% (95.0% availability) — critical boiler hazard!',
          },
        },
      ]}
      solutionEquation="FFI = 2 × 0.01 × 120 = 2.4 mo → 2 mo"
      solutionExplainer={{
        ar: 'في أنظمة السلامة، التقريب يكون دائماً للأسفل لضمان بقاء الجاهزية الفعلية فوق الحد المطلوب.',
        en: 'For safety devices, always round DOWN so actual availability stays above target.',
      }}
      extraTraps={[
        {
          code: 'TRAP 01',
          title: { ar: 'القفز عن الأسئلة السبعة', en: 'Skipping Q1 Functions' },
          verdict: {
            ar: 'أي خطة تبدأ بالتزييت قبل تعريف الوظائف ليست RCM وفق SAE JA1011.',
            en: 'Starting with checklists instead of functions violates SAE JA1011.',
          },
        },
        {
          code: 'TRAP 02',
          title: { ar: 'السلامة بلا مهمة وقائية', en: 'Safety With No Task' },
          verdict: {
            ar: 'القرار الوحيد هو إعادة التصميم الإلزامية — يُحظر RTF منعاً باتاً.',
            en: 'Only Mandatory Redesign is allowed — RTF is forbidden.',
          },
        },
        {
          code: 'TRAP 03',
          title: { ar: 'الأجهزة الاحتياطية الساكنة', en: 'Dormant Standby Gear' },
          verdict: {
            ar: 'المولد الاحتياطي وصمام PRV وظائف مخفية تتطلب اختبار FFT دورياً.',
            en: 'Gensets & PRVs are hidden functions requiring periodic FFT.',
          },
        },
      ]}
      subBeats={subBeats}
    />
  );
};
