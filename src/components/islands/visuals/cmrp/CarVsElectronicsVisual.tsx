import { useEffect, useState } from 'react';

interface CarVsElectronicsVisualProps {
  lang?: 'ar' | 'en';
}

type ScenarioId = 'brake' | 'charger' | 'installed';

export default function CarVsElectronicsVisual({
  lang = 'ar',
}: CarVsElectronicsVisualProps) {
  const [scenario, setScenario] = useState<ScenarioId>('brake');
  const [age, setAge] = useState(25);
  const [playing, setPlaying] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setAge((prev) => {
        if (prev >= 100) {
          setPlaying(false);
          return 100;
        }
        return prev + 2;
      });
    }, 120);
    return () => window.clearInterval(timer);
  }, [playing]);

  const handleSelectScenario = (id: ScenarioId) => {
    setScenario(id);
    setPlaying(false);
    setAge(id === 'installed' ? 8 : id === 'brake' ? 75 : 40);
  };

  const handleTogglePlay = () => {
    if (age >= 100) setAge(0);
    setPlaying((prev) => !prev);
  };

  const getRisk = (id: ScenarioId, t: number): number => {
    if (id === 'brake') {
      return t < 55
        ? 12 + t * 0.15
        : Math.min(96, 20 + Math.pow((t - 55) / 45, 2) * 76);
    }
    if (id === 'charger') return 32;
    return 18 + 76 * Math.exp(-t / 18);
  };

  const risk = getRisk(scenario, age);
  const padThickness = Math.max(4, 24 - (age / 100) * 20);
  const isWearDanger = scenario === 'brake' && age >= 78;
  const isInfantDanger = scenario === 'installed' && age <= 24;
  const isSpike = scenario === 'charger' && (age % 26 === 0 || age % 26 === 2);

  const buildCurvePath = (id: ScenarioId, maxT: number) => {
    const pts: string[] = [];
    for (let t = 0; t <= maxT; t += 4) {
      const x = 32 + (t / 100) * 288;
      const y = 132 - (getRisk(id, t) / 100) * 102;
      pts.push(`${t === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  };

  const buildAreaPath = (id: ScenarioId, maxT: number) => {
    const curve = buildCurvePath(id, maxT);
    const lastX = 32 + (maxT / 100) * 288;
    return `${curve} L ${lastX.toFixed(1)} 132 L 32 132 Z`;
  };

  const dotX = 32 + (age / 100) * 288;
  const dotY = 132 - (risk / 100) * 102;
  const accentHex =
    scenario === 'brake'
      ? '#1482DB'
      : scenario === 'charger'
        ? '#d97706'
        : '#D9480F';

  const meta: Record<
    ScenarioId,
    {
      tab: string;
      badge: string;
      badgeColor: string;
      title: string;
      verdict: string;
      verdictTone: 'blue' | 'amber' | 'rose';
      getStatus: (t: number) => string;
    }
  > = isAr
    ? {
        brake: {
          tab: '1. بطانة فرامل العربية',
          badge: 'تآكل مع العمر',
          badgeColor: 'text-[#0c5ba0] bg-blue-100 border-blue-300',
          title: 'كل ما تمشي أكتر، البطانة بتتاكل',
          verdict:
            'التغيير بالموعد هنا ذكي ومفيد: لأننا عارفين إن السمك هيخلص عند مسافة محددة.',
          verdictTone: 'blue',
          getStatus: (t) =>
            t < 55
              ? 'البطانة سميكة وسليمة — احتكاك طبيعي وخطر العطل منخفض.'
              : t < 80
                ? 'السمك بدأ يقل بوضوح — اقترب موعد الاستبدال المخطط.'
                : 'منطقة الخطر: البطانة رفيعة جداً والاحتمال يقفز بسرعة!',
        },
        charger: {
          tab: '2. شاحن أو لمبة إلكترونية',
          badge: 'عشوائي تماماً',
          badgeColor: 'text-amber-900 bg-amber-100 border-amber-300',
          title: 'الجديد زي القديم — مفيش تقادم ظاهر',
          verdict:
            'التغيير بالزمن هنا هدر فلوس: الشاحن الجديد معرض لقفلة كهرباء بنفس احتمال القديم!',
          verdictTone: 'amber',
          getStatus: () =>
            isSpike
              ? 'نبضة كهرباء مفاجئة! العطل ده ممكن يحصل في أول أسبوع أو بعد 3 سنين.'
              : 'احتمال العطل ثابت تقريباً مهما عدّى وقت — لو غيّرتها بتدفع فلوس بلا حماية إضافية.',
        },
        installed: {
          tab: '3. جهاز لسه متركّب أو طالع من عمرة',
          badge: 'وفيات الرضع (الأخطر!)',
          badgeColor: 'text-rose-900 bg-rose-100 border-rose-300',
          title: 'أعلى خطر يكون في البداية مباشرة',
          verdict:
            'الفك الدوري هنا مضر: كل ما تفك الجهاز السليم وترجعه، بترجع لنقطة الخطر الحمراء!',
          verdictTone: 'rose',
          getStatus: (t) =>
            t <= 24
              ? 'منطقة الخطر بعد التركيب أو العمرة: أي غلطة صغيرة في الربط أو النظافة تظهر الآن!'
              : 'عدّت مرحلة الخطر واستقرت — طالما شغالة هادية وسليمة، سيبها تشتغل.',
        },
      }
    : {
        brake: {
          tab: '1. Car Brake Pad',
          badge: 'Age-Related Wear',
          badgeColor: 'text-[#0c5ba0] bg-blue-100 border-blue-300',
          title: 'More miles directly means thinner pad material',
          verdict:
            'Calendar or mileage replacement works here because wear has a predictable limit.',
          verdictTone: 'blue',
          getStatus: (t) =>
            t < 55
              ? 'Pad is thick and healthy — low failure probability.'
              : t < 80
                ? 'Pad is noticeably thinner — schedule replacement soon.'
                : 'Danger zone: very thin pad, failure risk climbs sharply!',
        },
        charger: {
          tab: '2. Phone Charger / LED Board',
          badge: 'Purely Random',
          badgeColor: 'text-amber-900 bg-amber-100 border-amber-300',
          title: 'A new board faces the same random risk as an old one',
          verdict:
            'Replacing by the calendar wastes money: a brand-new unit can still fail tomorrow.',
          verdictTone: 'amber',
          getStatus: () =>
            isSpike
              ? 'Sudden voltage surge! This random hit does not care how old the charger is.'
              : 'Failure risk stays flat across its life — age does not make it fail more often.',
        },
        installed: {
          tab: '3. Newly Installed / Overhauled Unit',
          badge: 'Infant Mortality',
          badgeColor: 'text-rose-900 bg-rose-100 border-rose-300',
          title:
            'The highest risk happens right after opening or installing it',
          verdict:
            'Unnecessary overhauls actually hurt reliability by resetting you back to the danger zone!',
          verdictTone: 'rose',
          getStatus: (t) =>
            t <= 24
              ? 'High early risk: tiny assembly, alignment, or dirt mistakes surface right now!'
              : 'Survived the early danger window — while running smoothly, leave it alone.',
        },
      };

  const active = meta[scenario];
  const verdictBorder =
    active.verdictTone === 'blue'
      ? 'border-[#1482DB]'
      : active.verdictTone === 'amber'
        ? 'border-amber-600'
        : 'border-[#D9480F]';

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-8 overflow-hidden rounded-lg border border-slate-300 bg-[#EFECE4] text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-3 dark:border-slate-700 dark:bg-slate-800/90">
        <div>
          <div className="font-mono text-[11px] font-bold tracking-wider text-[#0c5ba0] dark:text-[#60a5fa]">
            {isAr
              ? 'FIG 1.1 // تجربة تفاعلية قبل أي معادلات'
              : 'FIG 1.1 // Everyday Intuition First'}
          </div>
          <div className="text-sm font-bold sm:text-base">
            {isAr
              ? 'جرّب 3 حاجات من حياتنا وشوف إمتى خطر العطل بيزيد'
              : 'Test 3 everyday items and watch when failure risk rises'}
          </div>
        </div>
        <button
          type="button"
          onClick={handleTogglePlay}
          className="cursor-pointer rounded border border-[#1482DB] bg-[#1482DB] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#0f6fc0]"
        >
          {playing
            ? isAr
              ? 'إيقاف الحركة'
              : 'Pause'
            : age >= 100
              ? isAr
                ? 'إعادة التشغيل'
                : 'Replay'
              : isAr
                ? 'شغّل الزمن'
                : 'Play Time'}
        </button>
      </div>

      <div className="grid grid-cols-1 border-b border-slate-300 sm:grid-cols-3 dark:border-slate-700">
        {(['brake', 'charger', 'installed'] as const).map((id) => {
          const isActive = scenario === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectScenario(id)}
              className={`cursor-pointer border-b-2 px-4 py-3 text-start text-xs font-bold transition sm:text-sm ${
                isActive
                  ? 'border-[#1482DB] bg-white text-[#0c5ba0] dark:bg-slate-800 dark:text-[#93c5fd]'
                  : 'border-transparent bg-[#E9E5DC]/70 text-slate-600 hover:bg-white/60 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:bg-slate-800/50'
              }`}
            >
              {meta[id].tab}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 p-5 md:grid-cols-[1.08fr_0.92fr] md:items-center">
        <div className="flex flex-col items-center justify-center rounded-md border border-slate-300 bg-[#F8F6F1] p-4 shadow-inner dark:border-slate-700 dark:bg-[#11151d]">
          <div className="mb-2 flex w-full items-center justify-between gap-2">
            <span
              className={`rounded border px-2 py-0.5 text-[11px] font-bold ${active.badgeColor}`}
            >
              {active.badge}
            </span>
            <span
              dir="ltr"
              className="font-mono text-xs font-bold text-slate-500 dark:text-slate-400"
            >
              AGE: {age}%
            </span>
          </div>

          <svg
            width="360"
            height="195"
            viewBox="0 0 360 195"
            className="h-auto w-full max-w-[360px]"
            style={{ direction: 'ltr' }}
            aria-label={active.title}
          >
            <defs>
              <radialGradient id="cve-steel-disc" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#f1f5f9" />
                <stop offset="45%" stopColor="#cbd5e1" />
                <stop offset="80%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#334155" />
              </radialGradient>
              <radialGradient id="cve-hub" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#94a3b8" />
                <stop offset="55%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
              <linearGradient
                id="cve-caliper"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ef4444" />
                <stop offset="45%" stopColor="#b91c1c" />
                <stop offset="100%" stopColor="#450a0a" />
              </linearGradient>
              <linearGradient id="cve-pad-ok" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#1482DB" />
                <stop offset="100%" stopColor="#08467d" />
              </linearGradient>
              <linearGradient
                id="cve-pad-warn"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fb923c" />
                <stop offset="50%" stopColor="#dc2626" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </linearGradient>
              <linearGradient id="cve-pcb" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f4c5c" />
                <stop offset="55%" stopColor="#0b3142" />
                <stop offset="100%" stopColor="#051923" />
              </linearGradient>
              <linearGradient id="cve-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#eab308" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
              <radialGradient id="cve-led-ok" cx="35%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#bbf7d0" />
                <stop offset="50%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#14532d" />
              </radialGradient>
              <radialGradient id="cve-led-fault" cx="35%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="45%" stopColor="#ef4444" />
                <stop offset="100%" stopColor="#7f1d1d" />
              </radialGradient>
              <linearGradient
                id="cve-steel-cyl"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f8fafc" />
                <stop offset="40%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient
                id="cve-motor-ok"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#4ade80" />
                <stop offset="30%" stopColor="#16a34a" />
                <stop offset="75%" stopColor="#166534" />
                <stop offset="100%" stopColor="#052e16" />
              </linearGradient>
              <linearGradient
                id="cve-motor-warn"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#fdba74" />
                <stop offset="30%" stopColor="#D9480F" />
                <stop offset="75%" stopColor="#9a3412" />
                <stop offset="100%" stopColor="#431407" />
              </linearGradient>
              <radialGradient id="cve-heat-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#dc2626" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
              </radialGradient>
            </defs>

            {scenario === 'brake' && (
              <g>
                <ellipse
                  cx="165"
                  cy="170"
                  rx="108"
                  ry="11"
                  fill="rgba(15,23,42,0.18)"
                />
                {/* 3D Machined Steel Rotor */}
                <g
                  className="gf-spin-fast"
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '152px 94px',
                  }}
                >
                  <circle
                    cx="152"
                    cy="94"
                    r="68"
                    fill="url(#cve-steel-disc)"
                    stroke="#1e293b"
                    strokeWidth="2"
                  />
                  <circle
                    cx="152"
                    cy="94"
                    r="62"
                    fill="none"
                    stroke="#f8fafc"
                    strokeWidth="1"
                    opacity="0.6"
                  />
                  <circle
                    cx="152"
                    cy="94"
                    r="46"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="1.2"
                    opacity="0.45"
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const rad2 = ((deg + 14) * Math.PI) / 180;
                    return (
                      <g key={deg}>
                        <circle
                          cx={152 + Math.cos(rad) * 53}
                          cy={94 + Math.sin(rad) * 53}
                          r="2.7"
                          fill="#1e293b"
                        />
                        <circle
                          cx={152 + Math.cos(rad2) * 43}
                          cy={94 + Math.sin(rad2) * 43}
                          r="2.2"
                          fill="#334155"
                        />
                      </g>
                    );
                  })}
                  <circle
                    cx="152"
                    cy="94"
                    r="29"
                    fill="url(#cve-hub)"
                    stroke="#0f172a"
                    strokeWidth="2"
                  />
                  <circle
                    cx="152"
                    cy="94"
                    r="10"
                    fill="#cbd5e1"
                    stroke="#0f172a"
                    strokeWidth="1.5"
                  />
                  {[0, 72, 144, 216, 288].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <circle
                        key={deg}
                        cx={152 + Math.cos(rad) * 19}
                        cy={94 + Math.sin(rad) * 19}
                        r="3.8"
                        fill="url(#cve-steel-cyl)"
                        stroke="#0f172a"
                        strokeWidth="1"
                      />
                    );
                  })}
                </g>

                {isWearDanger && (
                  <circle
                    cx="222"
                    cy="94"
                    r="36"
                    fill="url(#cve-heat-glow)"
                    className="gf-pulse-heat"
                  />
                )}

                {/* Metallic Backing Plate + Thinning Friction Pad */}
                <rect
                  x="220"
                  y="46"
                  width="6"
                  height="96"
                  rx="1.5"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
                <rect
                  x={220 - padThickness}
                  y="50"
                  width={padThickness}
                  height="88"
                  rx="2.5"
                  fill={
                    isWearDanger ? 'url(#cve-pad-warn)' : 'url(#cve-pad-ok)'
                  }
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />

                {/* Sculpted 3D Red Brake Caliper */}
                <path
                  d="M 226 36 L 266 42 Q 280 46 282 64 L 282 124 Q 280 142 266 146 L 226 152 Z"
                  fill="url(#cve-caliper)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <rect
                  x="234"
                  y="64"
                  width="34"
                  height="60"
                  rx="8"
                  fill="#7f1d1d"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                  opacity="0.7"
                />
                <circle
                  cx="251"
                  cy="94"
                  r="14"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <circle
                  cx="238"
                  cy="50"
                  r="3.8"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1"
                />
                <circle
                  cx="238"
                  cy="138"
                  r="3.8"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1"
                />

                {/* Measurement Callout */}
                <line
                  x1="220"
                  y1="164"
                  x2={220 - padThickness}
                  y2="164"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                <line
                  x1="220"
                  y1="158"
                  x2="220"
                  y2="170"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <line
                  x1={220 - padThickness}
                  y1="158"
                  x2={220 - padThickness}
                  y2="170"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="286"
                  y="79"
                  width="60"
                  height="30"
                  rx="4"
                  fill="#0f172a"
                />
                <text
                  x="316"
                  y="99"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={isWearDanger ? '#fca5a5' : '#7dd3fc'}
                >
                  {Math.round(padThickness)} mm
                </text>
              </g>
            )}

            {scenario === 'charger' && (
              <g>
                <ellipse
                  cx="180"
                  cy="168"
                  rx="134"
                  ry="11"
                  fill="rgba(15,23,42,0.22)"
                />
                {/* 3D Beveled PCB */}
                <rect
                  x="44"
                  y="34"
                  width="272"
                  height="122"
                  rx="10"
                  fill="#030f15"
                />
                <rect
                  x="44"
                  y="28"
                  width="272"
                  height="122"
                  rx="10"
                  fill="url(#cve-pcb)"
                  stroke="#0f172a"
                  strokeWidth="2.2"
                />
                {/* Corner Gold Mounting Holes */}
                {[
                  [58, 42],
                  [302, 42],
                  [58, 136],
                  [302, 136],
                ].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="6.5"
                      fill="url(#cve-gold)"
                      stroke="#0f172a"
                      strokeWidth="1"
                    />
                    <circle cx={cx} cy={cy} r="3" fill="#0b3142" />
                  </g>
                ))}
                {/* Copper/Gold Traces */}
                <g
                  fill="none"
                  stroke="url(#cve-gold)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.85"
                >
                  <path d="M 76 66 H 126 V 92 H 152" />
                  <path d="M 76 112 H 120 V 102 H 152" />
                  <path d="M 212 80 H 256 V 88" />
                  <path d="M 212 104 H 256 V 96" />
                </g>
                {/* Electrolytic Capacitors */}
                {[
                  [88, 72],
                  [88, 114],
                ].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="13"
                      fill="url(#cve-steel-cyl)"
                      stroke="#0f172a"
                      strokeWidth="1.6"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="9"
                      fill="#334155"
                      stroke="#94a3b8"
                      strokeWidth="1"
                    />
                    <line
                      x1={cx - 6}
                      y1={cy}
                      x2={cx + 6}
                      y2={cy}
                      stroke="#cbd5e1"
                      strokeWidth="1.2"
                    />
                    <line
                      x1={cx}
                      y1={cy - 6}
                      x2={cx}
                      y2={cy + 6}
                      stroke="#cbd5e1"
                      strokeWidth="1.2"
                    />
                  </g>
                ))}
                {/* 3D QFP Microchip */}
                <g>
                  {[158, 168, 178, 188, 198, 206].map((x) => (
                    <g key={x}>
                      <rect x={x} y="56" width="4" height="8" fill="#e2e8f0" />
                      <rect x={x} y="114" width="4" height="8" fill="#e2e8f0" />
                    </g>
                  ))}
                  {[70, 80, 90, 100, 108].map((y) => (
                    <g key={y}>
                      <rect x="146" y={y} width="8" height="4" fill="#e2e8f0" />
                      <rect x="210" y={y} width="8" height="4" fill="#e2e8f0" />
                    </g>
                  ))}
                  <rect
                    x="152"
                    y="62"
                    width="60"
                    height="54"
                    rx="4"
                    fill="#1e293b"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="156"
                    y="66"
                    width="52"
                    height="46"
                    rx="2"
                    fill="#0f172a"
                  />
                  <circle cx="162" cy="72" r="2.2" fill="#94a3b8" />
                  <text
                    x="182"
                    y="92"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#cbd5e1"
                    letterSpacing="1"
                  >
                    PWR-IC
                  </text>
                </g>
                {/* Domed LED with Glow */}
                {isSpike && (
                  <circle
                    cx="268"
                    cy="92"
                    r="28"
                    fill="url(#cve-heat-glow)"
                    className="gf-pulse-heat"
                  />
                )}
                <circle
                  cx="268"
                  cy="92"
                  r="14"
                  fill={isSpike ? 'url(#cve-led-fault)' : 'url(#cve-led-ok)'}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                <ellipse
                  cx="264"
                  cy="87"
                  rx="4.5"
                  ry="2.8"
                  fill="rgba(255,255,255,0.7)"
                  transform="rotate(-25 264 87)"
                />
                {isSpike && (
                  <g
                    stroke="#facc15"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  >
                    <path d="M 248 48 L 236 66 L 252 66 L 240 84" />
                    <path d="M 288 46 L 298 62 L 284 64 L 294 82" />
                  </g>
                )}
                <rect
                  x="108"
                  y="156"
                  width="144"
                  height="24"
                  rx="4"
                  fill={isSpike ? '#991b1b' : '#0f172a'}
                />
                <text
                  x="180"
                  y="172"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill={isSpike ? '#fef08a' : '#7dd3fc'}
                >
                  {isSpike ? 'RANDOM SURGE HIT' : 'FLAT RANDOM RISK'}
                </text>
              </g>
            )}

            {scenario === 'installed' && (
              <g className={isInfantDanger ? 'gf-wobble' : undefined}>
                <ellipse
                  cx="180"
                  cy="166"
                  rx="136"
                  ry="11"
                  fill="rgba(15,23,42,0.22)"
                />
                {isInfantDanger && (
                  <circle
                    cx="226"
                    cy="96"
                    r="46"
                    fill="url(#cve-heat-glow)"
                    className="gf-pulse-heat"
                  />
                )}
                {/* Steel Skid Baseplate */}
                <rect
                  x="44"
                  y="138"
                  width="272"
                  height="15"
                  rx="2"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {[58, 128, 224, 300].map((x) => (
                  <rect
                    key={x}
                    x={x}
                    y="132"
                    width="10"
                    height="6"
                    rx="1"
                    fill="#e2e8f0"
                    stroke="#0f172a"
                    strokeWidth="1"
                  />
                ))}
                {/* Motor Feet */}
                <rect
                  x="78"
                  y="122"
                  width="24"
                  height="16"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <rect
                  x="160"
                  y="122"
                  width="24"
                  height="16"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                {/* Top Terminal Box */}
                <rect
                  x="114"
                  y="34"
                  width="38"
                  height="22"
                  rx="2"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.6"
                />
                {/* Fan Cowl */}
                <path
                  d="M 60 60 Q 44 60 44 92 Q 44 124 60 124 L 78 124 L 78 60 Z"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.8"
                />
                {/* 3D Ribbed Motor Body */}
                <rect
                  x="76"
                  y="56"
                  width="110"
                  height="70"
                  rx="6"
                  fill={
                    isInfantDanger
                      ? 'url(#cve-motor-warn)'
                      : 'url(#cve-motor-ok)'
                  }
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                {[66, 76, 86, 96, 106, 116].map((y) => (
                  <line
                    key={y}
                    x1="86"
                    y1={y}
                    x2="176"
                    y2={y}
                    stroke="rgba(15,23,42,0.35)"
                    strokeWidth="2.4"
                  />
                ))}
                {/* Shaft & Bolted Coupling */}
                <rect
                  x="186"
                  y="83"
                  width="46"
                  height="18"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <rect
                  x="200"
                  y="75"
                  width="16"
                  height="34"
                  rx="2"
                  fill="#475569"
                  stroke="#0f172a"
                  strokeWidth="1.5"
                />
                <circle cx="208" cy="83" r="2.2" fill="#e2e8f0" />
                <circle cx="208" cy="101" r="2.2" fill="#e2e8f0" />
                {/* Pump Volute */}
                <rect
                  x="260"
                  y="122"
                  width="32"
                  height="16"
                  fill="url(#cve-steel-cyl)"
                  stroke="#0f172a"
                  strokeWidth="1.4"
                />
                <circle
                  cx="276"
                  cy="92"
                  r="38"
                  fill="url(#cve-hub)"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <circle
                  cx="276"
                  cy="92"
                  r="28"
                  fill="#0f172a"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                <g
                  className="gf-spin"
                  style={{
                    transformBox: 'view-box',
                    transformOrigin: '276px 92px',
                  }}
                >
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <path
                      key={deg}
                      transform={`rotate(${deg} 276 92)`}
                      d="M 276 92 Q 286 76 298 70 Q 290 88 276 92 Z"
                      fill="url(#cve-steel-cyl)"
                    />
                  ))}
                  <circle
                    cx="276"
                    cy="92"
                    r="7"
                    fill="url(#cve-gold)"
                    stroke="#0f172a"
                    strokeWidth="1.2"
                  />
                </g>
                {isInfantDanger && (
                  <g
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  >
                    <path d="M 38 66 Q 28 92 38 118" />
                    <path d="M 322 66 Q 332 92 322 118" />
                  </g>
                )}
                <rect
                  x="96"
                  y="160"
                  width="168"
                  height="24"
                  rx="4"
                  fill={isInfantDanger ? '#991b1b' : '#14532d'}
                />
                <text
                  x="180"
                  y="176"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="#ffffff"
                >
                  {isInfantDanger
                    ? 'INFANT MORTALITY ZONE'
                    : 'STABLE OPERATION'}
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="rounded-md border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-[#11151d]">
          <div className="mb-1 text-xs font-bold text-slate-800 dark:text-slate-100">
            {active.title}
          </div>
          <svg
            width="340"
            height="168"
            viewBox="0 0 340 168"
            className="h-auto w-full"
            style={{ direction: 'ltr' }}
            aria-label="Failure probability over time"
          >
            <defs>
              <linearGradient
                id={`cve-area-${scenario}`}
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor={accentHex} stopOpacity="0.28" />
                <stop offset="100%" stopColor={accentHex} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {[30, 64, 98].map((y) => (
              <line
                key={y}
                x1="32"
                y1={y}
                x2="320"
                y2={y}
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="3 4"
                opacity="0.7"
              />
            ))}
            {[104, 176, 248].map((x) => (
              <line
                key={x}
                x1={x}
                y1="22"
                x2={x}
                y2="132"
                stroke="#cbd5e1"
                strokeWidth="1"
                strokeDasharray="3 4"
                opacity="0.55"
              />
            ))}
            <line
              x1="32"
              y1="132"
              x2="326"
              y2="132"
              stroke="#334155"
              strokeWidth="2"
            />
            <line
              x1="32"
              y1="18"
              x2="32"
              y2="132"
              stroke="#334155"
              strokeWidth="2"
            />
            <path
              d={buildCurvePath(scenario, 100)}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d={buildAreaPath(scenario, age)}
              fill={`url(#cve-area-${scenario})`}
            />
            <path
              d={buildCurvePath(scenario, age)}
              fill="none"
              stroke={accentHex}
              strokeWidth="3.8"
              strokeLinecap="round"
            />
            <line
              x1={dotX}
              y1="20"
              x2={dotX}
              y2="132"
              stroke={accentHex}
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.85"
            />
            <circle
              cx={dotX}
              cy={dotY}
              r="10"
              fill={accentHex}
              opacity="0.18"
            />
            <circle
              cx={dotX}
              cy={dotY}
              r="5.5"
              fill={accentHex}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x="176"
              y="156"
              textAnchor="middle"
              fontSize="11"
              fill="#64748b"
              fontWeight="700"
            >
              {isAr ? 'الوقت / ساعات الاستخدام' : 'Time / Usage'}
            </text>
            <text x="36" y="14" fontSize="11" fill="#64748b" fontWeight="700">
              {isAr ? 'احتمال العطل' : 'Failure Risk'}
            </text>
          </svg>
        </div>
      </div>

      <div className="border-t border-slate-300 bg-white/70 px-5 py-4 dark:border-slate-700 dark:bg-slate-800/60">
        <label className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="shrink-0 text-xs font-bold text-slate-700 dark:text-slate-200">
            {isAr ? 'حرّك شريط الزمن:' : 'Drag time slider:'}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={age}
            onChange={(e) => {
              setPlaying(false);
              setAge(Number(e.target.value));
            }}
            className="w-full cursor-pointer accent-[#1482DB]"
          />
          <span
            dir="ltr"
            className="w-12 shrink-0 text-end font-mono text-xs font-bold text-slate-800 dark:text-slate-200"
          >
            {age}%
          </span>
        </label>

        <div
          className={`mt-3 rounded border-s-4 bg-white p-3 text-sm leading-relaxed dark:bg-slate-900/80 ${verdictBorder}`}
        >
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            {active.getStatus(age)}
          </div>
          <div className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {active.verdict}
          </div>
        </div>
      </div>
    </figure>
  );
}
