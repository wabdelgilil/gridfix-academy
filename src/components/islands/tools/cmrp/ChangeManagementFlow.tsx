import { useState } from 'react';

interface ChangeManagementFlowProps {
  lang?: 'ar' | 'en';
}

interface KotterStepItem {
  n: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  actionAr: string;
  actionEn: string;
  pitfallAr: string;
  pitfallEn: string;
  checkAr: string;
  checkEn: string;
}

const STEPS: KotterStepItem[] = [
  {
    n: 1,
    titleAr: 'خلق الإحساس بالإلحاح',
    titleEn: 'Create a Sense of Urgency',
    descAr:
      'كسر الاطمئنان الكاذب بإظهار خسائر التوقف ومقارنة المنافسين وإثبات أن ثقافة رد الفعل تهدد الوظائف.',
    descEn:
      'Break complacency by presenting real downtime losses and competitor gaps, showing that reactive culture threatens jobs.',
    actionAr:
      'اعرض بيانات مالية موثقة لهدر الأعطال التفاعلية على الإدارة والفنيين معاً.',
    actionEn:
      'Share verified financial downtime loss data with leadership and technicians together.',
    pitfallAr: 'الادعاء بأن المصنع يعمل هكذا منذ سنوات ولا داعي للتغيير.',
    pitfallEn:
      'Claiming the plant has run this way for decades so no change is needed.',
    checkAr: 'هل يدرك غالبية الفريق أن البقاء على الوضع الراهن خطر حقيقي؟',
    checkEn:
      'Does most of the team agree that staying unchanged carries real risk?',
  },
  {
    n: 2,
    titleAr: 'تشكيل التحالف القيادي',
    titleEn: 'Build a Guiding Coalition',
    descAr:
      'فريق نواة يضم قادة مؤثرين من الصيانة والتشغيل والسلامة والإمداد يتمتعون بالسلطة والمصداقية.',
    descEn:
      'A core team of credible leaders across Maintenance, Operations, Safety, and Supply Chain with real authority.',
    actionAr:
      'اختر مدير الإنتاج ومهندس الاعتمادية ومشرفاً مخضرماً موثوقاً لقيادة المبادرة معاً.',
    actionEn:
      'Pair the Operations Manager, Reliability Engineer, and a respected veteran supervisor.',
    pitfallAr: 'قصر الفريق على مهندسي الصيانة فيبدو المشروع شأناً خاصاً بالورشة.',
    pitfallEn:
      'Limiting the team to maintenance engineers so it looks like a workshop-only project.',
    checkAr: 'هل يضم الفريق قائداً مسموع الكلمة من كل إدارة معنية؟',
    checkEn: 'Is every affected department represented by a respected voice?',
  },
  {
    n: 3,
    titleAr: 'بناء الرؤية',
    titleEn: 'Form a Strategic Vision',
    descAr:
      'صياغة هدف بسيط وجذاب يُشرح في دقائق ويربط صحة المعدات بالأمان الوظيفي وراحة البال.',
    descEn:
      'Craft a clear, compelling goal explainable in minutes that links asset health to safety and calm shifts.',
    actionAr:
      'اكتب ميثاق اعتمادية من صفحة واحدة يحدد الهدف والموعد والمكسب للجميع.',
    actionEn:
      'Write a one-page reliability charter stating target, timeline, and value for everyone.',
    pitfallAr: 'خطط ضخمة معقدة بلغة أكاديمية لا يفهمها الفنيون والمشغلون.',
    pitfallEn:
      'Massive academic slide decks that floor technicians cannot translate into action.',
    checkAr: 'هل يستطيع أي فني شرح الرؤية بكلماته الخاصة؟',
    checkEn: 'Can any technician explain the vision in their own words?',
  },
  {
    n: 4,
    titleAr: 'توصيل الرؤية وحشد الدعم',
    titleEn: 'Enlist a Volunteer Army',
    descAr:
      'تكرار الرؤية عبر كل قناة: الطوابير الصباحية واللوحات البصرية والاجتماعات وقصص النجاح.',
    descEn:
      'Repeat the vision through every channel: shift huddles, visual boards, meetings, and real stories.',
    actionAr: 'خصص عشر دقائق في بداية كل وردية لمناقشة تقدم الاعتمادية.',
    actionEn:
      'Dedicate ten minutes in each shift huddle to review reliability progress.',
    pitfallAr: 'الاكتفاء ببريد رسمي واحد وتوقع تغير السلوك تلقائياً.',
    pitfallEn:
      'Sending one official email and expecting behavior to change automatically.',
    checkAr: 'هل سمع كل موظف بالرؤية أكثر من مرة ومن أكثر من مصدر؟',
    checkEn:
      'Has every employee heard the vision repeatedly from multiple leaders?',
  },
  {
    n: 5,
    titleAr: 'تمكين العاملين وإزالة العقبات',
    titleEn: 'Enable Action by Removing Barriers',
    descAr:
      'توفير الأدوات الدقيقة والتمويل وتبسيط السياسات التي تعاقب المبلِّغ عن العيوب.',
    descEn:
      'Provide precision tools, funding, and streamlined processes while ending blame for reporting defects.',
    actionAr:
      'جهز الحواسيب اللوحية المرتبطة بالنظام وبسّط إجراءات صرف قطع الغيار.',
    actionEn:
      'Deploy field tablets linked to CMMS and simplify spare-parts issue rules.',
    pitfallAr:
      'مطالبة الفني بالعمل الدقيق مع رفض شراء مفاتيح العزم وأجهزة القياس.',
    pitfallEn:
      'Demanding precision work while refusing to purchase torque wrenches or alignment tools.',
    checkAr: 'هل يملك الفني كل ما يحتاجه للعمل الاستباقي فعلاً؟',
    checkEn:
      'Does every technician truly have the tools needed for proactive work?',
  },
  {
    n: 6,
    titleAr: 'تحقيق المكاسب السريعة',
    titleEn: 'Generate Short-Term Wins',
    descAr:
      'نتائج ملموسة خلال 60 إلى 90 يوماً على معدة حرجة لإثبات الجدوى وحماية دعم الإدارة.',
    descEn:
      'Deliver visible results in 60–90 days on a critical asset to prove value and protect sponsorship.',
    actionAr:
      'اقضِ على عطل متكرر في مضخة مزمنة بالمحاذاة الدقيقة ومانع تسرب مناسب.',
    actionEn:
      'Eliminate a chronic pump failure through precision laser alignment and a proper seal.',
    pitfallAr:
      'انتظار الوفورات الكبرى بعد سنوات دون الاحتفال بالنجاحات الأولى.',
    pitfallEn:
      'Waiting years for massive budget savings without celebrating early proof points.',
    checkAr: 'هل لديك نصر واحد موثق بالأرقام تعرضه على الإدارة العليا؟',
    checkEn:
      'Do you have at least one documented win with verified numbers to share?',
  },
  {
    n: 7,
    titleAr: 'ترسيخ المكتسبات',
    titleEn: 'Sustain Acceleration',
    descAr:
      'استغلال الزخم لتوسيع التخطيط والجدولة على باقي الخطوط دون إعلان نصر مبكر.',
    descEn:
      'Use momentum to scale planning and scheduling across remaining lines without declaring victory early.',
    actionAr:
      'حدّث خطط الصيانة القديمة ودرّب الدفعة الثانية من الفنيين والمشغلين.',
    actionEn:
      'Refresh legacy PM plans and coach the next wave of technicians and operators.',
    pitfallAr: 'إعلان النصر بعد أول نجاح فيعود الجميع لثقافة إطفاء الحرائق.',
    pitfallEn:
      'Declaring victory after one win, allowing teams to relapse into firefighting.',
    checkAr: 'هل توسع التطبيق بدل الاحتفال بالتوقف؟',
    checkEn:
      'Are you expanding the change rather than relaxing after early gains?',
  },
  {
    n: 8,
    titleAr: 'تثبيت الثقافة الجديدة',
    titleEn: 'Institute Change',
    descAr:
      'ربط الترقية والمكافآت والتوظيف بالسلوك الاستباقي حتى تصبح الموثوقية طريقة العمل الطبيعية.',
    descEn:
      'Embed proactive behaviors into hiring, rewards, and promotions so reliability outlasts any single leader.',
    actionAr:
      'اجعل تقييم المشرفين مبنياً على غياب الأعطال وزمن المفتاح لا على بطولات الطوارئ الليلية.',
    actionEn:
      'Evaluate supervisors on failure prevention and wrench time rather than midnight heroics.',
    pitfallAr: 'ضياع كل شيء برحيل الراعي الأول ما لم تُدوَّن الثقافة سياسة رسمية.',
    pitfallEn:
      'Losing all progress when the original sponsor leaves because habits were never institutionalized.',
    checkAr: 'هل تستمر الممارسات الجديدة حتى لو تغير المدير؟',
    checkEn: 'Would the new habits survive if leadership changed tomorrow?',
  },
];

