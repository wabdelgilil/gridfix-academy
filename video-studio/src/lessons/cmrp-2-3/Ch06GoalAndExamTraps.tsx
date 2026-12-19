import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch06GoalAndExamTraps: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();
  const op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <EditorialSheet
      courseCode="CMRP 2.3"
      chapterTitle="الهدف الأسمى لـ RCM: الصيانة الصحيحة فقط (وليس 0% أعطال)"
      figureCode="FIG 2.3.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="RIGHT MAINTENANCE ONLY • EXAM TRAPS"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          opacity: op,
          gap: 28,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
              THE TRUE OBJECTIVE OF RCM
            </div>
            <h2 style={{ margin: '12px 0 12px', fontSize: 34, fontWeight: 800 }}>
              الصيانة الصحيحة الوحيدة لكل نمط عطل
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.65 }}>
              الهدف ليس زيادة ساعات الصيانة، بل اختيار المهام المجدية تقنياً واقتصادياً بأعلى
              اعتمادية وأقل تكلفة لدورة الحياة (LCC) دون مساس بالسلامة.
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#FFF5F5',
              border: `1.5px solid ${EDITORIAL.redline}`,
              borderRadius: 8,
              padding: 18,
              fontSize: 20,
              fontWeight: 800,
              color: EDITORIAL.redline,
            }}
          >
            القضاء على 100% من الأعطال مستحيل فيزيائياً ومكلف بلا سقف!
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.ink}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.amber, fontWeight: 700 }}>
            CMRP EXAM GOLDEN KEYS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              'سلامة بلا مهمة وقائية مجدية ← إعادة تصميم إلزامية فوراً.',
              'مولد طوارئ ساكن 99% من وقته ← وظيفة مخفية ← مهمة اكتشاف (FFT).',
              'مضختان متطابقتان بخطتين مختلفتين ← اختلاف سياق التشغيل.',
            ].map((k) => (
              <div
                key={k}
                style={{
                  backgroundColor: EDITORIAL.paper,
                  border: `1px solid ${EDITORIAL.rule}`,
                  borderRadius: 8,
                  padding: 18,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
