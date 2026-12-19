import { useState } from 'react';

interface RcmContextAndHiddenVisualProps {
  lang?: 'ar' | 'en';
}

export default function RcmContextAndHiddenVisual({
  lang = 'ar',
}: RcmContextAndHiddenVisualProps) {
  const [tab, setTab] = useState<'hidden' | 'context'>('hidden');
  const [fftEnabled, setFftEnabled] = useState(true);
  const [context, setContext] = useState<'reactor' | 'garden'>('reactor');
  const isAr = lang === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              tab === 'hidden'
                ? fftEnabled
                  ? 'bg-emerald-400'
                  : 'bg-rose-500'
                : context === 'reactor'
                  ? 'bg-rose-500'
                  : 'bg-teal-400'
            }`}
          />
          <span className="font-mono text-xs tracking-wider text-slate-400">
            {isAr
              ? 'SAE JA1011 // مختبر الأعطال المخفية وسياق التشغيل'
              : 'SAE JA1011 // HIDDEN FAILURE & CONTEXT LAB'}
          </span>
        </div>

        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('hidden')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'hidden'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? '1. الأعطال المخفية (FFT)' : '1. Hidden Failures (FFT)'}
          </button>
          <button
            type="button"
            onClick={() => setTab('context')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              tab === 'context'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr
              ? '2. سياق التشغيل (مضختان متطابقتان)'
              : '2. Operating Context'}
          </button>
        </div>
      </div>

      {tab === 'hidden' ? (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {isAr
                  ? 'مولد الديزل الاحتياطي (ساكن 99% من الوقت): كيف نضمن جاهزيته؟'
                  : 'Standby Diesel Generator (99% Dormant): How Do You Guarantee Readiness?'}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'قارن بين ترك جهاز الحماية دون فحص وبين تطبيق مهمة اكتشاف العطل الدورية (FFT).'
                  : 'Compare leaving a protective device untested vs applying a periodic Failure-Finding Task (FFT).'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFftEnabled(false)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  !fftEnabled
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'بدون فحص (RTF)' : 'Untested (RTF)'}
              </button>
              <button
                type="button"
                onClick={() => setFftEnabled(true)}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  fftEnabled
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'اختبار اكتشاف دوري (FFT)' : 'Periodic FFT Test'}
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-[11px] text-slate-400">
                {isAr ? 'نوع الوظيفة' : 'FUNCTION TYPE'}
              </div>
              <div className="mt-2 text-lg font-extrabold text-amber-400">
                {isAr ? 'وظيفة مخفية (Hidden)' : 'HIDDEN FUNCTION'}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'لا يلاحظ المشغل تعطلها أثناء التشغيل العادي للمصنع.'
                  : 'Operators do not notice failure during normal plant operation.'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-[11px] text-slate-400">
                {isAr ? 'حالة الجاهزية عند الطوارئ' : 'DEMAND READINESS'}
              </div>
              <div
                className={`mt-2 text-lg font-extrabold ${
                  fftEnabled ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {fftEnabled
                  ? isAr
                    ? 'جاهز ويعمل عند الطلب'
                    : 'ALIVE ON DEMAND'
                  : isAr
                    ? 'فشل مزدوج وكارثة!'
                    : 'MULTIPLE FAILURE!'}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {fftEnabled
                  ? isAr
                    ? 'التشغيل التجريبي الشهري يكتشف البطاريات أو الوقود التالف مبكراً.'
                    : 'Scheduled functional testing catches dead batteries or fuel faults early.'
                  : isAr
                    ? 'عند انقطاع الكهرباء يكتشف الجميع أن المولد لا يعمل!'
                    : 'When main power fails, the standby unit fails simultaneously!'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-4 ${
                fftEnabled
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : 'border-rose-500/50 bg-rose-950/25'
              }`}
            >
              <div className="font-mono text-[11px] text-slate-400">
                {isAr ? 'الحكم وفق SAE JA1011' : 'SAE JA1011 VERDICT'}
              </div>
              <div
                className={`mt-2 text-lg font-extrabold ${
                  fftEnabled ? 'text-emerald-300' : 'text-rose-300'
                }`}
              >
                {fftEnabled
                  ? isAr
                    ? 'مهمة اكتشاف العطل (FFT)'
                    : 'FAILURE-FINDING TASK'
                  : isAr
                    ? 'جريمة سلامة مهنية!'
                    : 'UNACCEPTABLE RISK!'}
              </div>
              <p className="mt-1 text-xs text-slate-300">
                {isAr
                  ? 'كل أنظمة الحماية (PRV، حساسات الدخان، مولد الطوارئ) تُعالج بـ FFT.'
                  : 'All protective devices (PRVs, smoke detectors, backup gensets) require FFT.'}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {isAr
                  ? 'نفس المضخة والموديل — لماذا تنقلب الخطة 180 درجة؟'
                  : 'Identical Pump & Model — Why Does the Plan Flip 180°?'}
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                {isAr
                  ? 'منهجية RCM لا تحمي الحديد، بل تحمي الوظيفة المطلوبة في بيئة التشغيل.'
                  : 'RCM does not protect the iron; it protects the function required in its environment.'}
              </p>
            </div>

            <div className="flex rounded-lg border border-slate-700 bg-[#090d11] p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setContext('reactor')}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  context === 'reactor'
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'تبريد مفاعل نووي' : 'Nuclear Reactor Cooling'}
              </button>
              <button
                type="button"
                onClick={() => setContext('garden')}
                className={`rounded-md px-3 py-1.5 transition-colors ${
                  context === 'garden'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isAr ? 'ري حديقة المصنع' : 'Plant Garden Irrigation'}
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-[#121922] p-4">
              <div className="font-mono text-xs text-slate-400">
                {isAr
                  ? 'الوظيفة وسياق التشغيل'
                  : 'FUNCTION & OPERATING CONTEXT'}
              </div>
              <div className="mt-2 text-lg font-bold text-white">
                {context === 'reactor'
                  ? isAr
                    ? 'إزالة الحرارة الحرجة للمفاعل دون انقطاع'
                    : 'Uninterrupted critical reactor heat removal'
                  : isAr
                    ? 'ضخ مياه لري المسطحات الخضراء بالمصنع'
                    : 'Pumping water for plant landscaping'}
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {context === 'reactor'
                  ? isAr
                    ? 'العواقب: كارثة نووية وسلامة قصوى — لا يُسمح بأي توقف مفاجئ.'
                    : 'Consequence: catastrophic safety & environmental event.'
                  : isAr
                    ? 'العواقب: صفر أثر على السلامة أو الإنتاج — يمكن إصلاحها لاحقاً.'
                    : 'Consequence: zero safety or production impact.'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-4 ${
                context === 'reactor'
                  ? 'border-rose-500/40 bg-rose-950/20'
                  : 'border-teal-500/40 bg-teal-950/20'
              }`}
            >
              <div className="font-mono text-xs text-slate-400">
                {isAr ? 'خطة RCM المعتمدة' : 'ADOPTED RCM PLAN'}
              </div>
              <div
                className={`mt-2 text-lg font-extrabold ${
                  context === 'reactor' ? 'text-rose-300' : 'text-teal-300'
                }`}
              >
                {context === 'reactor'
                  ? isAr
                    ? 'CBM مستمرة + ازدواجية 1+1 + إعادة تصميم عند الحاجة'
                    : 'Continuous CBM + 1+1 Redundancy + Redesign'
                  : isAr
                    ? 'التشغيل حتى العطل (Run to Failure)'
                    : 'Run to Failure (RTF)'}
              </div>
              <p className="mt-2 text-xs text-slate-300">
                {isAr
                  ? 'النتيجة: نفس المعدة تماماً تأخذ خطتين متعاكستين بسبب اختلاف سياق التشغيل.'
                  : 'Takeaway: identical hardware receives opposite plans solely due to operating context.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
