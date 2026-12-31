import { useId, useState } from 'react';

interface RcaFiveWhysLadderVisualProps {
  lang?: 'ar' | 'en';
}

type ScenarioId = 'bearing' | 'seal';

interface WhyStep {
  level: number;
  tag: string;
  tagEn: string;
  whyQ: string;
  whyQEn: string;
  answer: string;
  answerEn: string;
  evidence: string;
  evidenceEn: string;
  guessTrap: string;
  guessTrapEn: string;
  color: string;
}

const SCENARIOS: Record<
  ScenarioId,
  {
    label: string;
    labelEn: string;
    symptom: string;
    symptomEn: string;
    steps: WhyStep[];
    fixTitle: string;
    fixTitleEn: string;
    fixSummary: string;
    fixSummaryEn: string;
  }
> = {
  bearing: {
    label: 'قفل محمل المضخة (P-204)',
    labelEn: 'Pump Bearing Seizure (P-204)',
    symptom: 'توقف مفاجئ وانكسار عمود مضخة التبريد P-204.',
    symptomEn: 'Sudden trip and sheared shaft on cooling pump P-204.',
    fixTitle: 'الحل النظامي الجذري (Latent Fix)',
    fixTitleEn: 'Permanent Systemic Fix (Latent Root)',
    fixSummary:
      'إصدار بطاقة مهام مصوّرة في CMMS + تركيب وصلات تشحيم خارجية على 12 مضخة مماثلة.',
    fixSummaryEn:
      'Issue illustrated CMMS job packages + install remote grease lines on all 12 sister pumps.',
    steps: [
      {
        level: 1,
        tag: 'مادي',
        tagEn: 'Physical',
        whyQ: 'لماذا انكسر العمود؟',
        whyQEn: 'Why did the shaft shear?',
        answer: 'قفل المحمل الخلفي وتوقف فجأة تحت عزم التشغيل.',
        answerEn: 'The rear bearing seized solid under full running torque.',
        evidence: 'فحص الكسر (45° التواء) + تآكل وتزرق كرات المحمل.',
        evidenceEn: '45° torsional fracture + blued, galled bearing balls.',
        guessTrap: 'تخمين بدون فحص: «غالباً عمود مقلد أو ضعيف».',
        guessTrapEn: 'Unverified guess: "Probably a counterfeit weak shaft."',
        color: '#be123c',
      },
      {
        level: 2,
        tag: 'مادي',
        tagEn: 'Physical',
        whyQ: 'لماذا قفل المحمل؟',
        whyQEn: 'Why did the bearing seize?',
        answer: 'جفّ الشحم تماماً وارتفعت الحرارة إلى 138°C.',
        answerEn: 'Grease starved completely and temperature hit 138°C.',
        evidence: 'تجويف خالٍ من الزيت + قراءة حرارية مسجّلة قبل الفصل.',
        evidenceEn: 'Dry cavity inspection + logged 138°C thermal reading.',
        guessTrap: 'تخمين: «المصنع شغّل المضخة بسرعة زيادة».',
        guessTrapEn: 'Guess: "Operations probably ran the pump too fast."',
        color: '#c2410c',
      },
      {
        level: 3,
        tag: 'بشري',
        tagEn: 'Human',
        whyQ: 'لماذا جفّ الشحم؟',
        whyQEn: 'Why did the grease starve?',
        answer: 'تخطى الفني نقطة التشحيم الخلفية أثناء الجولة الوقائية.',
        answerEn:
          'The tech skipped the rear grease nipple during the PM round.',
        evidence: 'حلمة التشحيم جافة ومغطاة بالغبار رغم غلق التذكرة.',
        evidenceEn: 'Dry dusty nipple despite closed PM work order.',
        guessTrap: 'لوم: «الفني مهمل ويجب توبيخه أو خصم راتبه».',
        guessTrapEn: 'Blame: "Tech was careless and deserves a write-up."',
        color: '#b45309',
      },
      {
        level: 4,
        tag: 'كامن',
        tagEn: 'Latent',
        whyQ: 'لماذا تخطى الفني النقطة؟',
        whyQEn: 'Why was the nipple skipped?',
        answer: 'النقطة مخفية خلف واقي الكوبلنج ولا تظهر إلا بفكه.',
        answerEn: 'The nipple is hidden behind the coupling guard.',
        evidence: 'صورة ميدانية تُثبت انعدام الرؤية وزمن وصول صعب.',
        evidenceEn: 'Field photo proving zero line-of-sight access.',
        guessTrap: 'تجاهل: «الفني الخبير المفروض يحفظ مكانها».',
        guessTrapEn:
          'Dismissal: "An experienced tech should just remember it."',
        color: '#0369a1',
      },
      {
        level: 5,
        tag: 'كامن مؤسسي',
        tagEn: 'Latent System',
        whyQ: 'لماذا بقيت مخفية بلا تعليمات؟',
        whyQEn: 'Why was it undocumented & unextended?',
        answer: 'غياب SOP مصوّرة وبطاقة CMMS وعدم وجود معيار وصلة خارجية.',
        answerEn:
          'No illustrated SOP, CMMS map, or remote-lube design standard.',
        evidence: 'تدقيق أرشيف التخطيط: لا توجد وثيقة مهام محدثة منذ التشغيل.',
        evidenceEn:
          'Planner audit: zero updated job plans since commissioning.',
        guessTrap: 'الوقوف عند: «تنبيه الفنيين بتوخي الحذر».',
        guessTrapEn: 'Weak closeout: "Remind techs to be more careful."',
        color: '#047857',
      },
    ],
  },
  seal: {
    label: 'تسرب مانع التسرب (P-311)',
    labelEn: 'Recurring Seal Leak (P-311)',
    symptom: 'تسرب متكرر من مانع التسرب الميكانيكي 3 مرات خلال شهرين.',
    symptomEn: 'Mechanical seal leaked 3 times within two months.',
    fixTitle: 'الحل النظامي الجذري (Latent Fix)',
    fixTitleEn: 'Permanent Systemic Fix (Latent Root)',
    fixSummary:
      'إضافة مواصفة شراء إلزامية للمطاط المقاوم للحرارة + تدقيق استلام المخازن (QA Gate).',
    fixSummaryEn:
      'Enforce mandatory elastomer temperature spec in purchasing + receiving QA gate.',
    steps: [
      {
        level: 1,
        tag: 'مادي',
        tagEn: 'Physical',
        whyQ: 'لماذا تسرب المائع؟',
        whyQEn: 'Why did fluid leak past the seal?',
        answer: 'تصلّب الحلقة المطاطية (O-ring) وتشققها عند وجه الختم.',
        answerEn:
          'The elastomeric O-ring hardened and cracked at the seal face.',
        evidence: 'فحص الحلقة تحت المكبّر يُظهر شروخاً حرارية وهشاشة.',
        evidenceEn: 'Magnified inspection shows brittle thermal cracking.',
        guessTrap: 'تخمين: «المانع بالكامل سيء الحظ أو عيب مصنعي».',
        guessTrapEn: 'Guess: "Just a bad batch of seals."',
        color: '#be123c',
      },
      {
        level: 2,
        tag: 'مادي',
        tagEn: 'Physical',
        whyQ: 'لماذا تصلّبت الحلقة؟',
        whyQEn: 'Why did the O-ring harden?',
        answer:
          'المادة المركّبة (NBR) أقصى تحمل لها 100°C بينما الخط يعمل على 128°C.',
        answerEn: 'Installed NBR elastomer maxes at 100°C; line runs at 128°C.',
        evidence: 'قراءة مقياس الحرارة + مطابقة كتالوج الشركة المصنّعة.',
        evidenceEn: 'Line temperature log + OEM elastomer datasheet.',
        guessTrap: 'تخمين: «ربما زيادة ضغط التشغيل فقط».',
        guessTrapEn: 'Guess: "Maybe just a pressure spike."',
        color: '#c2410c',
      },
      {
        level: 3,
        tag: 'بشري',
        tagEn: 'Human',
        whyQ: 'لماذا رُكّبت مادة غير مطابقة؟',
        whyQEn: 'Why was the wrong material installed?',
        answer: 'صرف المخزن الصنف البديل الأرخص دون مراجعة درجة الحرارة.',
        answerEn:
          'Storeroom issued a lower-cost substitute without temp check.',
        evidence: 'إذن صرف المخازن يثبت تبديل الكود من FKM إلى NBR.',
        evidenceEn: 'Issue ticket confirms substitution from FKM to NBR.',
        guessTrap: 'لوم: «أمين المخزن غيّر القطعة من تلقاء نفسه».',
        guessTrapEn: 'Blame: "Storekeeper swapped it recklessly."',
        color: '#b45309',
      },
      {
        level: 4,
        tag: 'كامن',
        tagEn: 'Latent',
        whyQ: 'لماذا سمح المخزن بالاستبدال؟',
        whyQEn: 'Why was the substitute allowed?',
        answer: 'بطاقة الصنف في النظام تذكر «مانع 50 مم» فقط بلا مواصفة حرارة.',
        answerEn:
          'BOM item description only listed "50mm seal" without temp spec.',
        evidence: 'لقطة من شاشة المخزن تُظهر غياب كود المادة (FKM).',
        evidenceEn: 'ERP screenshot shows missing elastomer code (FKM).',
        guessTrap: 'تجاهل: «الموردون المفروض يعرفون حاجة المصنع».',
        guessTrapEn: 'Dismissal: "Suppliers should know our operating temp."',
        color: '#0369a1',
      },
      {
        level: 5,
        tag: 'كامن مؤسسي',
        tagEn: 'Latent System',
        whyQ: 'لماذا غابت مواصفة المادة عن الشراء؟',
        whyQEn: 'Why was the spec missing from procurement?',
        answer: 'لا توجد بوابة اعتماد فني لمهندس الموثوقية عند تغيير أي مورد.',
        answerEn:
          'No engineering MOC approval gate for spare-part substitutions.',
        evidence: 'سياسة المشتريات تعتمد السعر الأقل فقط دون توقيع هندسي.',
        evidenceEn:
          'Procurement policy picks lowest bid without engineering sign-off.',
        guessTrap: 'الوقوف عند: «الاتفاق شفوياً مع المورد القديم».',
        guessTrapEn:
          'Weak closeout: "Verbally ask the old vendor for better parts."',
        color: '#047857',
      },
    ],
  },
};

