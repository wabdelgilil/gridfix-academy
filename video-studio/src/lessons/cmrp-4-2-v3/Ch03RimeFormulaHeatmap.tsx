import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { CHEMICAL_PLANT_TICKETS, LESSON_COPY, RIME_TIERS } from './copy';

function tierColor(score: number): { fill: string; text: string; key: 'P1' | 'P2' | 'P3' | 'P4' } {
  if (score >= 75) return { fill: '#BE123C', text: '#FFFFFF', key: 'P1' };
  if (score >= 50) return { fill: '#D97706', text: '#FFFFFF', key: 'P2' };
  if (score >= 25) return { fill: '#0284C7', text: '#FFFFFF', key: 'P3' };
  return { fill: '#CBD5E1', text: '#1E293B', key: 'P4' };
}

const ECR_STEPS = [
  { range: '9 – 10', ar: 'معدة خانقة بلا بديل (توقف المصنع)', en: 'Single-point bottleneck asset', color: '#BE123C' },
  { range: '7 – 8', ar: 'أصل إنتاجي رئيسي (فئة A)', en: 'Primary production asset (Class A)', color: '#D97706' },
  { range: '4 – 6', ar: 'أنظمة مساندة ومرافق فرعية', en: 'Auxiliary & support systems', color: '#0284C7' },
  { range: '1 – 3', ar: 'مرافق مكتبية ومناطق تجميلية', en: 'Office & cosmetic facilities', color: '#64748B' },
];

const WCR_STEPS = [
  { range: '10', ar: 'خطر سلامة أو بيئة داهم', en: 'Imminent safety / env hazard', color: '#BE123C' },
  { range: '9', ar: 'توقف إنتاجي وشيك وحتمي', en: 'Imminent production halt', color: '#E11D48' },
  { range: '8', ar: 'صيانة وقائية وتنبؤية (PM / PdM)', en: 'Preventive / Predictive (PM/PdM)', color: '#D97706' },
  { range: '6', ar: 'صيانة تصحيحية مخططة', en: 'Planned corrective repair', color: '#0284C7' },
  { range: '1 – 4', ar: 'تحسينات (4) ودهان وتجميل (1–3)', en: 'Improvements (4) & cosmetic (1–3)', color: '#64748B' },
];

