import { useId, useState } from 'react';

interface HierarchyControlsMocVisualProps {
  lang?: 'ar' | 'en';
}

interface TierData {
  id: number;
  en: string;
  ar: string;
  pct: string;
  fill: string;
  stroke: string;
  textFill: string;
  yTop: number;
  yBot: number;
  xTopL: number;
  xTopR: number;
  xBotL: number;
  xBotR: number;
  exampleAr: string;
  exampleEn: string;
  badgeAr: string;
  badgeEn: string;
}

export default function HierarchyControlsMocVisual({
  lang = 'ar',
}: HierarchyControlsMocVisualProps) {
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [activeTier, setActiveTier] = useState<number>(1);

  const tiers: TierData[] = [
    {
      id: 1,
      en: 'Elimination',
      ar: 'الإزالة الكاملة',
      pct: '100%',
      fill: '#059669',
      stroke: '#047857',
      textFill: '#FFFFFF',
      yTop: 28,
      yBot: 74,
      xTopL: 130,
      xTopR: 690,
      xBotL: 186,
      xBotR: 634,
      badgeAr: 'المستوى 1 — الأقوى والأكثر استدامة',
      badgeEn: 'Tier 1 — Most Effective & Permanent',
      exampleAr:
        'تنظيف خزان وقود بروبوت عن بُعد بدل دخول فني إلى مكان محصور (Confined Space)، أو إلغاء استخدام مادة سامة نهائياً من خط الإنتاج.',
      exampleEn:
        'Cleaning a fuel tank with a remote robot instead of human confined-space entry, or removing a toxic chemical from the process entirely.',
    },
    {
      id: 2,
      en: 'Substitution',
      ar: 'الاستبدال الآمن',
      pct: '80%',
      fill: '#0D9488',
      stroke: '#0F766E',
      textFill: '#FFFFFF',
      yTop: 80,
      yBot: 124,
      xTopL: 193,
      xTopR: 627,
      xBotL: 247,
      xBotR: 573,
      badgeAr: 'المستوى 2 — تقليل خطورة المصدر',
      badgeEn: 'Tier 2 — Lower-Hazard Replacement',
      exampleAr:
        'استبدال المذيبات الكيميائية المتطايرة في ورشة المحامل بمنظف مائي حيوي غير سام، أو استبدال طلاء زيتي بآخر منخفض الانبعاثات.',
      exampleEn:
        'Replacing volatile chemical bearing solvents with a non-toxic bio water-based cleaner, or switching to low-VOC industrial coatings.',
    },
    {
      id: 3,
      en: 'Engineering',
      ar: 'التحكم الهندسي',
      pct: '60%',
      fill: '#0284C7',
      stroke: '#0369A1',
      textFill: '#FFFFFF',
      yTop: 130,
      yBot: 174,
      xTopL: 254,
      xTopR: 566,
      xBotL: 308,
      xBotR: 512,
      badgeAr: 'المستوى 3 — عزل فيزيائي مستقل عن البشر',
      badgeEn: 'Tier 3 — Physical Isolation from People',
      exampleAr:
        'تركيب كاتم صوت وكابينة عزل لضاغط ضجيج، أو كابينة شفط مغلقة للأبخرة، أو واقيات ميكانيكية متشابكة (Interlocked Guards) حول الكوبلنج.',
      exampleEn:
        'Installing an acoustic enclosure around a noisy compressor, enclosed fume extraction hoods, or interlocked guards around rotating couplings.',
    },
    {
      id: 4,
      en: 'Administrative',
      ar: 'التحكم الإداري',
      pct: '35%',
      fill: '#D97706',
      stroke: '#B45309',
      textFill: '#FFFFFF',
      yTop: 180,
      yBot: 222,
      xTopL: 315,
      xTopR: 505,
      xBotL: 367,
      xBotR: 453,
      badgeAr: 'المستوى 4 — يعتمد على الالتزام البشري',
      badgeEn: 'Tier 4 — Relies on Human Compliance',
      exampleAr:
        'تدوير الفنيين لتقليل زمن التعرض للضوضاء، تصاريح العمل (PTW)، إجراءات LOTO، لوحات التحذير، وجولات التدريب الدورية.',
      exampleEn:
        'Rotating crews to shorten noise exposure, Permit to Work (PTW), LOTO procedures, signage, and periodic safety briefings.',
    },
    {
      id: 5,
      en: 'PPE',
      ar: 'الوقاية الشخصية',
      pct: '15%',
      fill: '#E11D48',
      stroke: '#9F1239',
      textFill: '#FFFFFF',
      yTop: 228,
      yBot: 274,
      xTopL: 374,
      xTopR: 446,
      xBotL: 410,
      xBotR: 410,
      badgeAr: 'المستوى 5 — خط الدفاع الأخير والأضعف',
      badgeEn: 'Tier 5 — Last & Weakest Line of Defense',
      exampleAr:
        'سدادات الأذن، الكمامات، الخوذة، والنظارات الواقية. لا تزيل الخطر إطلاقاً، وتفشل فوراً إذا أُسيء لبسها أو تآكل الفلتر.',
      exampleEn:
        'Earplugs, respirators, hard hats, and safety glasses. They do not remove the hazard and fail immediately if worn improperly or degraded.',
    },
  ];

  const current = tiers.find((t) => t.id === activeTier) ?? tiers[0];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-xl border border-slate-300 bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'هرم السيطرة على المخاطر (ISO 45001) — ابدأ من القمة العريضة لا من القاع'
            : 'Hierarchy of Controls (ISO 45001) — Start at the Wide Top, Never the Tip'}
        </span>
        <div className="flex flex-wrap gap-1">
          {tiers.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTier(t.id)}
              className={`cursor-pointer rounded-md border px-2 py-1 text-[11px] font-bold transition motion-reduce:transition-none ${
                activeTier === t.id
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-400 bg-[#FAF7F0] text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              #{t.id}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#FAF7F0] p-4 dark:bg-slate-950/60">
        <svg
          viewBox="0 0 820 296"
          className="mx-auto h-auto w-full max-w-[820px]"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? 'هرم مقلوب من خمس طبقات يوضح تسلسل السيطرة على المخاطر من الإزالة إلى مهمات الوقاية الشخصية'
              : 'Five-layer inverted pyramid illustrating the Hierarchy of Controls from Elimination down to PPE'
          }
        >
          <defs>
            <pattern
              id={`${uid}-grid`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth="0.6"
                opacity="0.4"
              />
            </pattern>
            <filter
              id={`${uid}-shadow`}
              x="-10%"
              y="-15%"
              width="120%"
              height="140%"
            >
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="3"
                floodColor="#0F172A"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          <rect
            x="0"
            y="0"
            width="820"
            height="296"
            fill={`url(#${uid}-grid)`}
          />

          {/* Left effectiveness axis */}
          <line
            x1="78"
            y1="36"
            x2="78"
            y2="262"
            stroke="#334155"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <polygon points="78,24 72,38 84,38" fill="#059669" />
          <polygon points="78,274 72,260 84,260" fill="#E11D48" />
          <text
            x="44"
            y="48"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#047857"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'أقوى' : 'Strong'}
          </text>
          <text
            x="44"
            y="256"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#BE123C"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr ? 'أضعف' : 'Weak'}
          </text>

          {/* Pyramid tiers */}
          {tiers.map((t) => {
            const isSelected = t.id === activeTier;
            const pts =
              t.id === 5
                ? `${t.xTopL},${t.yTop} ${t.xTopR},${t.yTop} ${t.xBotL},${t.yBot}`
                : `${t.xTopL},${t.yTop} ${t.xTopR},${t.yTop} ${t.xBotR},${t.yBot} ${t.xBotL},${t.yBot}`;
            const midY = t.id === 5 ? t.yTop + 18 : (t.yTop + t.yBot) / 2 + 5;
            return (
              <g
                key={t.id}
                onClick={() => setActiveTier(t.id)}
                style={{ cursor: 'pointer' }}
                opacity={isSelected ? 1 : 0.72}
                filter={isSelected ? `url(#${uid}-shadow)` : undefined}
              >
                <polygon
                  points={pts}
                  fill={t.fill}
                  stroke={isSelected ? '#0F172A' : t.stroke}
                  strokeWidth={isSelected ? 3 : 1.5}
                />
                {t.id < 5 ? (
                  <text
                    x="410"
                    y={midY}
                    textAnchor="middle"
                    fontSize={t.id <= 2 ? '16' : '14'}
                    fontWeight="800"
                    fill={t.textFill}
                    style={
                      isAr
                        ? { direction: 'rtl', unicodeBidi: 'plaintext' }
                        : undefined
                    }
                  >
                    {isAr ? `${t.id}. ${t.ar}` : `${t.id}. ${t.en}`}
                  </text>
                ) : (
                  <text
                    x="410"
                    y={midY}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="800"
                    fill="#FFFFFF"
                  >
                    5. PPE
                  </text>
                )}

                {/* Connector & protection level tag on right */}
                <line
                  x1={t.id === 5 ? 446 : (t.xTopR + t.xBotR) / 2}
                  y1={t.id === 5 ? 242 : (t.yTop + t.yBot) / 2}
                  x2="722"
                  y2={t.id === 5 ? 242 : (t.yTop + t.yBot) / 2}
                  stroke={isSelected ? '#0F172A' : '#94A3B8'}
                  strokeWidth={isSelected ? 2 : 1}
                  strokeDasharray={isSelected ? undefined : '4 4'}
                />
                <text
                  x="732"
                  y={(t.id === 5 ? 242 : (t.yTop + t.yBot) / 2) + 4}
                  fontSize="12"
                  fontWeight={isSelected ? '800' : '600'}
                  fill={isSelected ? t.stroke : '#64748B'}
                >
                  {t.pct}
                </text>
              </g>
            );
          })}

          {/* Bottom warning marker for PPE */}
          <text
            x="410"
            y="290"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#9F1239"
            style={
              isAr ? { direction: 'rtl', unicodeBidi: 'plaintext' } : undefined
            }
          >
            {isAr
              ? 'لا تعتمد على النقطة السفلى كحل دائم'
              : 'Never rely on the tiny tip as a permanent fix'}
          </text>
        </svg>

        <div className="mt-3 flex flex-col gap-1 border-t border-slate-300/80 pt-3 text-sm dark:border-slate-700/80">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-block h-3 w-3 rounded-sm"
              style={{ backgroundColor: current.fill }}
            />
            <span className="font-bold text-slate-900 dark:text-slate-100">
              {isAr ? current.badgeAr : current.badgeEn}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {isAr ? current.exampleAr : current.exampleEn}
          </p>
        </div>
      </div>
    </figure>
  );
}
