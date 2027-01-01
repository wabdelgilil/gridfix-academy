import { useId, useState } from 'react';

interface RimeTriageFlowVisualProps {
  lang?: 'ar' | 'en';
}

interface TrayDef {
  id: 'reject' | 'duplicate' | 'quickfix' | 'authorize';
  code: string;
  count: number;
  pct: string;
  color: string;
  bgTint: string;
  titleEn: string;
  titleAr: string;
  sampleAr: string;
  sampleEn: string;
  ruleAr: string;
  ruleEn: string;
}

const TRAYS: TrayDef[] = [
  {
    id: 'reject',
    code: 'TRAY 01',
    count: 14,
    pct: '28%',
    color: '#64748b',
    bgTint: '#f1f5f9',
    titleEn: 'REJECT / CANCEL',
    titleAr: 'رفض أو إلغاء مبرر',
    sampleAr: 'رغبة تجميلية بلا عائد موثوقية أو خارج نطاق الصيانة.',
    sampleEn: 'Cosmetic wish-list item or request outside maintenance scope.',
    ruleAr: 'يُوثَّق سبب الرفض في سجل الطلب ويُبلَّغ صاحبه بشفافية دون تجاهل.',
    ruleEn:
      'Log the rejection reason in the CMMS and notify the requester transparently.',
  },
  {
    id: 'duplicate',
    code: 'TRAY 02',
    count: 11,
    pct: '22%',
    color: '#7c3aed',
    bgTint: '#f5f3ff',
    titleEn: 'DUPLICATE MERGE',
    titleAr: 'دمج البلاغات المكررة',
    sampleAr: 'ثلاثة مشغلين يبلغون عن نفس تسريب المضخة P-104.',
    sampleEn: 'Three shift operators reporting the same P-104 seal leak.',
    ruleAr:
      'تُربط البلاغات المكررة بأمر الشغل المفتوح لمنع إهدار التخطيط وازدواج الصرف.',
    ruleEn:
      'Link duplicates to the active parent WO to prevent double-planning and double parts issues.',
  },
  {
    id: 'quickfix',
    code: 'TRAY 03',
    count: 13,
    pct: '26%',
    color: '#d97706',
    bgTint: '#fffbeb',
    titleEn: 'OPERATOR / QUICK FIX',
    titleAr: 'إصلاح سريع أو تشغيل ذاتي',
    sampleAr: 'شد غطاء واقٍ أو تنظيف فلتر أولي خلال أقل من 30 دقيقة.',
    sampleEn: 'Tightening a guard bolt or clearing a strainer (under 30 min).',
    ruleAr:
      'يُحوَّل للصيانة الذاتية للمشغل أو يُجمَّع في أمر أعمال صغيرة (Minor Works).',
    ruleEn:
      'Route to operator care or batch into a standing minor-works order instead of full planning.',
  },
  {
    id: 'authorize',
    code: 'TRAY 04',
    count: 12,
    pct: '24%',
    color: '#0f766e',
    bgTint: '#ecfdf5',
    titleEn: 'AUTHORIZED WO',
    titleAr: 'اعتماد وتحويل إلى WO رسمي',
    sampleAr: 'أعطال حقيقية أو صيانات استباقية تتطلب تخطيطاً وقطع غيار.',
    sampleEn:
      'Valid defects or proactive jobs requiring parts, permits, and kitting.',
    ruleAr:
      'تحصل على رقم أمر شغل ممول وتقييم RIME رسمي لتنتقل إلى منضدة المخطط.',
    ruleEn:
      'Issued a funded WO number and formal RIME score before moving to the Planner’s desk.',
  },
];

