import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

interface TechStage {
  key: string;
  nameAr: string;
  nameEn: string;
  cost: string;
  costPct: number;
  leadTime: string;
  color: string;
  pointX: number;
  pointY: number;
  detail: string;
}

const TECH_STAGES: TechStage[] = [
  {
    key: 'ultrasound',
    nameAr: 'الموجات فوق الصوتية',
    nameEn: 'ULTRASOUND',
    cost: '1x',
    costPct: 6,
    leadTime: 'شهور إلى أسابيع',
    color: EDITORIAL.emerald,
    pointX: 280,
    pointY: 105,
    detail: 'أول إنذار مبكر يرصد الاحتكاك المجهري وعيوب التزييت — تزييت مضبوط بتكلفة الأساس.',
  },
  {
    key: 'vibration',
    nameAr: 'تحليل الاهتزازات',
    nameEn: 'VIBRATION ANALYSIS',
    cost: '2–3x',
    costPct: 14,
    leadTime: 'أسابيع إلى شهور',
    color: EDITORIAL.brandBlue,
    pointX: 390,
    pointY: 132,
    detail: 'المعيار الذهبي للآلات الدوارة: يكشف عدم المحاذاة والاتزان وعيوب المحامل دون تلف العمود.',
  },
  {
    key: 'oil',
    nameAr: 'تحليل الزيوت والبرادة',
    nameEn: 'OIL & WEAR DEBRIS',
    cost: '5x',
    costPct: 24,
    leadTime: 'أسابيع إلى أيام',
    color: EDITORIAL.brandBlue,
    pointX: 495,
    pointY: 178,
    detail: 'يفحص اللزوجة والجسيمات المعدنية ويكشف تآكل أسنان التروس قبل تفاقم الاهتزاز.',
  },
  {
    key: 'thermography',
    nameAr: 'التصوير الحراري',
    nameEn: 'THERMOGRAPHY',
    cost: '10x',
    costPct: 40,
    leadTime: 'أيام إلى ساعات',
    color: EDITORIAL.amber,
    pointX: 595,
    pointY: 242,
    detail: 'يرصد النقاط الساخنة (+15°C إلى +30°C) من الاحتكاك المتقدم مع خطر تلف العمود أو العزل.',
  },
  {
    key: 'senses',
    nameAr: 'الحواس البشرية والضجيج',
    nameEn: 'AUDIBLE NOISE / HEAT',
    cost: '25–40x',
    costPct: 68,
    leadTime: 'ساعات إلى دقائق',
    color: EDITORIAL.redline,
    pointX: 690,
    pointY: 320,
    detail: 'صوت عالٍ وحرارة ملموسة ودخان — آخر إنذار قبل الانهيار مع خطر سلامة وشيك.',
  },
  {
    key: 'pointF',
    nameAr: 'النقطة F — الانهيار الكامل',
    nameEn: 'FUNCTIONAL COLLAPSE',
    cost: '40–100x',
    costPct: 100,
    leadTime: 'صفر مهلة — توقف فوري',
    color: '#991B1B',
    pointX: 775,
    pointY: 392,
    detail: 'تدمير المعدة وتوقف خط الإنتاج مع غرامات التأخير وتكاليف الإصلاح الطارئ المضاعفة.',
  },
];