export const Ch03RimeFormulaHeatmap: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const ecrBeat = resolveBeat(subBeats, 'ecrSide', durationInFrames, 0.09);
  const fanTrapBeat = resolveBeat(subBeats, 'fanTrap', durationInFrames, 0.21);
  const wcrBeat = resolveBeat(subBeats, 'wcrSide', durationInFrames, 0.31);
  const heatmapBeat = resolveBeat(subBeats, 'heatmapShow', durationInFrames, 0.44);
  const tiersBeat = resolveBeat(subBeats, 'tiersHighlight', durationInFrames, 0.57);
  const caseBeat = resolveBeat(subBeats, 'caseTickets', durationInFrames, 0.70);

  const isHeatmapAct = frame >= heatmapBeat;
  const fanSpin = (frame * 8) % 360;

  // Sequential highlight of the 4 tiers during tiersHighlight window
  const tierIndex =
    frame >= tiersBeat && frame < caseBeat
      ? Math.min(3, Math.floor(((frame - tiersBeat) / Math.max(1, caseBeat - tiersBeat)) * 4))
      : -1;
  const tierKeys: ('P1' | 'P2' | 'P3' | 'P4')[] = ['P1', 'P2', 'P3', 'P4'];

  // Sequential reveal of the 5 Chemical Plant tickets during caseTickets window
  const caseSpan = Math.max(1, durationInFrames - caseBeat);
  const visibleTickets =
    frame >= caseBeat
      ? Math.min(5, Math.floor(((frame - caseBeat) / caseSpan) * 5.6) + 1)
      : 0;
  const activeTicketIdx = visibleTickets > 0 ? visibleTickets - 1 : -1;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch03Title}
      figureCode="FIG 4.2.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="RIME = ECR × WCR • 10×10 MATRIX & PLANT CASE"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: fanTrapBeat + 30, scale: 1.03, x: 18, y: -18 },
          { frame: heatmapBeat - 15, scale: 1.0, x: 0, y: 0 },
          { frame: heatmapBeat + 20, scale: 1.0, x: 0, y: 0 },
          { frame: tiersBeat + 60, scale: 1.025, x: 24, y: 0 },
          { frame: caseBeat + 120, scale: 1.02, x: -12, y: 4 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 24px 18px' }}>
          {!isHeatmapAct ? (
            /* ================= ACT A: EQUATION ANATOMY + SERVER FAN TRAP ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              {/* Giant Equation Header Banner */}
              <rect x={44} y={18} width={1712} height={122} rx={16} fill="#0F172A" stroke="#1482DB" strokeWidth={2.5} />
              <text x={900} y={76} textAnchor="middle" fill="#FFFFFF" fontSize={48} fontWeight={800} fontFamily={IBM_MONO}>
                <tspan fill="#38BDF8">RIME</tspan>
                <tspan fill="#94A3B8"> = </tspan>
                <tspan fill="#FB7185">ECR (1–10)</tspan>
                <tspan fill="#94A3B8"> × </tspan>
                <tspan fill="#FBBF24">WCR (1–10)</tspan>
                <tspan fill="#94A3B8">  →  </tspan>
                <tspan fill="#34D399">[1 .. 100]</tspan>
              </text>
              <SvgBiText lang={lang} x={900} y={120} textAnchor="middle" fill="#CBD5E1" fontSize={22} fontWeight={600}>
                {lang === 'ar'
                  ? 'بُعدان مستقلان تماماً: حرجية الأصل (ثابتة نسبياً) × فئة العمل (متغيرة مع كل تذكرة)'
                  : 'Two independent dimensions: Asset Criticality (stable) × Work Class (dynamic per ticket)'}
              </SvgBiText>

              {/* RIGHT PANEL (ECR — Asset Criticality) */}
              <g opacity={beatSpring(frame, ecrBeat, fps)}>
                <rect x={922} y={168} width={834} height={474} rx={16} fill="#FFFFFF" stroke="#BE123C" strokeWidth={2.5} />
                <rect x={922} y={168} width={834} height={64} rx={14} fill="#BE123C" />
                <SvgBiText lang={lang} x={1726} y={209} textAnchor="end" fill="#FFFFFF" fontSize={25} fontWeight={800}>
                  {lang === 'ar' ? '1. حرجية المعدة (ECR) — ثابتة نسبياً ومراجعة سنوية' : '1. Equipment Criticality (ECR) — Stable / Annual Review'}
                </SvgBiText>

                {ECR_STEPS.map((st, i) => {
                  const p = beatSpring(frame, ecrBeat + 24 + i * 24, fps);
                  const rowY = 256 + i * 92;
                  return (
                    <g key={st.range} opacity={p} transform={`translate(950, ${rowY})`}>
                      <rect x={0} y={0} width={778} height={74} rx={10} fill="#F8FAFC" stroke={st.color} strokeWidth={2} />
                      <rect x={12} y={12} width={118} height={50} rx={8} fill={st.color} />
                      <text x={71} y={45} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                        {st.range}
                      </text>
                      <SvgBiText lang={lang} x={754} y={46} textAnchor="end" fill="#0F172A" fontSize={23} fontWeight={800}>
                        {lang === 'ar' ? st.ar : st.en}
                      </SvgBiText>
                    </g>
                  );
                })}
              </g>

              {/* LEFT PANEL (WCR — Work Class Rating) */}
              <g opacity={beatSpring(frame, wcrBeat, fps)}>
                <rect x={44} y={168} width={834} height={474} rx={16} fill="#FFFFFF" stroke="#D97706" strokeWidth={2.5} />
                <rect x={44} y={168} width={834} height={64} rx={14} fill="#D97706" />
                <SvgBiText lang={lang} x={848} y={209} textAnchor="end" fill="#FFFFFF" fontSize={25} fontWeight={800}>
                  {lang === 'ar' ? '2. فئة العمل (WCR) — متغيرة حسب كل تذكرة' : '2. Work Class Rating (WCR) — Dynamic Per Ticket'}
                </SvgBiText>

                {WCR_STEPS.map((st, i) => {
                  const p = beatSpring(frame, wcrBeat + 24 + i * 22, fps);
                  const rowY = 250 + i * 74;
                  return (
                    <g key={st.range} opacity={p} transform={`translate(72, ${rowY})`}>
                      <rect x={0} y={0} width={778} height={62} rx={10} fill="#FFFBEB" stroke={st.color} strokeWidth={1.8} />
                      <rect x={10} y={10} width={104} height={42} rx={8} fill={st.color} />
                      <text x={62} y={38} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                        {st.range}
                      </text>
                      <SvgBiText lang={lang} x={754} y={39} textAnchor="end" fill="#0F172A" fontSize={22} fontWeight={800}>
                        {lang === 'ar' ? st.ar : st.en}
                      </SvgBiText>
                    </g>
                  );
                })}
              </g>

              {/* BOTTOM TRAP CALLOUT WITH VECTOR SERVER RACK + EXHAUST FAN */}
              <g opacity={beatSpring(frame, fanTrapBeat, fps)} transform="translate(44, 668)">
                <rect x={0} y={0} width={1712} height={184} rx={16} fill="#FFF1F2" stroke="#BE123C" strokeWidth={3} />

                {/* Server Rack + Rotating Small Exhaust Fan Vector */}
                <g transform="translate(150, 92)">
                  {/* Server rack */}
                  <rect x={-110} y={-68} width={96} height={136} rx={8} fill="#0F172A" stroke="#38BDF8" strokeWidth={2} />
                  {[-44, -14, 16, 46].map((sy) => (
                    <g key={sy}>
                      <rect x={-96} y={sy} width={68} height={16} rx={3} fill="#1E293B" />
                      <circle cx={-84} cy={sy + 8} r={3.5} fill="#10B981" />
                      <circle cx={-72} cy={sy + 8} r={3.5} fill="#38BDF8" />
                    </g>
                  ))}
                  {/* Exhaust Fan Casing */}
                  <circle cx={68} cy={0} r={54} fill="#334155" stroke="#BE123C" strokeWidth={4} />
                  <circle cx={68} cy={0} r={42} fill="#0F172A" />
                  <g transform={`translate(68, 0) rotate(${fanSpin})`}>
                    {[0, 90, 180, 270].map((deg) => (
                      <ellipse key={deg} cx={0} cy={-20} rx={10} ry={18} fill="#F87171" transform={`rotate(${deg})`} />
                    ))}
                    <circle cx={0} cy={0} r={8} fill="#E2E8F0" />
                  </g>
                  {/* Price vs ECR comparison tag */}
                  <rect x={144} y={-52} width={144} height={44} rx={8} fill="#FFFFFF" stroke="#64748B" strokeWidth={2} />
                  <text x={216} y={-24} textAnchor="middle" fill="#475569" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                    COST: $200
                  </text>
                  <rect x={144} y={8} width={144} height={44} rx={8} fill="#BE123C" />
                  <text x={216} y={37} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                    ECR = 8–9 !
                  </text>
                </g>

                <rect x={1428} y={24} width={250} height={42} rx={8} fill="#BE123C" />
                <SvgBiText lang={lang} x={1553} y={52} textAnchor="middle" fill="#FFFFFF" fontSize={20} fontWeight={800}>
                  {lang === 'ar' ? 'فخ امتحان CMRP' : 'CMRP EXAM TRAP'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1678} y={108} textAnchor="end" fill="#9F1239" fontSize={28} fontWeight={800}>
                  {lang === 'ar'
                    ? 'الحرجية (ECR) تُقاس دائماً بعواقب الفشل... لا بثمن الشراء ولا بحجم المعدة!'
                    : 'Criticality (ECR) is measured by failure consequence — NEVER purchase price or size!'}
                </SvgBiText>
                <SvgBiText lang={lang} x={1678} y={148} textAnchor="end" fill="#475569" fontSize={22} fontWeight={600}>
                  {lang === 'ar'
                    ? 'مروحة عادم صغيرة بـ 200 دولار في غرفة الخوادم توقف شبكة الإنتاج والفوترة بأكملها إذا تعطّلت.'
                    : 'A $200 server-room exhaust fan halts the entire plant network and billing if it fails.'}
                </SvgBiText>
              </g>
            </svg>
          ) : (
            /* ================= ACT B: LIVE 10×10 RIME HEATMAP + 5 CHEMICAL PLANT TICKETS ================= */
            <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              {/* LEFT SIDE: 10×10 HEATMAP MATRIX */}
              <rect x={24} y={18} width={852} height={840} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
              <text x={450} y={58} textAnchor="middle" fill="#0F172A" fontSize={23} fontWeight={800} fontFamily={IBM_MONO}>
                10 × 10 RIME HEATMAP (ECR × WCR)
              </text>

              {/* Axis Labels */}
              <text x={465} y={818} textAnchor="middle" fill="#D97706" fontSize={20} fontWeight={800} fontFamily={IBM_MONO}>
                WCR — WORK CLASS RATING (1 → 10)
              </text>
              <text
                x={58}
                y={435}
                textAnchor="middle"
                fill="#BE123C"
                fontSize={20}
                fontWeight={800}
                fontFamily={IBM_MONO}
                transform="rotate(-90 58 435)"
              >
                ECR — ASSET CRITICALITY (1 → 10)
              </text>

              {/* 10×10 Cells */}
              {Array.from({ length: 10 }, (_, rowIdx) => {
                const ecr = 10 - rowIdx; // Top row = 10, bottom row = 1
                const cy = 88 + rowIdx * 66;
                return (
                  <g key={ecr}>
                    <text x={106} y={cy + 40} textAnchor="end" fill="#475569" fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
                      {ecr}
                    </text>
                    {Array.from({ length: 10 }, (_, colIdx) => {
                      const wcr = colIdx + 1;
                      const cx = 122 + colIdx * 71;
                      const score = ecr * wcr;
                      const style = tierColor(score);
                      const isDimmedByTier = tierIndex !== -1 && style.key !== tierKeys[tierIndex];

                      const matchedTicketIdx = CHEMICAL_PLANT_TICKETS.findIndex(
                        (tk, idx) => idx < visibleTickets && tk.ecr === ecr && tk.wcr === wcr,
                      );
                      const isActiveTarget = matchedTicketIdx === activeTicketIdx && activeTicketIdx !== -1;

                      return (
                        <g key={`${ecr}-${wcr}`}>
                          <rect
                            x={cx}
                            y={cy}
                            width={65}
                            height={60}
                            rx={7}
                            fill={style.fill}
                            opacity={isDimmedByTier ? 0.16 : matchedTicketIdx !== -1 ? 1 : 0.88}
                            stroke={isActiveTarget ? '#0F172A' : matchedTicketIdx !== -1 ? '#FFFFFF' : 'none'}
                            strokeWidth={isActiveTarget ? 4.5 : matchedTicketIdx !== -1 ? 3 : 0}
                          />
                          <text
                            x={cx + 32.5}
                            y={cy + 37}
                            textAnchor="middle"
                            fill={style.text}
                            fontSize={score === 100 ? 18 : 20}
                            fontWeight={800}
                            fontFamily={IBM_MONO}
                            opacity={isDimmedByTier ? 0.25 : 1}
                          >
                            {score}
                          </text>
                          {/* Pulsing target reticle on active chemical plant ticket */}
                          {isActiveTarget && (
                            <rect
                              x={cx - 4}
                              y={cy - 4}
                              width={73}
                              height={68}
                              rx={10}
                              fill="none"
                              stroke="#FACC15"
                              strokeWidth={4}
                            />
                          )}
                        </g>
                      );
                    })}
                  </g>
                );
              })}

              {/* Bottom WCR Column Numbers */}
              {Array.from({ length: 10 }, (_, colIdx) => (
                <text
                  key={colIdx}
                  x={154.5 + colIdx * 71}
                  y={776}
                  textAnchor="middle"
                  fill="#475569"
                  fontSize={18}
                  fontWeight={800}
                  fontFamily={IBM_MONO}
                >
                  {colIdx + 1}
                </text>
              ))}

              {/* RIGHT SIDE: 4 PRIORITY TIERS + 5 WORKED CHEMICAL PLANT TICKETS */}
              <g transform="translate(904, 18)">
                {/* 4 Tier Legend Strip */}
                <rect x={0} y={0} width={872} height={214} rx={16} fill="#0F172A" />
                <SvgBiText lang={lang} x={844} y={38} textAnchor="end" fill="#F8FAFC" fontSize={22} fontWeight={800}>
                  {lang === 'ar' ? 'فئات الأولوية الأربع القياسية (مع ملاحظة عتبة 72 الكلاسيكية)' : 'Four Standard Priority Tiers (Classic ref ≥72)'}
                </SvgBiText>
                {RIME_TIERS.map((tier, idx) => {
                  const col = idx % 2;
                  const row = Math.floor(idx / 2);
                  const tx = col === 0 ? 446 : 22;
                  const ty = 56 + row * 72;
                  const isSpotlit = tierIndex === idx;
                  return (
                    <g key={tier.key} transform={`translate(${tx}, ${ty})`}>
                      <rect
                        x={0}
                        y={0}
                        width={404}
                        height={60}
                        rx={10}
                        fill={isSpotlit ? tier.color : '#1E293B'}
                        stroke={tier.color}
                        strokeWidth={isSpotlit ? 3 : 1.5}
                      />
                      <rect x={10} y={10} width={116} height={40} rx={7} fill={isSpotlit ? '#0F172A' : tier.color} />
                      <text x={68} y={36} textAnchor="middle" fill="#FFFFFF" fontSize={17} fontWeight={800} fontFamily={IBM_MONO}>
                        {`${tier.key}: ${tier.range}`}
                      </text>
                      <SvgBiText lang={lang} x={392} y={36} textAnchor="end" fill="#F8FAFC" fontSize={14.5} fontWeight={700}>
                        {t(lang, tier.note)}
                      </SvgBiText>
                    </g>
                  );
                })}

                {/* Chemical Plant 5-Ticket Worked Case */}
                <rect x={0} y={234} width={872} height={606} rx={16} fill="#FFFFFF" stroke={EDITORIAL.rule} strokeWidth={2} />
                <rect x={0} y={234} width={872} height={58} rx={14} fill="#E6E2D8" />
                <SvgBiText lang={lang} x={844} y={271} textAnchor="end" fill="#0F172A" fontSize={23} fontWeight={800}>
                  {lang === 'ar' ? 'تطبيق حي: 5 تذاكر حقيقية من مصنع كيميائي' : 'Worked Case: 5 Real Chemical Plant Tickets'}
                </SvgBiText>
                <text x={26} y={270} fill="#1482DB" fontSize={16} fontWeight={800} fontFamily={IBM_MONO}>
                  WORKED PLANT CASE
                </text>

                {CHEMICAL_PLANT_TICKETS.map((tk, idx) => {
                  const isShown = idx < visibleTickets;
                  const isCurrent = idx === activeTicketIdx;
                  const ry = 310 + idx * 102;
                  const ticketStart = caseBeat + Math.round((idx / 5.6) * caseSpan);
                  const p = isShown ? beatSpring(frame, ticketStart, fps) : 0;

                  return (
                    <g
                      key={tk.code}
                      opacity={isShown ? Math.max(0.25, p) : 0.14}
                      transform={`translate(22, ${ry})`}
                    >
                      <rect
                        x={0}
                        y={0}
                        width={828}
                        height={88}
                        rx={12}
                        fill={isCurrent ? '#FEFCE8' : '#F8FAFC'}
                        stroke={isCurrent ? '#0F172A' : tk.color}
                        strokeWidth={isCurrent ? 3.5 : 1.8}
                      />
                      {/* Score badge */}
                      <rect x={14} y={14} width={116} height={60} rx={8} fill={tk.color} />
                      <text x={72} y={40} textAnchor="middle" fill="#FFFFFF" fontSize={24} fontWeight={800} fontFamily={IBM_MONO}>
                        {tk.score}
                      </text>
                      <text x={72} y={62} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={700} fontFamily={IBM_MONO}>
                        {`${tk.ecr} × ${tk.wcr} • ${tk.tier}`}
                      </text>

                      {/* Asset Tag */}
                      <rect x={144} y={16} width={120} height={28} rx={6} fill="#0F172A" />
                      <text x={204} y={35} textAnchor="middle" fill="#38BDF8" fontSize={14} fontWeight={800} fontFamily={IBM_MONO}>
                        {tk.code}
                      </text>

                      {/* Arabic Title & Decision */}
                      <SvgBiText lang={lang} x={808} y={39} textAnchor="end" fill="#0F172A" fontSize={21} fontWeight={800}>
                        {t(lang, tk.label)}
                      </SvgBiText>
                      <SvgBiText lang={lang} x={808} y={71} textAnchor="end" fill={tk.color} fontSize={18} fontWeight={700}>
                        {t(lang, tk.action)}
                      </SvgBiText>
                    </g>
                  );
                })}
              </g>
            </svg>
          )}
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
