import { useState } from 'react';

interface CfmEligibilityExamVisualProps {
  lang?: 'ar' | 'en';
}

export default function CfmEligibilityExamVisual({
  lang = 'ar',
}: CfmEligibilityExamVisualProps) {
  const [path, setPath] = useState<'opt1' | 'opt2'>('opt1');
  const isAr = lang === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d1218] text-slate-100 shadow-xl"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#131a22] px-5 py-3.5">
        <span className="font-mono text-xs tracking-wider text-slate-400">
          {isAr
            ? 'IFMA HANDBOOK // شروط الأهلية وهيكل امتحان CFM'
            : 'IFMA HANDBOOK // CFM ELIGIBILITY & EXAM STRUCTURE'}
        </span>
        <div className="flex rounded-lg border border-slate-700 bg-[#0a0e13] p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setPath('opt1')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              path === 'opt1'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'الخيار 1 (بكالوريوس FM)' : 'Option 1 (FM Degree)'}
          </button>
          <button
            type="button"
            onClick={() => setPath('opt2')}
            className={`rounded-md px-3 py-1.5 transition-colors ${
              path === 'opt2'
                ? 'bg-sky-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {isAr ? 'الخيار 2 (أي تخصص آخر)' : 'Option 2 (Any Education)'}
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="rounded-lg border border-sky-500/35 bg-sky-500/10 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-sky-300">
              {path === 'opt1'
                ? isAr
                  ? 'PATH 01 // تخصص إدارة منشآت'
                  : 'PATH 01 // FM DEGREE'
                : isAr
                  ? 'PATH 02 // أي تخصص أو مستوى تعليمي'
                  : 'PATH 02 // ANY OTHER DEGREE'}
            </span>
            <span className="rounded bg-slate-900/70 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
              {path === 'opt1'
                ? isAr
                  ? '3 سنوات خبرة FM'
                  : '3 Years FM Experience'
                : isAr
                  ? '5 سنوات خبرة FM'
                  : '5 Years FM Experience'}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-200">
            {path === 'opt1'
              ? isAr
                ? 'يتطلب درجة بكالوريوس أو ماجستير في إدارة المنشآت تحديداً، ولا يُحتسب التدريب الداخلي (Internship).'
                : 'Requires a bachelor’s or master’s specifically in FM. Internships do not count toward experience.'
              : isAr
                ? 'يشمل الدرجات الهندسية والإدارية الأخرى؛ تُقيَّم الخبرة في معظم مجالات الـ FM لا في نشاط واحد، وعضوية IFMA اختيارية.'
                : 'Includes engineering or other degrees; experience must span most FM areas, and IFMA membership is optional.'}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              k: '120 Qs',
              v: isAr ? '100 محسوب + 20 تجريبي' : '100 Scored + 20 Pretest',
            },
            {
              k: '30 Days',
              v: isAr ? 'مهلة تقييم الأخلاقيات' : 'Ethics Deadline',
            },
            {
              k: '3 Years',
              v: isAr ? 'صلاحية الشهادة للتجديد' : 'Renewal Cycle',
            },
            {
              k: '6 Years',
              v: isAr ? 'إعادة تقييم الأخلاقيات' : 'Ethics Reassessment',
            },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded-lg border border-slate-800 bg-[#111720] p-3 text-center"
            >
              <div className="font-mono text-base font-bold text-amber-400">
                {stat.k}
              </div>
              <div className="mt-1 text-xs text-slate-300">{stat.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