export default function RcaFiveWhysLadderVisual({
  lang = 'ar',
}: RcaFiveWhysLadderVisualProps) {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('bearing');
  const [revealed, setRevealed] = useState<number>(5);
  const [mode, setMode] = useState<'evidence' | 'guess'>('evidence');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const scenario = SCENARIOS[scenarioId];
  const arrowGradId = `${uid}-arrow`;

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        {isAr
          ? 'سلّم الأسئلة الخمسة (5-Whys): كل خطوة تحتاج دليلاً فيزيائياً لا تخميناً'
          : 'The 5-Whys Evidence Ladder: Every Link Must Stand on Verified Evidence'}
      </div>

      {/* Scenario & Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300/80 bg-[#ECE8DF] px-4 py-2.5 dark:border-slate-700/80 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          {(['bearing', 'seal'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setScenarioId(id);
                setRevealed(5);
              }}
              className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition motion-reduce:transition-none ${
                scenarioId === id
                  ? 'border-slate-800 bg-slate-800 text-white'
                  : 'border-slate-300 bg-[#F7F5F0] text-slate-700 hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {isAr ? SCENARIOS[id].label : SCENARIOS[id].labelEn}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('evidence')}
            className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition motion-reduce:transition-none ${
              mode === 'evidence'
                ? 'border-emerald-800 bg-emerald-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'مسار الدليل الفيزيائي' : 'Evidence-Backed'}
          </button>
          <button
            type="button"
            onClick={() => setMode('guess')}
            className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-bold transition motion-reduce:transition-none ${
              mode === 'guess'
                ? 'border-rose-800 bg-rose-700 text-white'
                : 'border-slate-300 bg-[#F7F5F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            {isAr ? 'فخ التخمين واللوم' : 'Opinion / Guess Trap'}
          </button>
        </div>
      </div>

      {/* Depth Control + Symptom Strip */}
      <div className="grid gap-4 bg-[#F7F5F0] p-4 sm:grid-cols-12 sm:p-5 dark:bg-slate-950/60">
        {/* Left: SVG Vertical Cause-Chain Ladder */}
        <div className="sm:col-span-5 flex flex-col justify-between rounded-lg border border-slate-300 bg-[#FBF9F4] p-3 dark:border-slate-700 dark:bg-slate-950/80">
          <svg
            viewBox="0 0 300 320"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            role="img"
            aria-label={
              isAr
                ? 'سلّم متسلسل من خمس خطوات للوصول من العَرَض إلى السبب الجذري'
                : 'Five-step descending ladder from symptom to latent root cause'
            }
          >
            <defs>
              <linearGradient
                id={arrowGradId}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#be123c" />
                <stop offset="50%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>

            {/* Vertical steel ladder rail */}
            <line
              x1="44"
              y1="26"
              x2="44"
              y2="292"
              stroke="#94a3b8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="68"
              y1="26"
              x2="68"
              y2="292"
              stroke="#94a3b8"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="56"
              y1="26"
              x2="56"
              y2="288"
              stroke={`url(#${arrowGradId})`}
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Top Symptom Node */}
            <rect x="92" y="10" width="196" height="32" rx="6" fill="#0f172a" />
            <text
              x="190"
              y="30"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              SYMPTOM: {scenarioId === 'bearing' ? 'P-204 TRIP' : 'P-311 LEAK'}
            </text>

            {/* 5 Descending Step Rungs */}
            {scenario.steps.map((st, idx) => {
              const cy = 74 + idx * 52;
              const isOpen = st.level <= revealed;
              const fillColor =
                mode === 'guess' && st.level >= 3 ? '#9f1239' : st.color;
              return (
                <g
                  key={st.level}
                  className="cursor-pointer"
                  onClick={() => setRevealed(st.level)}
                  style={{
                    opacity: isOpen ? 1 : 0.3,
                    transition: 'opacity 220ms ease',
                  }}
                >
                  {/* Rung connector */}
                  <line
                    x1="40"
                    y1={cy}
                    x2="92"
                    y2={cy}
                    stroke={isOpen ? fillColor : '#cbd5e1'}
                    strokeWidth="4"
                  />
                  {/* Step Node Circle on Ladder */}
                  <circle
                    cx="56"
                    cy={cy}
                    r="14"
                    fill={isOpen ? fillColor : '#e2e8f0'}
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <text
                    x="56"
                    y={cy + 4}
                    textAnchor="middle"
                    fill={isOpen ? '#fff' : '#475569'}
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    W{st.level}
                  </text>
                  {/* Step Badge */}
                  <rect
                    x="92"
                    y={cy - 18}
                    width="196"
                    height="36"
                    rx="6"
                    fill={isOpen ? '#EFECE4' : '#f1f5f9'}
                    stroke={isOpen ? fillColor : '#cbd5e1'}
                    strokeWidth="1.6"
                  />
                  <text
                    x="104"
                    y={cy - 2}
                    fill={isOpen ? fillColor : '#64748b'}
                    fontSize="9.5"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    WHY {st.level} // {st.tagEn.toUpperCase()}
                  </text>
                  <text
                    x="104"
                    y={cy + 12}
                    fill={
                      mode === 'guess' && st.level >= 3 ? '#9f1239' : '#0f172a'
                    }
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {mode === 'evidence'
                      ? 'VERIFIED EVIDENCE ✓'
                      : 'UNVERIFIED GUESS ✕'}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Step selector buttons */}
          <div className="mt-2 flex items-center justify-between gap-1 border-t border-slate-300 pt-2 dark:border-slate-700">
            <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {isAr ? 'عمق الكشف:' : 'Reveal Depth:'}
            </span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRevealed(n)}
                  className={`h-7 w-7 cursor-pointer rounded border font-mono text-xs font-bold transition ${
                    revealed === n
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Detailed Chain Cards */}
        <div className="sm:col-span-7 flex flex-col gap-2">
          <div className="rounded-lg border border-slate-600 bg-[#0f172a] px-3.5 py-2 text-xs text-slate-200">
            <span className="font-bold text-sky-300">
              {isAr ? 'العَرَض المرصود: ' : 'Observed Symptom: '}
            </span>
            {isAr ? scenario.symptom : scenario.symptomEn}
          </div>

          <div className="space-y-2">
            {scenario.steps.map((st) => {
              const visible = st.level <= revealed;
              return (
                <div
                  key={st.level}
                  className={`rounded-lg border px-3.5 py-2.5 text-xs transition motion-reduce:transition-none ${
                    visible
                      ? mode === 'evidence'
                        ? 'border-slate-300 bg-[#FBF9F4] dark:border-slate-700 dark:bg-slate-900/90'
                        : 'border-rose-300 bg-rose-50/70 dark:border-rose-800 dark:bg-rose-950/30'
                      : 'border-dashed border-slate-300 bg-slate-100/50 opacity-45 dark:border-slate-700 dark:bg-slate-900/30'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-extrabold text-slate-900 dark:text-slate-100">
                      <span
                        dir="ltr"
                        className="font-mono text-sky-800 dark:text-sky-300"
                      >
                        Why {st.level}:
                      </span>{' '}
                      {isAr ? st.whyQ : st.whyQEn}
                    </span>
                    <span
                      className="rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
                      style={{ backgroundColor: st.color }}
                    >
                      {isAr ? st.tag : st.tagEn}
                    </span>
                  </div>
                  {visible && (
                    <>
                      <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                        {isAr ? st.answer : st.answerEn}
                      </p>
                      <p
                        className={`mt-1 rounded px-2 py-1 text-[11px] font-bold ${
                          mode === 'evidence'
                            ? 'bg-emerald-100/80 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                        }`}
                      >
                        {mode === 'evidence'
                          ? `${isAr ? 'الدليل: ' : 'Evidence: '}${isAr ? st.evidence : st.evidenceEn}`
                          : `${isAr ? 'فخ التخمين: ' : 'Trap: '}${isAr ? st.guessTrap : st.guessTrapEn}`}
                      </p>
                    </>
                  )}
                </div>
              );
            })}
          </div>

          {revealed === 5 && mode === 'evidence' && (
            <div className="rounded-lg border border-emerald-400 bg-emerald-50 px-3.5 py-2.5 text-xs dark:border-emerald-700 dark:bg-emerald-950/40">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-200">
                {isAr ? scenario.fixTitle : scenario.fixTitleEn}
              </div>
              <p className="mt-0.5 text-emerald-800 dark:text-emerald-300">
                {isAr ? scenario.fixSummary : scenario.fixSummaryEn}
              </p>
            </div>
          )}
        </div>
      </div>

      <figcaption className="border-t border-slate-300 bg-[#E6E2D8] px-5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
        {isAr
          ? 'الرقم 5 ليس قاعدة جامدة — يمكن التوقف عند السؤال الثالث أو السابع متى ما وصل الفريق إلى خلل نظامي مدعوم بدليل.'
          : 'Five is a heuristic, not a rigid law — stop at Why 3 or Why 7 once you reach a verified, changeable system gap.'}
      </figcaption>
    </figure>
  );
}