export default function RimeTriageFlowVisual({
  lang = 'ar',
}: RimeTriageFlowVisualProps) {
  const [selectedId, setSelectedId] = useState<TrayDef['id']>('authorize');
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gridId = `${uid}-grid`;
  const active = TRAYS.find((t) => t.id === selectedId) ?? TRAYS[3];

  const trayX = [32, 210, 388, 566];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'الهدف: مكتب الفرز الصباحي (15 دقيقة) — تصفية 50 طلب عمل إلى 12 أمر شغل حقيقياً'
            : 'Objective: 15-minute morning screening desk — filtering 50 requests into 12 real work orders'}
        </span>
        <span
          dir="ltr"
          className="rounded bg-[#0f172a] px-2.5 py-0.5 font-mono text-[11px] text-emerald-300"
        >
          50 WR → 12 WO
        </span>
      </div>

      <div className="bg-[#F7F5F0] p-3 sm:p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 760 286"
          className="h-auto w-full rounded-lg border border-slate-300/90 bg-[#FBF9F5] dark:border-slate-700"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'مخطط أربع صواني فرز يومية لتحويل 50 طلب عمل إلى 12 أمر شغل معتمد'
              : 'Four-tray daily screening desk filtering 50 work requests down to 12 authorized work orders'
          }
        >
          <defs>
            <pattern
              id={gridId}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#e2ddd2"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>

          <rect width="760" height="286" fill={`url(#${gridId})`} />

          {/* Top Inbox Funnel Box */}
          <rect x="230" y="18" width="300" height="58" rx="8" fill="#0f172a" />
          <text
            x="380"
            y="40"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            DAILY 15-MIN GATEKEEPER MEETING
          </text>
          <text
            x="380"
            y="62"
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="16"
            fontWeight="900"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            50 INCOMING REQUESTS (WR)
          </text>

          {/* Horizontal distribution rail */}
          <line
            x1="380"
            y1="76"
            x2="380"
            y2="104"
            stroke="#334155"
            strokeWidth="2.4"
          />
          <line
            x1="113"
            y1="104"
            x2="647"
            y2="104"
            stroke="#334155"
            strokeWidth="2.4"
          />

          {/* 4 Magnetic Sorting Trays */}
          {TRAYS.map((tray, i) => {
            const x = trayX[i];
            const cx = x + 81;
            const isSel = tray.id === active.id;

            return (
              <g
                key={tray.id}
                onClick={() => setSelectedId(tray.id)}
                role="button"
                tabIndex={0}
                aria-label={`${tray.titleEn}: ${tray.count} requests (${tray.pct})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(tray.id);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                {/* Drop line */}
                <line
                  x1={cx}
                  y1="104"
                  x2={cx}
                  y2="128"
                  stroke={isSel ? tray.color : '#475569'}
                  strokeWidth={isSel ? 3 : 2}
                />
                <circle
                  cx={cx}
                  cy="104"
                  r="4"
                  fill={isSel ? tray.color : '#334155'}
                />

                {/* Tray card */}
                <rect
                  x={x}
                  y="128"
                  width="162"
                  height="136"
                  rx="8"
                  fill={isSel ? tray.bgTint : '#ffffff'}
                  stroke={isSel ? tray.color : '#cbd5e1'}
                  strokeWidth={isSel ? 2.6 : 1.4}
                />
                {/* Tray header tab */}
                <rect
                  x={x}
                  y="128"
                  width="162"
                  height="26"
                  rx="6"
                  fill={tray.color}
                />
                <text
                  x={cx}
                  y="145"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tray.code}
                </text>

                {/* Count badge */}
                <text
                  x={cx}
                  y="194"
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="30"
                  fontWeight="900"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tray.count}
                </text>
                <text
                  x={cx}
                  y="214"
                  textAnchor="middle"
                  fill={tray.color}
                  fontSize="10.5"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tray.pct} OF INBOX
                </text>

                {/* Divider & title */}
                <line
                  x1={x + 14}
                  y1="226"
                  x2={x + 148}
                  y2="226"
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
                <text
                  x={cx}
                  y="246"
                  textAnchor="middle"
                  fill="#1e293b"
                  fontSize="9.8"
                  fontWeight="800"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {tray.titleEn}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active tray details strip */}
        <div
          className="mt-3 rounded-lg border bg-white p-3.5 text-xs dark:bg-slate-900"
          style={{ borderColor: active.color }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {isAr ? active.titleAr : active.titleEn}
            </span>
            <span
              dir="ltr"
              className="rounded px-2 py-0.5 font-mono text-[11px] font-bold text-white"
              style={{ backgroundColor: active.color }}
            >
              {active.count} / 50 ({active.pct})
            </span>
          </div>
          <p className="mt-1.5 text-slate-700 dark:text-slate-300">
            <strong>{isAr ? 'مثال نموذجي: ' : 'Typical item: '}</strong>
            {isAr ? active.sampleAr : active.sampleEn}
          </p>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            <strong>{isAr ? 'القاعدة التشغيلية: ' : 'Screening rule: '}</strong>
            {isAr ? active.ruleAr : active.ruleEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