const ADKAR = [
  {
    id: 'awareness',
    letter: 'A',
    nameAr: 'الوعي',
    nameEn: 'Awareness',
    hintAr: 'هل يعي الموظف لماذا يجب إنهاء ثقافة الطوارئ؟',
    hintEn: 'Does the employee understand why firefighting must end?',
  },
  {
    id: 'desire',
    letter: 'D',
    nameAr: 'الرغبة',
    nameEn: 'Desire',
    hintAr: 'هل لديه دافع شخصي وما مكسبه من التغيير؟',
    hintEn: 'Is there personal motivation and a clear personal benefit?',
  },
  {
    id: 'knowledge',
    letter: 'K',
    nameAr: 'المعرفة',
    nameEn: 'Knowledge',
    hintAr: 'هل يعرف نظرياً كيف يستخدم الأدوات والنظام الجديد؟',
    hintEn: 'Do they know how to use the new tools and workflow?',
  },
  {
    id: 'ability',
    letter: 'A',
    nameAr: 'القدرة',
    nameEn: 'Ability',
    hintAr: 'هل يستطيع التطبيق عملياً دون خوف من الخطأ أو الإحراج؟',
    hintEn: 'Can they apply it on the job without fear of embarrassment?',
  },
  {
    id: 'reinforcement',
    letter: 'R',
    nameAr: 'التعزيز',
    nameEn: 'Reinforcement',
    hintAr: 'هل يُكافأ على السلوك الجديد حتى لا ينتكس؟',
    hintEn: 'Is the new behavior recognized and reinforced consistently?',
  },
];

