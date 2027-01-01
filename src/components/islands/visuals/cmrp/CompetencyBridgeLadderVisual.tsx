import { useId, useState } from 'react';
import RibbedMotorUnitSvg from './RibbedMotorUnitSvg';

interface CompetencyBridgeLadderVisualProps {
  lang?: 'ar' | 'en';
}

interface RungInfo {
  level: 1 | 2 | 3 | 4;
  titleAr: string;
  titleEn: string;
  roleAr: string;
  roleEn: string;
  safeSolo: boolean;
  riskPct: number;
  statusAr: string;
  statusEn: string;
  captionAr: string;
  captionEn: string;
  color: string;
  bgSoft: string;
}

const RUNGS: RungInfo[] = [
  {
    level: 1,
    titleAr: 'L1 — مبتدئ',
    titleEn: 'L1 — Novice',
    roleAr: 'معرفة نظرية فقط',
    roleEn: 'Theory only',
    safeSolo: false,
    riskPct: 82,
    statusAr: 'خطر مرتفع: وفيات رضع وشيكة!',
    statusEn: 'High Risk: Infant Mortality Alert!',
    captionAr:
      'إرسال فني مستوى 1 منفرداً لمضخة حرجة (Class A) يقود مباشرة لأخطاء تركيب المحامل والحوادث ووفيات الرضع.',
    captionEn:
      'Dispatching an L1 technician solo to a Tier-A pump invites improper bearing mounting, rework, and infant mortality failures.',
    color: '#BE123C',
    bgSoft: '#FFF1F2',
  },
  {
    level: 2,
    titleAr: 'L2 — تحت الإشراف',
    titleEn: 'L2 — Supervised',
    roleAr: 'يمارس مع خبير',
    roleEn: 'Assisted practice',
    safeSolo: false,
    riskPct: 48,
    statusAr: 'يتطلب مرافقاً معتمداً (L4)',
    statusEn: 'Requires L4 Mentor Oversight',
    captionAr:
      'المستوى 2 يطبق المهارة بيديه لكنه يحتاج مراجعة مباشرة قبل التشغيل؛ العمل المنفرد على الأصول الحرجة لا يزال غير آمن.',
    captionEn:
      'Level 2 can perform steps with guidance, yet unassisted sign-off on a critical pump still leaves unacceptable rework exposure.',
    color: '#D97706',
    bgSoft: '#FFFBEB',
  },
  {
    level: 3,
    titleAr: 'L3 — مستقل ومتمكن',
    titleEn: 'L3 — Independent',
    roleAr: 'الهدف التشغيلي',
    roleEn: 'Target standard',
    safeSolo: true,
    riskPct: 12,
    statusAr: 'مصرّح بالعمل المستقل بأمان',
    statusEn: 'Cleared for Solo Critical Work',
    captionAr:
      'المستوى 3 هو معيار الكفاءة المطلوب للمهام الحرجة: ينفذ الإجراء القياسي (SOP) بدقة من أول مرة دون إشراف لصيق.',
    captionEn:
      'Level 3 is the operational target for critical assets: follows the SOP accurately on the first try with no babysitting.',
    color: '#059669',
    bgSoft: '#ECFDF5',
  },
  {
    level: 4,
    titleAr: 'L4 — خبير ومدرّب',
    titleEn: 'L4 — Master Coach',
    roleAr: 'يدرّب على رأس العمل',
    roleEn: 'OJT trainer',
    safeSolo: true,
    riskPct: 4,
    statusAr: 'مرجع فني ومدرّب معتمد (OJT)',
    statusEn: 'Technical Authority & OJT Coach',
    captionAr:
      'المستوى 4 يشخّص الأعطال المعقدة ويقود التدريب العملي على رأس العمل لنقل زملائه من L1 وL2 إلى L3 بسرعة وأمان.',
    captionEn:
      'Level 4 resolves complex faults and leads structured OJT shadowing, lifting L1 and L2 peers safely to Level 3.',
    color: '#0284C7',
    bgSoft: '#F0F9FF',
  },
];

