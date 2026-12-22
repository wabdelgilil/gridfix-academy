import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03FailureTraps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact Whisper timestamps inside 746-frame scene:
  // Act 1 (0..235f): Vague Goals | Act 2 (235..415f): Ignoring Stakeholders | Act 3 (415..590f): Scope Creep | Act 4 (590..746f): Unspotted Risks
  const act = frame < 235 ? 0 : frame < 415 ? 1 : frame < 590 ? 2 : 3;

  const actStart = act === 0 ? 0 : act === 1 ? 235 : act === 2 ? 415 : 590;
  const localF = frame - actStart;
  const enter = spring({ frame: localF, fps, config: SPRING_CRISP });

  // Act 3 extra blocks dropping onto cart
  const drop1 = spring({ frame: localF - 25, fps, config: SPRING_CRISP });
  const drop2 = spring({ frame: localF - 65, fps, config: SPRING_CRISP });
  const drop3 = spring({ frame: localF - 105, fps, config: SPRING_CRISP });

  // Act 4 sudden strike
  const strike = spring({ frame: localF - 45, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="أشهر 4 أفخاخ بتدمّر أي مشروع — لماذا تنهار المشاريع؟"
      statusLabel={`TRAP 0${act + 1} / 04`}
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 1.1 // 03 / 06"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Top Progress Stepper (1 -> 2 -> 3 -> 4) */}
          {[
            { i: 0, x: 210, lbl: '1. أهداف غامضة' },
            { i: 1, x: 470, lbl: '2. تجاهل المعنيين' },
            { i: 2, x: 730, lbl: '3. زحف النطاق' },
            { i: 3, x: 990, lbl: '4. مخاطر مفاجئة' },
          ].map((s) => (
            <g key={s.i} transform={`translate(${s.x}, 42)`}>
              <rect
                x={-115}
                y={-18}
                width={230}
                height={34}
                rx={17}
                fill={act === s.i ? '#DC2626' : '#1E293B'}
                stroke={act === s.i ? PMP_THEME.gold : '#334155'}
                strokeWidth={2}
              />
              <text x={0} y={5} textAnchor="middle" fill="#FFFFFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
                {s.lbl}
              </text>
            </g>
          ))}

          <line x1={40} y1={375} x2={1160} y2={375} stroke="#334155" strokeWidth={4} />

          {/* ================= ACT 1: VAGUE GOALS — EVERY TEAM IN A DIFFERENT VALLEY ================= */}
          {act === 0 && (
            <g opacity={enter}>
              {/* Left Valley: Team A building a Bridge */}
              <path d="M 100 320 L 180 230 L 260 320" fill="none" stroke="#38BDF8" strokeWidth={5} />
              <CartoonCharacter x={180} y={310} scale={1.0} role="worker" mood="focused" facing="left" holding="wrench" />
              <CartoonSpeechBubble x={180} y={145} w={195} text="نبني جراج سيارات!" color="#0369A1" bg="#E0F2FE" />

              {/* Center: Foggy Broken Signpost + Confused PM */}
              <ellipse cx={600} cy={175} rx={125} ry={45} fill="#475569" opacity={0.65} />
              <text x={600} y={182} textAnchor="middle" fill="#FDE68A" fontSize={22} fontWeight={900} fontFamily={IBM_ARABIC}>
                ؟ الهدف غير واضح ؟
              </text>
              <CartoonCharacter x={600} y={310} scale={1.05} role="pm" mood="worried" facing="right" holding="clipboard" />

              {/* Right Valley: Team B building a Helipad */}
              <rect x={920} y={245} width={160} height={130} fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={3} />
              <text x={1000} y={315} textAnchor="middle" fill={PMP_THEME.gold} fontSize={28} fontWeight={900} fontFamily={IBM_MONO}>
                H
              </text>
              <CartoonCharacter x={855} y={310} scale={1.0} role="dev" mood="focused" facing="right" holding="tablet" />
              <CartoonSpeechBubble x={855} y={145} w={195} text="لا، نبني مهبط طائرات!" color="#92400E" bg="#FEF3C7" />

              <text x={600} y={428} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                أولاً: أهداف غامضة تجعل كل قسم يعمل في وادٍ مختلف!
              </text>
            </g>
          )}

          {/* ================= ACT 2: IGNORING DOCTORS & PATIENTS BEHIND CLOSED GLASS ================= */}
          {act === 1 && (
            <g opacity={enter}>
              {/* Architect Room on Left (PM ignoring everyone with headphones) */}
              <rect x={110} y={115} width={450} height={260} rx={8} fill="#0F172A" stroke="#38BDF8" strokeWidth={3} />
              <rect x={165} y={155} width={180} height={110} rx={6} fill="#1E293B" stroke={PMP_THEME.gold} strokeWidth={2} />
              <text x={255} y={205} textAnchor="middle" fill={PMP_THEME.gold} fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC}>
                مخطط معزول (بلا استشارة)
              </text>
              <CartoonCharacter x={425} y={308} scale={1.05} role="pm" mood="happy" facing="left" holding="clipboard" />
              {/* Noise-canceling earmuffs */}
              <circle cx={402} cy={260} r={10} fill="#EF4444" />
              <circle cx={448} cy={260} r={10} fill="#EF4444" />

              {/* Outside Glass Window: Doctors & Patients waving desperately */}
              <CartoonCharacter x={765} y={310} scale={1.02} role="stakeholder" mood="angry" facing="left" shirtColor="#FFFFFF" />
              <CartoonCharacter x={925} y={310} scale={1.02} role="stakeholder" mood="worried" facing="left" />
              <CartoonSpeechBubble x={845} y={145} w={265} text="اسألونا قبل البناء! السرير لا يدخل!" color="#DC2626" bg="#FEF2F2" />

              <text x={600} y={428} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                ثانياً: تجاهل أصحاب المصلحة — تصمّم المستشفى دون سؤال الأطباء والمرضى!
              </text>
            </g>
          )}

          {/* ================= ACT 3: SCOPE CREEP OVERLOADING THE PROJECT CART ================= */}
          {act === 2 && (
            <g opacity={enter}>
              {/* Overloaded Project Cart */}
              <g transform="translate(480, 0)">
                <rect x={-120} y={275} width={240} height={68} rx={8} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.emerald} strokeWidth={3} />
                <text x={0} y={315} textAnchor="middle" fill="#FFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
                  النطاق الأصلي (100%)
                </text>
                <circle cx={-85} cy={358} r={16} fill="#475569" stroke="#CBD5E1" strokeWidth={3} />
                <circle cx={85} cy={358} r={16} fill="#475569" stroke="#CBD5E1" strokeWidth={3} />

                {/* Extra Unapproved Blocks Piling Up! */}
                <g transform={`translate(-45, ${interpolate(drop1, [0, 1], [80, 215])})`} opacity={drop1}>
                  <rect x={-70} y={0} width={140} height={48} rx={6} fill="#DC2626" stroke="#FCA5A5" strokeWidth={2} />
                  <text x={0} y={30} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
                    + جناح VIP مجاني!
                  </text>
                </g>
                <g transform={`translate(55, ${interpolate(drop2, [0, 1], [60, 165])})`} opacity={drop2}>
                  <rect x={-75} y={0} width={150} height={48} rx={6} fill="#D97706" stroke="#FEF08A" strokeWidth={2} />
                  <text x={0} y={30} textAnchor="middle" fill="#0F172A" fontSize={14} fontWeight={900} fontFamily={IBM_ARABIC}>
                    + تطبيق موبايل إضافي!
                  </text>
                </g>
                <g transform={`translate(-10, ${interpolate(drop3, [0, 1], [40, 115])})`} opacity={drop3}>
                  <rect x={-80} y={0} width={160} height={48} rx={6} fill="#7C3AED" stroke="#DDD6FE" strokeWidth={2} />
                  <text x={0} y={30} textAnchor="middle" fill="#FFF" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
                    + تعديل بدون اعتماد!
                  </text>
                </g>
              </g>

              <CartoonCharacter x={225} y={310} scale={1.0} role="worker" mood="worried" facing="right" />
              <CartoonCharacter x={925} y={310} scale={1.02} role="stakeholder" mood="happy" facing="left" holding="tablet" />
              <CartoonSpeechBubble x={925} y={145} w={215} text="ممكن تعديل بسيط كمان؟" color="#92400E" bg="#FEF3C7" />

              <text x={600} y={428} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                ثالثاً: زحف النطاق (Scope Creep) — إضافات أسبوعية بلا اعتماد تُغرق الفريق!
              </text>
            </g>
          )}

          {/* ================= ACT 4: UNSPOTTED RISK STRIKING PROJECT SUDDENLY ================= */}
          {act === 3 && (
            <g opacity={enter}>
              {/* Empty Risk Register on Left */}
              <rect x={120} y={135} width={220} height={150} rx={8} fill="#1E293B" stroke="#64748B" strokeWidth={2.5} strokeDasharray="6,4" />
              <text x={230} y={190} textAnchor="middle" fill="#94A3B8" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
                سجل المخاطر
              </text>
              <text x={230} y={230} textAnchor="middle" fill="#EF4444" fontSize={20} fontWeight={900} fontFamily={IBM_MONO}>
                (EMPTY - 0 RISKS!)
              </text>

              {/* Dark Storm Cloud + Sudden Lightning Bolt Striking Site */}
              <ellipse cx={730} cy={135} rx={120} ry={40} fill="#475569" />
              <polygon
                points="740,165 695,245 730,245 705,320 775,225 740,225"
                fill={PMP_THEME.gold}
                opacity={strike}
              />
              {/* Struck Project Building */}
              <rect x={630} y={265} width={190} height={110} fill="#7F1D1D" stroke="#EF4444" strokeWidth={3} />
              <text x={725} y={328} textAnchor="middle" fill="#FFF" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC}>
                توقف مفاجئ!
              </text>

              <CartoonCharacter x={965} y={310} scale={1.05} role="pm" mood="worried" facing="left" holding="clipboard" />
              <CartoonSpeechBubble x={965} y={145} w={195} text="لم نتوقع هذا الخطر!" color="#DC2626" bg="#FEF2F2" />

              <text x={600} y={428} textAnchor="middle" fill="#FCA5A5" fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                رابعاً: مخاطر لم تُرصد مبكراً فتضرب المشروع فجأة وقت التنفيذ!
              </text>
            </g>
          )}
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