export default function ChangeManagementFlow({
  lang = 'ar',
}: ChangeManagementFlowProps) {
  const isAr = lang === 'ar';
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'kotter' | 'adkar'>('kotter');
  const [scores, setScores] = useState<Record<string, number>>({
    awareness: 4,
    desire: 3,
    knowledge: 2,
    ability: 2,
    reinforcement: 1,
  });

  const step = STEPS[index];
  const lowest = Object.entries(scores).sort((a, b) => a[1] - b[1])[0];
  const lowestItem = ADKAR.find((a) => a.id === lowest[0]);
  const lowestName = lowestItem
    ? isAr
      ? lowestItem.nameAr
      : lowestItem.nameEn
    : lowest[0];

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مسار إدارة التغيير — خطوات كوتر الثماني مع فحص أدكار'
            : 'Change Management Path — Kotter 8 Steps & ADKAR Diagnostic'}
        </span>
        <div className="flex rounded-lg border border-slate-300 bg-[#FAF7F0] p-0.5 dark:border-slate-600 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('kotter')}
            className={`cursor-pointer rounded-md px-3 py-1 text-[11px] font-bold transition ${
              mode === 'kotter'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'نموذج كوتر (8)' : 'Kotter (8 Steps)'}
          </button>
          <button
            type="button"
            onClick={() => setMode('adkar')}
            className={`cursor-pointer rounded-md px-3 py-1 text-[11px] font-bold transition ${
              mode === 'adkar'
                ? 'bg-sky-700 text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
            }`}
          >
            {isAr ? 'فحص أدكار (ADKAR)' : 'ADKAR Check'}
          </button>
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 sm:p-5 dark:bg-slate-950/60">
        {mode === 'kotter' ? (
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
              {STEPS.map((s, i) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`cursor-pointer rounded-lg border px-1 py-2 text-center text-[11px] font-bold transition ${
                    i === index
                      ? 'border-amber-600 bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                      : i < index
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <div dir="ltr" className="font-mono">
                    0{s.n}
                  </div>
                  <div className="mt-0.5 line-clamp-1">
                    {isAr ? s.titleAr : s.titleEn}
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
              <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
                {isAr ? `المرحلة ${step.n} من 8` : `Step ${step.n} of 8`}
              </p>
              <h3 className="mt-0.5 text-base font-black text-slate-900 dark:text-white">
                {isAr ? step.titleAr : step.titleEn}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {isAr ? step.descAr : step.descEn}
              </p>
              <div className="mt-3 grid gap-2 text-xs sm:grid-cols-3">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">
                  <p className="font-bold text-emerald-800 dark:text-emerald-300">
                    {isAr ? 'الإجراء النموذجي' : 'Right Action'}
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    {isAr ? step.actionAr : step.actionEn}
                  </p>
                </div>
                <div className="rounded-lg border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-800 dark:bg-rose-950/30">
                  <p className="font-bold text-rose-800 dark:text-rose-300">
                    {isAr ? 'الفخ القاتل' : 'Common Pitfall'}
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    {isAr ? step.pitfallAr : step.pitfallEn}
                  </p>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-800 dark:bg-amber-950/30">
                  <p className="font-bold text-amber-800 dark:text-amber-300">
                    {isAr ? 'سؤال التحقق' : 'Check Question'}
                  </p>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    {isAr ? step.checkAr : step.checkEn}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setIndex(Math.max(0, index - 1))}
                  disabled={index === 0}
                  className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 disabled:cursor-not-allowed disabled:opacity-35 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                >
                  {isAr ? 'السابق' : 'Previous'}
                </button>
                <span
                  dir="ltr"
                  className="font-mono text-xs font-bold text-slate-600 dark:text-slate-400"
                >
                  {index + 1} / 8
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setIndex(Math.min(STEPS.length - 1, index + 1))
                  }
                  disabled={index === STEPS.length - 1}
                  className="cursor-pointer rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-35"
                >
                  {isAr ? 'المرحلة التالية' : 'Next Step'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
              {isAr
                ? 'قيّم الموظف من 1 إلى 5 في كل حلقة لاكتشاف نقطة الاختناق: التدريب لا يجدي إن كان الخلل في الوعي أو الرغبة، والمكاسب تضيع دون تعزيز.'
                : 'Score the individual from 1 to 5 on each stone to find the bottleneck: training fails when Awareness or Desire is missing, and gains fade without Reinforcement.'}
            </p>
            {ADKAR.map((a) => (
              <div
                key={a.id}
                className="rounded-lg border border-slate-300 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between text-sm">
                  <p className="font-bold text-slate-900 dark:text-white">
                    <span className="font-mono text-sky-700 dark:text-sky-400">
                      {a.letter}
                    </span>{' '}
                    — {isAr ? a.nameAr : a.nameEn}
                  </p>
                  <span
                    dir="ltr"
                    className="font-mono text-sm font-black text-slate-800 dark:text-slate-200"
                  >
                    {scores[a.id]} / 5
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {isAr ? a.hintAr : a.hintEn}
                </p>
                <input
                  type="range"
                  min={1}
                  max={5}
                  step={1}
                  value={scores[a.id]}
                  onChange={(e) =>
                    setScores({ ...scores, [a.id]: Number(e.target.value) })
                  }
                  className="mt-2 w-full accent-sky-700"
                />
              </div>
            ))}
            <div className="rounded-lg border border-slate-300 bg-[#EFECE4] p-4 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <p className="font-black text-slate-900 dark:text-white">
                {isAr ? 'نقطة الاختناق الحالية:' : 'Current Bottleneck:'}{' '}
                {lowestName}{' '}
                <span dir="ltr" className="font-mono">
                  ({lowest[1]} / 5)
                </span>
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {isAr
                  ? 'عالج هذه الحلقة أولاً: وعي غائب يحتاج حقائق موثقة، ورغبة غائبة تحتاج مصلحة واضحة، ومعرفة أو قدرة ناقصة تحتاج تدريباً فردياً صبوراً، وتعزيز غائب يحتاج تقديراً مستمراً.'
                  : 'Address this stone first: low Awareness needs clear loss data, low Desire needs personal relevance, low Knowledge or Ability needs patient coaching, and low Reinforcement needs visible recognition.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