export const Ch04TechHierarchy: React.FC<{ subBeats?: Record<string, number> }> = ({ subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fallbackStep = Math.floor(durationInFrames / TECH_STAGES.length);
  const starts = TECH_STAGES.map((st, idx) =>
    idx === 0 ? 0 : (subBeats?.[st.key] ?? idx * fallbackStep),
  );

  let activeIdx = 0;
  for (let i = 0; i < starts.length; i++) {
    if (frame >= starts[i]) activeIdx = i;
  }
  const localFrame = Math.max(0, frame - starts[activeIdx]);
  const stage = TECH_STAGES[activeIdx];
  const cardS = spring({ frame: localFrame, fps, config: SPRING_CRISP });

  return (
    <EditorialSheet
      courseCode="CMRP 1.2"
      chapterTitle="التسلسل الهرمي لتقنيات الكشف ومضاعف التكلفة (1x → 100x)"
      figureCode={`FIG 2.3.${activeIdx + 1}`}
      sheetLabel="SHEET 04 / 07"
      referenceNote="DETECTION HIERARCHY & COST ESCALATION"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '26px 44px',
          gap: 18,
        }}
      >
        <div style={{ flex: 1, display: 'flex', gap: 32, minHeight: 0 }}>
          {/* Right Column (RTL): Active Stage Spotlight + Cost Multiplier Bar */}
          <div
            style={{
              width: '43%',
              borderLeft: `1.5px solid ${EDITORIAL.rule}`,
              paddingLeft: 30,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: cardS,
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: stage.color }}>
                STAGE 0{activeIdx + 1} // {stage.nameEn}
              </div>
              <h2 style={{ margin: '8px 0 0', fontSize: 40, fontWeight: 700 }}>{stage.nameAr}</h2>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 16 }}>
                <span style={{ fontFamily: IBM_MONO, fontSize: 78, fontWeight: 700, color: stage.color, lineHeight: 0.95 }}>
                  {stage.cost}
                </span>
                <span style={{ fontSize: 20, fontWeight: 700, color: EDITORIAL.inkMuted }}>
                  مضاعف التكلفة
                </span>
              </div>

              <div style={{ marginTop: 14, height: 16, width: '100%', backgroundColor: EDITORIAL.surface }}>
                <div
                  style={{
                    height: '100%',
                    width: `${interpolate(cardS, [0, 1], [0, stage.costPct])}%`,
                    backgroundColor: stage.color,
                  }}
                />
              </div>

              <p style={{ marginTop: 22, fontSize: 22, lineHeight: 1.6, color: EDITORIAL.ink }}>
                {stage.detail}
              </p>
            </div>

            <div
              style={{
                borderRight: `4px solid ${stage.color}`,
                backgroundColor: EDITORIAL.surface,
                padding: '14px 18px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 20,
                fontWeight: 700,
              }}
            >
              <span style={{ color: EDITORIAL.inkMuted }}>المهلة الزمنية المتاحة:</span>
              <span style={{ color: stage.color }}>{stage.leadTime}</span>
            </div>
          </div>

          {/* Left Column (RTL): Live Moving Marker Down the P-F Curve */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${EDITORIAL.rule}`,
              padding: '20px 26px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 860 450" style={{ direction: 'ltr' }}>
              <line x1="75" y1="405" x2="825" y2="405" stroke={EDITORIAL.ink} strokeWidth="2.5" />
              <line x1="75" y1="405" x2="75" y2="35" stroke={EDITORIAL.ink} strokeWidth="2.5" />

              <path
                d="M 85 95 L 250 95 C 430 98, 610 185, 785 398"
                fill="none"
                stroke={EDITORIAL.ink}
                strokeWidth="5"
              />

              {/* All 6 Tech Nodes Along the Curve */}
              {TECH_STAGES.map((st, idx) => {
                const isNow = idx === activeIdx;
                const isPast = idx < activeIdx;
                return (
                  <g key={st.key} opacity={isNow ? 1 : isPast ? 0.65 : 0.25}>
                    <circle
                      cx={st.pointX}
                      cy={st.pointY}
                      r={isNow ? 13 : 8}
                      fill={st.color}
                      stroke="#FFFFFF"
                      strokeWidth="3"
                    />
                    {isNow && (
                      <g>
                        <line x1={st.pointX} y1={st.pointY} x2={st.pointX} y2="405" stroke={st.color} strokeWidth="2" strokeDasharray="5 5" />
                        <rect x={Math.min(620, st.pointX - 65)} y={Math.max(40, st.pointY - 58)} width="170" height="36" fill={st.color} />
                        <text
                          x={Math.min(620, st.pointX - 65) + 85}
                          y={Math.max(40, st.pointY - 58) + 24}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="16"
                          fontFamily={IBM_MONO}
                          fontWeight="700"
                        >
                          {st.nameEn.split(' ')[0]} ({st.cost})
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              <text x="450" y="440" textAnchor="middle" fill={EDITORIAL.inkMuted} fontSize="16" fontFamily={IBM_MONO} fontWeight="700">
                TIME TO FAILURE (LATER DETECTION = EXPONENTIAL COST) →
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom 6-Stage Index Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 }}>
          {TECH_STAGES.map((st, idx) => {
            const isNow = idx === activeIdx;
            return (
              <div
                key={st.key}
                style={{
                  border: `${isNow ? 2.5 : 1}px solid ${isNow ? st.color : EDITORIAL.rule}`,
                  backgroundColor: isNow ? '#FFFFFF' : EDITORIAL.surface,
                  padding: '10px 12px',
                  opacity: isNow ? 1 : idx < activeIdx ? 0.72 : 0.42,
                }}
              >
                <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: st.color }}>
                  {st.cost}
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>{st.nameAr}</div>
              </div>
            );
          })}
        </div>
      </div>
    </EditorialSheet>
  );
};
