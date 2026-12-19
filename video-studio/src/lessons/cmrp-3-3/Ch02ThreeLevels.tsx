import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

const LEVELS = [
  {
    num: '01',
    tag: 'PHYSICAL CAUSE',
    title: 'السبب المادي (ماذا حدث للمعدن؟)',
    example: 'انكسر عمود المضخة بالتواء عنيف بعد قفل المحمل من جفاف الشحم.',
    trap: 'علاجه وحده باستبدال القطعة يضمن تكرار العطل خلال أسابيع.',
    color: SCADA.red,
    delay: 15,
  },
  {
    num: '02',
    tag: 'HUMAN CAUSE',
    title: 'السبب البشري (ما التصرف الخاطئ؟)',
    example: 'الفني تخطى تشحيم المحمل الخلفي أو أهمل ضبط المحاذاة بالليزر.',
    trap: 'لوم الأفراد وتوبيخهم ممارسة مرفوضة تُخفي الخلل النظامي الحقيقي.',
    color: SCADA.amber,
    delay: 95,
  },
  {
    num: '03',
    tag: 'LATENT ORGANIZATIONAL CAUSE',
    title: 'السبب الكامن المؤسسي (الهدف الحقيقي)',
    example: 'لا توجد إجراءات قياسية (SOP)، ولا بطاقات مهام، وجهاز الليزر غير متوفر.',
    trap: 'معالجته تمنع العطل في المصنع بأكمله لا في الماكينة وحدها!',
    color: SCADA.emerald,
    delay: 185,
  },
];

export const Ch02ThreeLevels: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <ScadaFrame
      unitCode="RCA LAB // THREE CAUSE LEVELS"
      title="المستويات الثلاثة للأسباب: أين يكمن الجذر الحقيقي؟"
      statusLabel="LATENT CAUSE = PLANT-WIDE FIX"
      statusColor={SCADA.emerald}
      sheetLabel="SHEET 02 / 05"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 22,
          direction: 'rtl',
        }}
      >
        {LEVELS.map((lvl) => {
          const p = spring({ frame: frame - lvl.delay, fps, config: { damping: 16 } });
          return (
            <div
              key={lvl.num}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * 40}px)`,
                display: 'grid',
                gridTemplateColumns: '110px 1fr 1fr',
                gap: 22,
                alignItems: 'center',
                padding: '22px 26px',
                borderRadius: 14,
                backgroundColor: SCADA.panel,
                border: `2px solid ${lvl.color}`,
                boxShadow: `0 0 24px ${lvl.color}22`,
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'monospace', fontSize: 13, color: lvl.color, fontWeight: 700 }}>
                  {lvl.tag}
                </div>
                <div style={{ fontFamily: 'monospace', fontSize: 44, fontWeight: 900, color: lvl.color }}>
                  {lvl.num}
                </div>
              </div>

              <div>
                <div style={{ fontSize: 27, fontWeight: 900, color: SCADA.text }}>{lvl.title}</div>
                <div style={{ fontSize: 20, color: SCADA.muted, marginTop: 6, lineHeight: 1.5 }}>
                  {lvl.example}
                </div>
              </div>

              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: 10,
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  borderRight: `4px solid ${lvl.color}`,
                  fontSize: 19,
                  fontWeight: 700,
                  color: SCADA.text,
                  lineHeight: 1.5,
                }}
              >
                {lvl.trap}
              </div>
            </div>
          );
        })}
      </div>
    </ScadaFrame>
  );
};