export default function CompetencyBridgeLadderVisual({
  lang = 'ar',
}: CompetencyBridgeLadderVisualProps) {
  const [techLevel, setTechLevel] = useState<1 | 2 | 3 | 4>(1);
  const isAr = lang === 'ar';
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');

  const bgGradId = `${uid}-paper`;
  const skidGradId = `${uid}-skid`;
  const steelGradId = `${uid}-steel`;
  const voluteSafeId = `${uid}-vol-safe`;
  const voluteRiskId = `${uid}-vol-risk`;
  const active = RUNGS[techLevel - 1];

  const arabicTextStyle = isAr
    ? ({ direction: 'rtl', unicodeBidi: 'plaintext' } as const)
    : undefined;

  // Rung vertical positions on the pilot-license ladder
  const rungYs = [224, 174, 124, 74];
  const currentY = rungYs[techLevel - 1];

  return (
    <figure
      dir={isAr ? 'rtl' : 'ltr'}
      className="my-7 overflow-hidden rounded-2xl border border-[#D4CEC0] bg-[#EFECE4] text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4CEC0] bg-[#E6E2D8] px-5 py-2.5 text-xs font-bold tracking-wide text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-sky-200">
        <span>
          {isAr
            ? 'سُلّم رخصة الكفاءة: ماذا يحدث عند تكليف فني بمضخة حرجة (Class A)؟'
            : 'Pilot-License Ladder: Solo Dispatch Outcome on a Tier-A Pump'}
        </span>
        <span
          dir="ltr"
          className="font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300"
        >
          Tier-A Pump Assignment
        </span>
      </div>

      <div className="bg-[#FAF7F0] p-2 sm:p-3 dark:bg-slate-950/70">
        <svg
          viewBox="0 0 760 282"
          className="h-auto w-full"
          style={{ direction: 'ltr' }}
          role="img"
          aria-label={
            isAr
              ? `سلم كفاءة عند المستوى ${techLevel}: ${active.statusAr}`
              : `Competency ladder at Level ${techLevel}: ${active.statusEn}`
          }
        >
          <defs>
            <linearGradient id={bgGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDFBF6" />
              <stop offset="100%" stopColor="#EFEADE" />
            </linearGradient>
            <linearGradient id={skidGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="45%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id={steelGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="55%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <radialGradient id={voluteSafeId} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="45%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064e3b" />
            </radialGradient>
            <radialGradient id={voluteRiskId} cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="45%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>

          <rect width="760" height="282" fill={`url(#${bgGradId})`} />

          {/* Left side: 4-Rung Ladder */}
          <rect x="84" y="40" width="10" height="214" rx="5" fill="#64748B" />
          <rect x="236" y="40" width="10" height="214" rx="5" fill="#64748B" />

          {/* Safety threshold dashed line between L2 and L3 */}
          <line
            x1="46"
            y1="149"
            x2="340"
            y2="149"
            stroke="#059669"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <rect
            x="252"
            y="137"
            width="86"
            height="22"
            rx="11"
            fill="#ECFDF5"
            stroke="#059669"
            strokeWidth="1.2"
          />
          <text
            x="295"
            y="151.5"
            textAnchor="middle"
            fill="#047857"
            fontSize="9.5"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr ? 'حد الأمان (L3)' : 'Safe Gate (L3)'}
          </text>

          {/* Rungs */}
          {RUNGS.map((r, i) => {
            const ry = rungYs[i];
            const isSel = r.level === techLevel;
            return (
              <g
                key={r.level}
                onClick={() => setTechLevel(r.level)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x="88"
                  y={ry - 6}
                  width="154"
                  height="12"
                  rx="4"
                  fill={isSel ? r.color : '#CBD5E1'}
                  stroke={isSel ? '#0F172A' : '#64748B'}
                  strokeWidth={isSel ? 1.8 : 1}
                />
                <text
                  x="165"
                  y={ry - 12}
                  textAnchor="middle"
                  fill={isSel ? r.color : '#475569'}
                  fontSize="10.5"
                  fontWeight="800"
                  style={arabicTextStyle}
                >
                  {isAr ? r.titleAr : r.titleEn}
                </text>
              </g>
            );
          })}

          {/* Technician badge moving up the ladder */}
          <g
            style={{
              transform: `translate(64px, ${currentY - 12}px)`,
              transition: 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="motion-reduce:transition-none"
          >
            <circle cx="0" cy="12" r="15" fill={active.color} />
            <text
              x="0"
              y="16"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="900"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              L{techLevel}
            </text>
            <path d="M 15 12 L 24 8 L 24 16 Z" fill={active.color} />
          </g>

          {/* Dashed dispatch bridge from ladder to Tier-A asset zone */}
          <path
            d={`M 248 ${currentY} C 316 ${currentY}, 346 142, 412 142`}
            fill="none"
            stroke={active.color}
            strokeWidth="3"
            strokeDasharray={active.safeSolo ? 'none' : '7 5'}
            style={{ transition: 'stroke 300ms ease' }}
          />
          <circle cx="414" cy="142" r="6" fill={active.color} />

          {/* Right side: Tier-A Pump Mission Card + Risk Gauge */}
          <rect
            x="426"
            y="42"
            width="290"
            height="202"
            rx="16"
            fill={active.bgSoft}
            stroke={active.color}
            strokeWidth="2.2"
          />

          {/* Status Pill */}
          <rect
            x="448"
            y="58"
            width="246"
            height="28"
            rx="14"
            fill={active.color}
          />
          <text
            x="571"
            y="75.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10.5"
            fontWeight="800"
            style={arabicTextStyle}
          >
            {isAr ? active.statusAr : active.statusEn}
          </text>

          {/* Real 3D Ribbed Motor + Spiral Centrifugal Pump Skid (P-101 Tier A) */}
          <g>
            {/* Equipment tag kept cleanly above motor housing */}
            <text
              x="522"
              y="102"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="10"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              P-101 (Tier A)
            </text>

            {/* Chamfered steel baseplate skid (top flush at y=170) */}
            <polygon
              points="476,170 668,170 673,174 673,181 471,181 471,174"
              fill={`url(#${skidGradId})`}
              stroke="#0f172a"
              strokeWidth="1.4"
            />
            <line
              x1="476"
              y1="171.8"
              x2="668"
              y2="171.8"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="1.2"
            />
            {[486, 540, 600, 658].map((bx) => (
              <rect
                key={bx}
                x={bx - 3}
                y="175.5"
                width="6"
                height="4"
                rx="0.8"
                fill="#0f172a"
              />
            ))}

            {/* Scaled 3D Ribbed Motor — scale=0.28, feet flush at y=170, shaft cy=146.2 */}
            <g transform="translate(468, 99.44)">
              <svg width="106.4" height="84" viewBox="0 0 380 300">
                <RibbedMotorUnitSvg
                  failed={!active.safeSolo}
                  label="Pump Motor P-101"
                  className="h-full w-full"
                />
              </svg>
            </g>

            {/* Continuous steel shaft running motor -> coupling -> bearing -> impeller */}
            <rect
              x="562"
              y="142.8"
              width="66"
              height="6.8"
              fill={`url(#${skidGradId})`}
              stroke="#0f172a"
              strokeWidth="1.1"
            />
            {/* Flexible coupling guard collar */}
            <rect
              x="567"
              y="139"
              width="8"
              height="14.4"
              rx="1.5"
              fill="#0f172a"
            />
            {/* Bearing frame + heavy pedestal foot seated flush at y=170 */}
            <path
              d="M 580 137 L 598 137 L 598 158 L 603 170 L 575 170 L 580 158 Z"
              fill={`url(#${steelGradId})`}
              stroke="#0f172a"
              strokeWidth="1.3"
            />
            <circle
              cx="589"
              cy="146.2"
              r="3.2"
              fill={active.safeSolo ? '#10b981' : '#f43f5e'}
              stroke="#ffffff"
              strokeWidth="1"
            />
            {/* Volute support pedestal foot seated flush at y=170 */}
            <rect
              x="618"
              y="162"
              width="20"
              height="8"
              rx="1.2"
              fill={`url(#${steelGradId})`}
              stroke="#0f172a"
              strokeWidth="1.1"
            />

            {/* Vertical discharge nozzle & bolted flange (OUT) */}
            <rect
              x="631"
              y="112"
              width="13"
              height="20"
              fill={
                active.safeSolo
                  ? `url(#${voluteSafeId})`
                  : `url(#${voluteRiskId})`
              }
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <rect
              x="626"
              y="107.5"
              width="23"
              height="4.8"
              rx="1"
              fill={`url(#${skidGradId})`}
              stroke="#0f172a"
              strokeWidth="1.1"
            />
            <path
              d="M 637.5 105 L 637.5 96 M 634 99.5 L 637.5 96 L 641 99.5"
              fill="none"
              stroke={active.safeSolo ? '#047857' : '#be123c'}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="656"
              y="102"
              textAnchor="start"
              fill={active.safeSolo ? '#047857' : '#be123c'}
              fontSize="7.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              OUT
            </text>

            {/* Horizontal suction nozzle & bolted flange (IN) */}
            <rect
              x="646"
              y="139.5"
              width="16"
              height="13.4"
              fill={
                active.safeSolo
                  ? `url(#${voluteSafeId})`
                  : `url(#${voluteRiskId})`
              }
              stroke="#0f172a"
              strokeWidth="1.2"
            />
            <rect
              x="661"
              y="135"
              width="4.8"
              height="22.4"
              rx="1"
              fill={`url(#${skidGradId})`}
              stroke="#0f172a"
              strokeWidth="1.1"
            />
            <path
              d="M 681 146.2 L 668 146.2 M 672 142.8 L 668 146.2 L 672 149.6"
              fill="none"
              stroke={active.safeSolo ? '#047857' : '#be123c'}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="675"
              y="136"
              textAnchor="middle"
              fill={active.safeSolo ? '#047857' : '#be123c'}
              fontSize="7.5"
              fontWeight="800"
              fontFamily="ui-monospace, SFMono-Regular, monospace"
            >
              IN
            </text>

            {/* Real 3D Spiral Centrifugal Pump Volute */}
            <path
              d="M 631 123 C 643 124, 650.5 134, 649.5 146.2 C 648.5 159, 639 167, 626 166.5 C 613.5 166, 605.5 156.5, 606 144.8 C 606.5 133, 616 124, 631 123 Z"
              fill={
                active.safeSolo
                  ? `url(#${voluteSafeId})`
                  : `url(#${voluteRiskId})`
              }
              stroke="#0f172a"
              strokeWidth="1.5"
            />
            {/* Cutaway impeller chamber */}
            <circle
              cx="628"
              cy="146.2"
              r="14.5"
              fill="#0f172a"
              stroke={active.safeSolo ? '#a7f3d0' : '#fecdd3'}
              strokeWidth="1.1"
            />
            {/* Curved backward-swept impeller vanes */}
            <g
              className={active.safeSolo ? 'gf-spin-fast' : 'gf-spin'}
              style={{
                transformBox: 'view-box',
                transformOrigin: '628px 146.2px',
              }}
            >
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <path
                  key={deg}
                  d="M 628 142 Q 634.5 136 640.2 139.8"
                  fill="none"
                  stroke={active.safeSolo ? '#6ee7b7' : '#fda4af'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 628 146.2)`}
                />
              ))}
              <circle
                cx="628"
                cy="146.2"
                r="4.2"
                fill={`url(#${skidGradId})`}
                stroke="#0f172a"
                strokeWidth="1"
              />
            </g>
            {/* Bolted casing flange ring */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={628 + 17.8 * Math.cos(rad)}
                  cy={146.2 + 17.8 * Math.sin(rad)}
                  r="1.5"
                  fill="#f1f5f9"
                  stroke="#0f172a"
                  strokeWidth="0.6"
                />
              );
            })}
          </g>

          {/* Horizontal Rework / Infant Mortality Risk Meter */}
          <text
            x="456"
            y="198"
            fill="#334155"
            fontSize="10.5"
            fontWeight="700"
            style={arabicTextStyle}
          >
            {isAr
              ? 'احتمال خطأ التركيب (وفيات الرضع)'
              : 'Rework / Infant Mortality Exposure'}
          </text>
          <rect
            x="456"
            y="206"
            width="230"
            height="14"
            rx="7"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <rect
            x="456"
            y="206"
            width={Math.round((230 * active.riskPct) / 100)}
            height="14"
            rx="7"
            fill={active.color}
            style={{ transition: 'width 350ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            className="motion-reduce:transition-none"
          />
          <text
            x="686"
            y="234"
            textAnchor="end"
            fill={active.color}
            fontSize="10.5"
            fontWeight="800"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {active.safeSolo ? 'SAFE' : 'BLOCK SOLO'}
          </text>
          <text
            x="456"
            y="234"
            textAnchor="start"
            fill="#334155"
            fontSize="10"
            fontWeight="700"
            style={arabicTextStyle}
          >
            {isAr ? active.roleAr : active.roleEn}
          </text>

          {/* Floor line */}
          <line
            x1="40"
            y1="254"
            x2="720"
            y2="254"
            stroke="#94A3B8"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#D4CEC0] bg-[#EFECE4] px-5 py-3.5 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor={`${uid}-level`}
            className="text-xs font-bold text-slate-800 dark:text-slate-200"
          >
            {isAr ? 'مستوى الفني المكلّف:' : 'Assigned Tech Level:'}{' '}
            <span
              dir="ltr"
              className="rounded-md px-2 py-0.5 font-mono text-white"
              style={{ backgroundColor: active.color }}
            >
              L{techLevel}
            </span>
          </label>
          <input
            id={`${uid}-level`}
            type="range"
            min={1}
            max={4}
            step={1}
            value={techLevel}
            onChange={(e) =>
              setTechLevel(Number(e.target.value) as 1 | 2 | 3 | 4)
            }
            className="h-2 w-48 cursor-pointer accent-emerald-700"
          />
          <div className="flex gap-1.5 text-[11px] font-bold">
            {RUNGS.map((r) => (
              <button
                key={r.level}
                type="button"
                onClick={() => setTechLevel(r.level)}
                className={`rounded-full px-2.5 py-0.5 transition-colors ${
                  r.level === techLevel
                    ? 'text-white'
                    : 'border border-slate-400/60 bg-[#FAF7F0] text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
                }`}
                style={
                  r.level === techLevel
                    ? { backgroundColor: r.color }
                    : undefined
                }
              >
                L{r.level}
              </button>
            ))}
          </div>
        </div>

        <figcaption className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {isAr ? active.captionAr : active.captionEn}
        </figcaption>
      </div>
    </figure>
  );
}
