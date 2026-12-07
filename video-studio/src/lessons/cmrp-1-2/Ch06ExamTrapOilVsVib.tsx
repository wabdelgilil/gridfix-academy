import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch06ExamTrapOilVsVib: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const revealFrame = subBeats?.reveal ?? Math.floor(durationInFrames * 0.56);
  const isRevealed = frame >= revealFrame;
  const thinkPct = interpolate(frame, [20, revealFrame], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardS = spring({ frame, fps, config: SPRING_CRISP });

  const options = [
    { key: 'A', text: 'تجاهل تقرير الزيت لأن جهاز الاهتزازات هو الأدق دائماً', correct: false },
    { key: 'B', text: 'إعادة معايرة حساس الاهتزاز والانتظار للدورة القادمة', correct: false },
    { key: 'C', text: 'اعتبار التقرير إنذاراً مبكراً عند النقطة P وطلب القطع لجدولة الإصلاح', correct: true },
    { key: 'D', text: 'إيقاف المصنع فوراً وفك صندوق التروس في نفس الليلة', correct: false },
  ];

  return (
    <EditorialSheet
      courseCode="CMRP 1.2"
      chapterTitle="الفاصل الصافي وفخ امتحان CMRP: تحليل الزيت مقابل الاهتزاز"
      figureCode="FIG 2.4"
      sheetLabel="SHEET 06 / 07"
      referenceNote="NET P-F INTERVAL • EXAM SCENARIO"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.85fr',
          gap: 28,
          padding: '28px 46px',
          opacity: cardS,
        }}
      >
        {/* Right Column (RTL): Exam Question */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.ink}`,
            padding: '28px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: '#FFFFFF', backgroundColor: EDITORIAL.ink, padding: '4px 12px' }}>
                CMRP EXAM SCENARIO // OIL vs VIBRATION
              </span>
              <span style={{ fontSize: 17, fontWeight: 700, color: isRevealed ? EDITORIAL.emerald : EDITORIAL.redline }}>
                {isRevealed ? '✓ الإجابة الصحيحة: C' : 'فكّر قبل الكشف!'}
              </span>
            </div>

            {!isRevealed && (
              <div style={{ marginTop: 12, height: 6, width: '100%', backgroundColor: EDITORIAL.surface }}>
                <div style={{ height: '100%', width: `${thinkPct}%`, backgroundColor: EDITORIAL.brandBlue }} />
              </div>
            )}

            <div style={{ fontSize: 26, fontWeight: 700, marginTop: 16, lineHeight: 1.5 }}>
              أظهر تقرير تحليل الزيت لصندوق تروس كبير وجود برادة حديد غير طبيعية، بينما قراءات الاهتزازات ما زالت طبيعية تماماً. ما التصرف الهندسي الصحيح؟
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {options.map((opt) => {
              const ok = isRevealed && opt.correct;
              const wrong = isRevealed && !opt.correct;
              return (
                <div
                  key={opt.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '14px 18px',
                    border: `${ok ? 2.5 : 1.5}px solid ${ok ? EDITORIAL.emerald : EDITORIAL.rule}`,
                    backgroundColor: ok ? EDITORIAL.emeraldSoft : EDITORIAL.paper,
                    opacity: wrong ? 0.42 : 1,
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
                      backgroundColor: ok ? EDITORIAL.emerald : EDITORIAL.ink,
                      color: '#FFFFFF',
                      flexShrink: 0,
                    }}
                  >
                    {opt.key}
                  </span>
                  <span style={{ fontSize: 20, fontWeight: ok ? 700 : 500 }}>{opt.text}</span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              borderRight: `4px solid ${isRevealed ? EDITORIAL.emerald : EDITORIAL.brandBlue}`,
              backgroundColor: isRevealed ? EDITORIAL.emeraldSoft : EDITORIAL.surface,
              padding: '14px 18px',
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            {isRevealed
              ? 'الفيزياء: في صناديق التروس الكبيرة، تنفصل البرادة المجهرية في الزيت قبل أن يتشوه سطح السن بما يكفي لإثارة طيف الاهتزاز!'
              : 'تلميح: تذكر ترتيب ظهور الأعراض الفيزيائية داخل صناديق التروس الكبيرة.'}
          </div>
        </div>

        {/* Left Column (RTL): Visual Gearbox Oil-vs-Vibration Timeline Card */}
        <div
          style={{
            backgroundColor: EDITORIAL.surface,
            border: `1.5px solid ${EDITORIAL.rule}`,
            padding: '26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: EDITORIAL.brandBlue }}>
            GEARBOX WEAR SEQUENCE // NET P-F
          </div>

          <svg width="100%" height="360" viewBox="0 0 340 360" style={{ direction: 'ltr' }}>
            {/* Vertical Timeline */}
            <line x1="56" y1="30" x2="56" y2="330" stroke={EDITORIAL.ink} strokeWidth="3" />

            {[
              { y: 65, tag: '1. MICRO WEAR DEBRIS', sub: 'Oil Analysis Catches Point P', col: EDITORIAL.emerald, active: true },
              { y: 175, tag: '2. TOOTH SURFACE PITTING', sub: 'Vibration Spectrum Rises', col: EDITORIAL.brandBlue, active: isRevealed },
              { y: 285, tag: '3. GEAR TOOTH FRACTURE', sub: 'Point F — Catastrophic Stop', col: EDITORIAL.redline, active: false },
            ].map((node) => (
              <g key={node.tag} opacity={node.active ? 1 : 0.45}>
                <circle cx="56" cy={node.y} r="12" fill={node.col} stroke="#FFFFFF" strokeWidth="3" />
                <rect x="86" y={node.y - 30} width="236" height="62" fill="#FFFFFF" stroke={node.col} strokeWidth="2" />
                <text x="100" y={node.y - 6} fill={node.col} fontSize="13" fontFamily={IBM_MONO} fontWeight="700">
                  {node.tag}
                </text>
                <text x="100" y={node.y + 18} fill={EDITORIAL.ink} fontSize="14" fontWeight="700">
                  {node.sub}
                </text>
              </g>
            ))}
          </svg>

          <div style={{ borderTop: `1.5px solid ${EDITORIAL.rule}`, paddingTop: 14, fontSize: 18, fontWeight: 700, color: EDITORIAL.ink }}>
            الفاصل الصافي = المهلة المتبقية من لحظة الرصد الفعلي حتى النقطة F.
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
