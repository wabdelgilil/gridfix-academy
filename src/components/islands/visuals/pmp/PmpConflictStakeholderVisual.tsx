import { useState } from 'react';

interface PmpConflictStakeholderVisualProps {
  lang?: 'ar' | 'en';
}

type ModeKey = 'collaborate' | 'compromise' | 'smooth' | 'force' | 'avoid';
type QuadrantKey = 'manage' | 'satisfy' | 'inform' | 'monitor';

export default function PmpConflictStakeholderVisual({
  lang = 'ar',
}: PmpConflictStakeholderVisualProps) {
  const [tab, setTab] = useState<'conflict' | 'stakeholder'>('conflict');
  const [mode, setMode] = useState<ModeKey>('collaborate');
  const [quadrant, setQuadrant] = useState<QuadrantKey>('manage');
  const isAr = lang === 'ar';

  const modes: Record<
    ModeKey,
    {
      label: string;
      outcome: string;
      when: string;
      examHint: string;
      badge: string;
    }
  > = {
    collaborate: {
      label: isAr ? 'التعاون (Collaborate)' : 'Collaborate / Problem Solve',
      outcome: isAr ? 'فوز للطرفين (Win-Win)' : 'Win-Win Consensus',
      when: isAr
        ? 'عند توفر الوقت الكافي والحاجة لحل جذري مستدام يجمع وجهات النظر الفنية.'
        : 'When time permits and a durable consensus integrating technical perspectives is needed.',
      examHint: isAr
        ? 'الخيار الذهبي في معظم أسئلة PMP ما لم تكن هناك أزمة سلامة فورية.'
        : 'Preferred PMP exam choice unless an immediate safety/deadline crisis forces action.',
      badge: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
    },
    compromise: {
      label: isAr ? 'التسوية (Compromise)' : 'Compromise / Reconcile',
      outcome: isAr
        ? 'تنازل متبادل (Lose-Lose / Partial Win)'
        : 'Partial Win / Mutual Concession',
      when: isAr
        ? 'عند جمود التفاوض بين أطراف متساوية النفوذ والحاجة إلى حل مؤقت للمضي قدماً.'
        : 'When equal-power stakeholders deadlock and partial concessions keep work moving.',
      examHint: isAr
        ? 'اختره عندما يذكر السيناريو ضيق الوقت مع استحالة التوافق الكامل.'
        : 'Select when time is tight and full win-win consensus cannot be reached.',
      badge: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
    },
    smooth: {
      label: isAr ? 'التهدئة (Smooth)' : 'Smooth / Accommodate',
      outcome: isAr ? 'حفظ الود مؤقتاً (Yield-Win)' : 'Harmony Preserved',
      when: isAr
        ? 'عندما يكون الخلاف ثانوياً وأولوية الحفاظ على انسجام الفريق تفوق موضوع الخلاف.'
        : 'When the issue is minor and preserving team harmony outweighs winning the point.',
      examHint: isAr
        ? 'لا يعالج السبب الجذري للنزاعات الجوهرية، بل يهدئ الأجواء مؤقتاً.'
        : 'De-escalates tension but leaves root technical causes unresolved.',
      badge: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
    },
    force: {
      label: isAr ? 'الحسم (Force)' : 'Force / Direct',
      outcome: isAr ? 'فوز طرف وخسارة آخر (Win-Lose)' : 'Win-Lose Directive',
      when: isAr
        ? 'أزمة سلامة تشغيلية، خطر امتثال فوري، أو قرار عاجل لا يحتمل التأخير.'
        : 'Safety emergency, regulatory breach, or urgent crisis with zero time for debate.',
      examHint: isAr
        ? 'تجنبه في الخلافات الفنية العادية؛ استخدمه فقط عند الطوارئ أو السلامة.'
        : 'Avoid for routine team conflicts; reserve for emergencies and compliance.',
      badge: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
    },
    avoid: {
      label: isAr ? 'التجنب (Withdraw)' : 'Withdraw / Avoid',
      outcome: isAr ? 'تأجيل (Delay / Lose-Lose)' : 'Deferred Resolution',
      when: isAr
        ? 'عند تصاعد الانفعال والحاجة لفترة تهدئة قصيرة قبل استئناف النقاش الموضوعي.'
        : 'When emotions run too high and a brief cooling-off period is needed before dialogue.',
      examHint: isAr
        ? 'لا يُعد حلاً دائماً؛ يجب العودة للمشكلة بعد هدوء الأطراف.'
        : 'Temporary cooling-off tactic only; follow up once parties can engage constructively.',
      badge: 'border-slate-500/40 bg-slate-500/10 text-slate-300',
    },
  };

  const quadrants: Record<
    QuadrantKey,
    {
      label: string;
      power: string;
      interest: string;
      strategy: string;
    }
  > = {
    manage: {
      label: isAr ? 'إدارة عن كثب (Manage Closely)' : 'Manage Closely',
      power: isAr ? 'سلطة عالية' : 'High Power',
      interest: isAr ? 'اهتمام عالٍ' : 'High Interest',
      strategy: isAr
        ? 'إشراك مباشر في القرارات الحرجة، تقارير مخصصة متكررة، ومراجعات منتظمة لتسليم القيمة.'
        : 'Direct involvement in key decisions, frequent tailored updates, and proactive demos.',
    },
    satisfy: {
      label: isAr ? 'إبقاء راضياً (Keep Satisfied)' : 'Keep Satisfied',
      power: isAr ? 'سلطة عالية' : 'High Power',
      interest: isAr ? 'اهتمام منخفض' : 'Low Interest',
      strategy: isAr
        ? 'ملخصات تنفيذية مركّزة دون إغراق بالتفاصيل التشغيلية لتفادي تحولهم إلى معارضين.'
        : 'Concise executive summaries without operational noise to prevent sudden escalation.',
    },
    inform: {
      label: isAr ? 'إبقاء على اطلاع (Keep Informed)' : 'Keep Informed',
      power: isAr ? 'سلطة منخفضة' : 'Low Power',
      interest: isAr ? 'اهتمام عالٍ' : 'High Interest',
      strategy: isAr
        ? 'نشرات دورية، جلسات أسئلة مفتوحة، والاستفادة من حماسهم كسفراء للتغيير.'
        : 'Regular newsletters, open Q&A sessions, and leveraging them as change champions.',
    },
    monitor: {
      label: isAr ? 'مراقبة (Monitor)' : 'Monitor',
      power: isAr ? 'سلطة منخفضة' : 'Low Power',
      interest: isAr ? 'اهتمام منخفض' : 'Low Interest',
      strategy: isAr
        ? 'تواصل قياسي خفيف مع متابعة دورية لرصد أي ارتفاع مفاجئ في الاهتمام أو النفوذ.'
        : 'Minimal standardized communication while watching for shifts in power or interest.',
    },
  };

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'PEOPLE DOMAIN // إدارة النزاع ومصفوفة أصحاب المصلحة'
            : 'PEOPLE DOMAIN // CONFLICT MODES & POWER/INTEREST GRID'}
        </span>
        <div className="flex gap-1 rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('conflict')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'conflict'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'أساليب النزاع (5)' : 'Conflict Modes (5)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('stakeholder')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'stakeholder'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'مصفوفة أصحاب المصلحة' : 'Power/Interest Grid'}
          </button>
        </div>
      </div>

      {tab === 'conflict' ? (
        <div className="space-y-4 p-5">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(modes) as ModeKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setMode(k)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  mode === k
                    ? 'border-sky-500 bg-sky-600 text-white'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500'
                }`}
              >
                {modes[k].label}
              </button>
            ))}
          </div>

          <div className={`rounded-lg border p-4 ${modes[mode].badge}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold">{modes[mode].label}</span>
              <span className="font-mono text-xs">{modes[mode].outcome}</span>
            </div>
            <p className="mt-2 text-sm text-slate-200">{modes[mode].when}</p>
            <p className="mt-2 rounded bg-black/25 px-3 py-2 text-xs text-slate-300">
              <strong>{isAr ? 'مفتاح الامتحان: ' : 'Exam Key: '}</strong>
              {modes[mode].examHint}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(Object.keys(quadrants) as QuadrantKey[]).map((qk) => (
              <button
                key={qk}
                type="button"
                onClick={() => setQuadrant(qk)}
                className={`rounded-lg border p-3 text-start transition ${
                  quadrant === qk
                    ? 'border-sky-500 bg-sky-950/50 text-white'
                    : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="text-xs font-bold text-sky-300">
                  {quadrants[qk].power} • {quadrants[qk].interest}
                </div>
                <div className="mt-1 text-sm font-semibold">
                  {quadrants[qk].label}
                </div>
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900/80 p-4">
            <div className="text-sm font-bold text-sky-300">
              {quadrants[quadrant].label}
            </div>
            <p className="mt-1.5 text-sm text-slate-200">
              {quadrants[quadrant].strategy}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
