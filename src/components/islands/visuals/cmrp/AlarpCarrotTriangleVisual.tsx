import { useId, useState } from 'react';

interface AlarpCarrotTriangleVisualProps {
  lang?: 'ar' | 'en';
}

export default function AlarpCarrotTriangleVisual({
  lang = 'ar',
}: AlarpCarrotTriangleVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [likelihood, setLikelihood] = useState(3);
  const [severity, setSeverity] = useState(4);

  const score = likelihood * severity;
  // Map risk score (1..25) smoothly along the inverted carrot height
  // Higher score -> higher y (near red top); lower score -> lower y (near emerald bottom)
  const norm = (score - 1) / 24;
  const markerY = 236 - norm * 194; // 236 (bottom) -> 42 (top)
  // Triangle half-width at markerY: top y=26 halfWidth=210, bottom y=256 halfWidth=26
  const t = (256 - markerY) / (256 - 26);
  const halfW = 26 + t * (210 - 26);
  // Spread horizontally by (likelihood - severity) so the dot slides cleanly inside the carrot
  const skew = ((likelihood - severity) / 4) * 0.52;
  const markerX = 410 + skew * halfW;

  const zone =
    score >= 15 || severity === 5
      ? {
          key: 'red',
          titleAr: 'المنطقة غير المقبولة — أوقف العمل فوراً',
          titleEn: 'Intolerable Region — Stop Work Immediately',
          descAr:
            'خطر مرفوض تماماً مهما كان التكلفة أو احتمال الحدوث (خصوصاً مع العواقب الكارثية 5). يجب تطبيق تحكم هندسي فوري يخفض الخطر.',
          descEn:
            'Unacceptable at any cost or frequency (especially Severity 5 catastrophic events). Mandatory engineering intervention required.',
          dotColor: '#991B1B',
          ringColor: '#FCA5A5',
          badgeClass:
            'bg-rose-100 text-rose-900 border-rose-400 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-700',
        }
      : score >= 8
        ? {
            key: 'amber',
            titleAr: 'منطقة ALARP — اخفض الخطر لأدنى حد عملي',
            titleEn: 'ALARP Region — As Low As Reasonably Practicable',
            descAr:
              'لا يُسمح بالاستمرار إلا بعد إثبات أن تكلفة التخفيض الإضافي تفوق بكثير (Grossly Disproportionate) الفائدة المحققة في السلامة.',
            descEn:
              'Tolerable only if further risk reduction cost is grossly disproportionate to the safety benefit gained.',
            dotColor: '#92400E',
            ringColor: '#FDE68A',
            badgeClass:
              'bg-amber-100 text-amber-900 border-amber-400 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700',
          }
        : {
            key: 'green',
            titleAr: 'منطقة مقبولة على نطاق واسع — متابعة قياسية',
            titleEn: 'Broadly Acceptable Region — Standard Monitoring',
            descAr:
              'مستوى الخطر ضمن الحدود الآمنة الاعتيادية. حافظ على إجراءات الصيانة الوقائية والتدريب الدوري دون استنزاف الموارد.',
            descEn:
              'Residual risk is negligible. Maintain routine preventive controls, inspections, and compliance audits.',
            dotColor: '#065F46',
            ringColor: '#A7F3D0',
            badgeClass:
              'bg-emerald-100 text-emerald-900 border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700',
          };

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'مثلث ALARP المقلوب (نموذج HSE الكلاسيكي)'
            : 'HSE ALARP Inverted Carrot Triangle'}
        </span>
        <span
          dir="ltr"
          className="rounded-md bg-[#0f172a] px-2.5 py-1 font-mono text-[11px] font-bold text-slate-100"
        >
          R = {likelihood} × {severity} = {score} / 25
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 278"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مثلث ALARP المقلوب بثلاث مناطق: غير مقبول، منطقة ALARP، ومقبول على نطاق واسع'
              : 'ALARP inverted carrot triangle showing Intolerable, ALARP, and Broadly Acceptable zones'
          }
        >
          <defs>
            <linearGradient
              id={`${uid}-alarp`}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>

          {/* Red Intolerable Zone (top) */}
          <polygon
            points="200,26 620,26 558,104 262,104"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2"
          />
          <text
            x="410"
            y="64"
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            fill="#FFFFFF"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'غير مقبول — أوقف!' : 'INTOLERABLE — STOP'}
          </text>

          {/* Amber ALARP Region (middle) */}
          <polygon
            points="262,104 558,104 494,188 326,188"
            fill={`url(#${uid}-alarp)`}
            stroke="#B45309"
            strokeWidth="2"
          />
          <text
            x="410"
            y="148"
            textAnchor="middle"
            fontSize="17"
            fontWeight="800"
            fill="#78350F"
          >
            ALARP
          </text>
          <text
            x="410"
            y="168"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#78350F"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr
              ? 'خفض بالتكلفة المعقولة'
              : 'Reduce if reasonably practicable'}
          </text>

          {/* Emerald Broadly Acceptable (bottom) */}
          <polygon
            points="326,188 494,188 436,256 384,256"
            fill="#059669"
            stroke="#047857"
            strokeWidth="2"
          />
          <text
            x="410"
            y="224"
            textAnchor="middle"
            fontSize="13"
            fontWeight="800"
            fill="#FFFFFF"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'مقبول' : 'Acceptable'}
          </text>

          {/* Left side callout labels */}
          <line
            x1="192"
            y1="65"
            x2="232"
            y2="65"
            stroke="#991B1B"
            strokeWidth="1.5"
          />
          <text
            x="184"
            y="69"
            textAnchor="end"
            fontSize="11"
            fontWeight="700"
            fill="#991B1B"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? '15–25 أو شدة 5' : '15–25 or Sev 5'}
          </text>

          <line
            x1="215"
            y1="146"
            x2="294"
            y2="146"
            stroke="#92400E"
            strokeWidth="1.5"
          />
          <text
            x="207"
            y="150"
            textAnchor="end"
            fontSize="11"
            fontWeight="700"
            fill="#92400E"
          >
            8 – 14
          </text>

          <line
            x1="286"
            y1="222"
            x2="354"
            y2="222"
            stroke="#047857"
            strokeWidth="1.5"
          />
          <text
            x="278"
            y="226"
            textAnchor="end"
            fontSize="11"
            fontWeight="700"
            fill="#047857"
          >
            1 – 7
          </text>

          {/* Right side risk elevation arrow */}
          <line
            x1="670"
            y1="242"
            x2="670"
            y2="42"
            stroke="#334155"
            strokeWidth="2.5"
          />
          <polygon points="670,30 664,44 676,44" fill="#DC2626" />
          <text
            x="686"
            y="48"
            fontSize="11"
            fontWeight="700"
            fill="#991B1B"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'خطر مرتفع' : 'High Risk'}
          </text>
          <text
            x="686"
            y="242"
            fontSize="11"
            fontWeight="700"
            fill="#047857"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'خطر منخفض' : 'Low Risk'}
          </text>

          {/* Live animated marker */}
          <g
            style={{
              transition: 'transform 260ms ease-out',
              transform: `translate(${markerX}px, ${markerY}px)`,
            }}
            className="motion-reduce:transition-none"
          >
            <circle cx="0" cy="0" r="15" fill={zone.ringColor} opacity="0.55" />
            <circle
              cx="0"
              cy="0"
              r="9"
              fill={zone.dotColor}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
          </g>
        </svg>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span className="flex justify-between">
              <span>{isAr ? 'الاحتمال (Likelihood)' : 'Likelihood'}</span>
              <span dir="ltr" className="font-mono">
                {likelihood} / 5
              </span>
            </span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={likelihood}
              onChange={(e) => setLikelihood(Number(e.target.value))}
              className="accent-slate-900 dark:accent-sky-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span className="flex justify-between">
              <span>{isAr ? 'شدة العواقب (Severity)' : 'Severity'}</span>
              <span dir="ltr" className="font-mono">
                {severity} / 5
              </span>
            </span>
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={severity}
              onChange={(e) => setSeverity(Number(e.target.value))}
              className="accent-rose-700 dark:accent-rose-400"
            />
          </label>
        </div>

        <div
          className={`mt-3 rounded-lg border p-3 text-xs ${zone.badgeClass}`}
        >
          <div className="font-bold">{isAr ? zone.titleAr : zone.titleEn}</div>
          <p className="mt-1 leading-relaxed opacity-95">
            {isAr ? zone.descAr : zone.descEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
