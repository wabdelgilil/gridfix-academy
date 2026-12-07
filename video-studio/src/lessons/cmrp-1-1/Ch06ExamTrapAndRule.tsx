import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

const MachinedMotor3D: React.FC<{ shaftDeg: number; highlightSensors: boolean }> = ({
  shaftDeg,
  highlightSensors,
}) => {
  return (
    <svg width="360" height="310" viewBox="0 0 360 310" style={{ direction: 'ltr' }}>
      <defs>
        <linearGradient id="motorBody" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="22%" stopColor="#1482DB" />
          <stop offset="72%" stopColor="#08467d" />
          <stop offset="100%" stopColor="#041e38" />
        </linearGradient>
        <linearGradient id="motorSteel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="45%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      {/* Contact Shadow */}
      <ellipse cx="178" cy="256" rx="125" ry="12" fill="rgba(15,23,42,0.18)" />

      {/* Mounting Feet */}
      <rect x="82" y="230" width="38" height="22" fill="url(#motorSteel)" stroke={EDITORIAL.ink} strokeWidth="1.5" />
      <rect x="218" y="230" width="38" height="22" fill="url(#motorSteel)" stroke={EDITORIAL.ink} strokeWidth="1.5" />

      {/* Fan Cowl (Left Rear) */}
      <path d="M 46 112 Q 30 112 30 165 Q 30 218 46 218 L 76 218 L 76 112 Z" fill="url(#motorSteel)" stroke={EDITORIAL.ink} strokeWidth="1.8" />

      {/* Main Ribbed Cast-Iron Motor Stator Housing */}
      <rect x="74" y="102" width="190" height="130" rx="8" fill="url(#motorBody)" stroke={EDITORIAL.ink} strokeWidth="2" />
      {/* Cooling Fins */}
      {[118, 134, 150, 166, 182, 198, 214].map((y) => (
        <line key={y} x1="82" y1={y} x2="256" y2={y} stroke="rgba(4,30,56,0.55)" strokeWidth="4" />
      ))}

      {/* Top Terminal Box */}
      <rect x="136" y="70" width="66" height="34" fill="url(#motorSteel)" stroke={EDITORIAL.ink} strokeWidth="1.8" />

      {/* Drive-End Bearing Shield & Rotating Shaft */}
      <rect x="264" y="114" width="24" height="106" fill="url(#motorSteel)" stroke={EDITORIAL.ink} strokeWidth="1.8" />
      <rect x="288" y="152" width="52" height="30" fill="url(#motorSteel)" stroke={EDITORIAL.ink} strokeWidth="1.8" />
      {/* Rotating Keyway Indicator */}
      <line
        x1="296"
        y1={167 + Math.sin((shaftDeg * Math.PI) / 180) * 10}
        x2="332"
        y2={167 + Math.sin((shaftDeg * Math.PI) / 180) * 10}
        stroke={EDITORIAL.ink}
        strokeWidth="3"
      />

      {/* 3 CBM Diagnostic Sensor Callouts */}
      {[
        { x: 274, y: 122, lx: 295, ly: 52, label: 'VIBRATION' },
        { x: 169, y: 74, lx: 169, ly: 28, label: 'CURRENT (MCSA)' },
        { x: 112, y: 106, lx: 58, ly: 52, label: 'THERMOGRAPHY' },
      ].map((s) => (
        <g key={s.label} opacity={highlightSensors ? 1 : 0.35}>
          <line x1={s.x} y1={s.y} x2={s.lx} y2={s.ly + 10} stroke={EDITORIAL.emerald} strokeWidth="2" strokeDasharray="4 3" />
          <circle cx={s.x} cy={s.y} r="6" fill={highlightSensors ? EDITORIAL.emerald : EDITORIAL.inkMuted} />
          <rect x={s.lx - 52} y={s.ly - 12} width="104" height="22" fill={highlightSensors ? EDITORIAL.emerald : EDITORIAL.surface} />
          <text x={s.lx} y={s.ly + 3} textAnchor="middle" fill={highlightSensors ? '#FFFFFF' : EDITORIAL.inkMuted} fontSize="11" fontFamily={IBM_MONO} fontWeight="700">
            {s.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

export const Ch06ExamTrapAndRule: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const act2Start = subBeats?.act2 ?? Math.floor(durationInFrames * 0.34);
  const activeAct = frame < act2Start ? 1 : 2;

  const act1S = spring({ frame, fps, config: SPRING_CRISP });
  const act2Local = Math.max(0, frame - act2Start);
  const act2S = spring({ frame: act2Local, fps, config: SPRING_CRISP });

  const revealAbs = subBeats?.reveal ?? act2Start + Math.floor((durationInFrames - act2Start) * 0.56);
  const revealLocal = Math.max(45, revealAbs - act2Start);
  const isRevealed = activeAct === 2 && act2Local >= revealLocal;
  const thinkPct = interpolate(act2Local, [15, revealLocal], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const options = [
    { key: 'A', text: 'عمرة شاملة سنوية لأن المحرك حرج وباهظ الثمن', correct: false },
    { key: 'B', text: 'تغيير المحامل كل 6 أشهر وفقاً لكتالوج المصنع فقط', correct: false },
    { key: 'C', text: 'المراقبة المشروطة بالحالة (اهتزازات + حرارة + تحليل تيار)', correct: true },
    { key: 'D', text: 'التشغيل حتى العطل لتقليل تكاليف الصيانة الوقائية', correct: false },
  ];

  return (
    <EditorialSheet
      courseCode="CMRP 1.1"
      chapterTitle="المعيار الهندسي الفاصل وفخ امتحان CMRP"
      figureCode={`FIG 1.4.${activeAct}`}
      sheetLabel="SHEET 06 / 07"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '26px 46px',
          gap: 20,
        }}
      >
        {/* Top 2-Act Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {[
            { num: '01', label: 'بوابة القرار الهندسي: فيزياء الفشل مقابل المعايير المضللة' },
            { num: '02', label: 'فخ امتحان CMRP الحقيقي: سيناريو المحرك الحرج M-202' },
          ].map((tab, i) => {
            const isNow = activeAct === i + 1;
            return (
              <div
                key={tab.num}
                style={{
                  borderTop: `${isNow ? 4 : 1.5}px solid ${isNow ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
                  paddingTop: 10,
                  opacity: isNow ? 1 : 0.45,
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                }}
              >
                <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                  {tab.num}
                </span>
                <span style={{ fontSize: 18, fontWeight: isNow ? 700 : 500 }}>{tab.label}</span>
              </div>
            );
          })}
        </div>

        {/* ACT 1: Full-Stage Engineering Decision Filter Diagram */}
        {activeAct === 1 && (
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: 34, opacity: act1S }}>
            {/* Rejected False Criteria Stack */}
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.redline }}>
                REJECTED CRITERIA // لا تحدد استراتيجية الصيانة
              </div>
              {[
                { title: 'سعر المعدة المرتفع', note: 'التكلفة العالية لا تعني أن المعدة تتقادم بالزمن!', delay: 15 },
                { title: 'حجم المعدة وسرعة الدوران', note: 'المعدات الدوارة المعقدة أغلب أعطالها عشوائية (89%).', delay: 45 },
                { title: 'توصية كتالوج المصنع وحده', note: 'الكتالوج عام ولا يعكس سياق تشغيل مصنعك الفعلي.', delay: 75 },
              ].map((item) => {
                const s = spring({ frame: Math.max(0, frame - item.delay), fps, config: SPRING_CRISP });
                return (
                  <div
                    key={item.title}
                    style={{
                      flex: 1,
                      backgroundColor: '#FFFFFF',
                      border: `1.5px solid ${EDITORIAL.redline}`,
                      borderRightWidth: 6,
                      padding: '20px 24px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      opacity: s,
                    }}
                  >
                    <div style={{ fontSize: 24, fontWeight: 700, color: EDITORIAL.redline }}>
                      ✕ {item.title}
                    </div>
                    <div style={{ fontSize: 19, color: EDITORIAL.inkMuted, marginTop: 6 }}>{item.note}</div>
                  </div>
                );
              })}
            </div>

            {/* Authoritative Physical Decision Gate */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `2px solid ${EDITORIAL.ink}`,
                padding: '34px 38px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.emerald }}>
                  THE SINGLE AUTHORITATIVE GATE // RCM FOUNDATION
                </div>
                <h2 style={{ margin: '10px 0 0', fontSize: 36, fontWeight: 700, lineHeight: 1.3 }}>
                  المعيار الهندسي الوحيد:
                  <br />
                  <span style={{ color: EDITORIAL.brandBlue }}>هل توجد نقطة تقادم واضحة ومؤكدة إحصائياً؟</span>
                </h2>
              </div>

              {/* Crisp Animated Decision Gate Flowchart SVG */}
              <svg width="100%" height="210" viewBox="0 0 640 210" style={{ direction: 'ltr' }}>
                {/* Top Input Stem */}
                <line x1="320" y1="6" x2="320" y2="38" stroke={EDITORIAL.ink} strokeWidth="2.5" />
                {/* Decision Diamond */}
                <polygon
                  points="320,38 430,98 320,158 210,98"
                  fill={EDITORIAL.paper}
                  stroke={EDITORIAL.brandBlue}
                  strokeWidth="2.5"
                />
                <text x="320" y="94" textAnchor="middle" fill={EDITORIAL.ink} fontSize="15" fontFamily={IBM_MONO} fontWeight="700">
                  WEAR-OUT AGE
                </text>
                <text x="320" y="114" textAnchor="middle" fill={EDITORIAL.brandBlue} fontSize="14" fontFamily={IBM_MONO} fontWeight="700">
                  PROVEN?
                </text>
                {/* Left Branch -> NO (CBM 89%) */}
                <polyline points="210,98 155,98 155,204" fill="none" stroke={EDITORIAL.emerald} strokeWidth="2.5" />
                <polygon points="155,206 148,192 162,192" fill={EDITORIAL.emerald} />
                <rect x="122" y="128" width="66" height="24" fill={EDITORIAL.emerald} />
                <text x="155" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                  NO 89%
                </text>
                {/* Right Branch -> YES (PM 11%) */}
                <polyline points="430,98 485,98 485,204" fill="none" stroke={EDITORIAL.brandBlue} strokeWidth="2.5" />
                <polygon points="485,206 478,192 492,192" fill={EDITORIAL.brandBlue} />
                <rect x="450" y="128" width="70" height="24" fill={EDITORIAL.brandBlue} />
                <text x="485" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                  YES 11%
                </text>
              </svg>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
                <div style={{ borderTop: `5px solid ${EDITORIAL.brandBlue}`, backgroundColor: EDITORIAL.paper, padding: '24px' }}>
                  <div style={{ fontFamily: IBM_MONO, fontSize: 22, fontWeight: 700, color: EDITORIAL.brandBlue }}>
                    YES → 11% (A, B, C)
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 700, marginTop: 10 }}>صيانة وقائية بالزمن</div>
                  <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 6 }}>
                    الاستبدال المجدول قبل عتبة التآكل مباشرة مجدٍ وفعّال.
                  </div>
                </div>

                <div style={{ borderTop: `5px solid ${EDITORIAL.emerald}`, backgroundColor: EDITORIAL.emeraldSoft, padding: '24px' }}>
                  <div style={{ fontFamily: IBM_MONO, fontSize: 22, fontWeight: 700, color: EDITORIAL.emerald }}>
                    NO → 89% (D, E, F)
                  </div>
                  <div style={{ fontSize: 23, fontWeight: 700, marginTop: 10 }}>مراقبة مشروطة بالحالة</div>
                  <div style={{ fontSize: 18, color: EDITORIAL.ink, marginTop: 6 }}>
                    لا تفك المعدة بالتقويم — راقب الاهتزاز والحرارة والزيت.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ACT 2: Full-Stage Split Exam Scenario + Tactile 3D Critical Motor */}
        {activeAct === 2 && (
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1.35fr 0.85fr', gap: 28, opacity: act2S }}>
            {/* Right Column (RTL): Compact High-Impact Question & Options */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `2px solid ${EDITORIAL.ink}`,
                padding: '26px 32px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 14,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: IBM_MONO,
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#FFFFFF',
                      backgroundColor: EDITORIAL.ink,
                      padding: '4px 12px',
                    }}
                  >
                    CMRP EXAM SCENARIO
                  </span>
                  <span style={{ fontSize: 17, fontWeight: 700, color: isRevealed ? EDITORIAL.emerald : EDITORIAL.redline }}>
                    {isRevealed ? '✓ الإجابة الصحيحة: C' : 'فكّر قبل الكشف — احذر الفخ (A)!'}
                  </span>
                </div>

                {!isRevealed && (
                  <div style={{ marginTop: 10, height: 6, width: '100%', backgroundColor: EDITORIAL.surface }}>
                    <div style={{ height: '100%', width: `${thinkPct}%`, backgroundColor: EDITORIAL.brandBlue }} />
                  </div>
                )}

                <div style={{ fontSize: 25, fontWeight: 700, marginTop: 14, lineHeight: 1.48 }}>
                  محرك كهربائي حرج تكلفته مرتفعة جداً، ولا يظهر في سجلاته التاريخية أي نقطة تقادم محددة. ما الاستراتيجية الهندسية الأنسب؟
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {options.map((opt) => {
                  const highlightCorrect = isRevealed && opt.correct;
                  const highlightWrong = isRevealed && !opt.correct;
                  return (
                    <div
                      key={opt.key}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 14,
                        padding: '13px 18px',
                        border: `${highlightCorrect ? 2.5 : 1.5}px solid ${
                          highlightCorrect ? EDITORIAL.emerald : EDITORIAL.rule
                        }`,
                        backgroundColor: highlightCorrect ? EDITORIAL.emeraldSoft : EDITORIAL.paper,
                        opacity: highlightWrong ? 0.42 : 1,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: IBM_MONO,
                          fontSize: 17,
                          fontWeight: 700,
                          width: 34,
                          height: 34,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: highlightCorrect ? EDITORIAL.emerald : EDITORIAL.ink,
                          color: '#FFFFFF',
                          flexShrink: 0,
                        }}
                      >
                        {opt.key}
                      </span>
                      <span style={{ fontSize: 20, fontWeight: highlightCorrect ? 700 : 500 }}>
                        {opt.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  borderRight: `4px solid ${isRevealed ? EDITORIAL.emerald : EDITORIAL.brandBlue}`,
                  backgroundColor: isRevealed ? EDITORIAL.emeraldSoft : EDITORIAL.surface,
                  padding: '12px 18px',
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {isRevealed
                  ? 'التعليل: غياب نقطة التقادم يجعل العمرة الزمنية (A/B) سبباً في وفيات الرضع (68%)، والحرجية ترفض (D) ← الحل الوحيد CBM.'
                  : 'تلميح: تذكر أن السعر والحرجية لا يخلقان نقطة تقادم غير موجودة فيزيائياً!'}
              </div>
            </div>

            {/* Left Column (RTL): Tactile 3D Critical Motor Asset Card */}
            <div
              style={{
                backgroundColor: EDITORIAL.surface,
                border: `1.5px solid ${EDITORIAL.rule}`,
                padding: '24px 26px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, direction: 'ltr' }}>
                <span style={{ color: EDITORIAL.brandBlue }}>MOTOR M-202</span>
                <span style={{ color: EDITORIAL.redline }}>CRITICALITY: HIGH</span>
              </div>

              <MachinedMotor3D shaftDeg={(frame * 7) % 360} highlightSensors={isRevealed} />

              <div
                style={{
                  width: '100%',
                  borderTop: `1.5px solid ${EDITORIAL.rule}`,
                  paddingTop: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                  fontSize: 17,
                  fontWeight: 700,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: EDITORIAL.inkMuted }}>القدرة الاسمية:</span>
                  <span style={{ fontFamily: IBM_MONO }}>450 kW / 6.6 kV</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: EDITORIAL.inkMuted }}>نقطة التقادم:</span>
                  <span style={{ color: EDITORIAL.redline }}>غير محددة (عشوائي)</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </EditorialSheet>
  );
};
