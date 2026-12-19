import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const QUESTIONS = [
  { n: '01', ar: 'الوظائف ومعايير الأداء (Functions)', en: 'What are the functions & standards?' },
  { n: '02', ar: 'الأعطال الوظيفية (Functional Failures)', en: 'How can it fail to fulfill them?' },
  { n: '03', ar: 'أنماط الفشل وأسبابها (Failure Modes)', en: 'What causes each functional failure?' },
  { n: '04', ar: 'آثار الفشل (Failure Effects)', en: 'What happens when each failure occurs?' },
  { n: '05', ar: 'عواقب الفشل (Consequences)', en: 'In what way does each failure matter?' },
  { n: '06', ar: 'المهام الاستباقية (Proactive Tasks)', en: 'What can predict or prevent each failure?' },
  { n: '07', ar: 'الإجراءات الافتراضية (Default Actions)', en: 'What if no suitable proactive task exists?' },
];

export const Ch02SevenQuestions: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();

  return (
    <EditorialSheet
      courseCode="CMRP 2.3"
      chapterTitle="الأسئلة السبعة الإلزامية لمعيار SAE JA1011 بالترتيب"
      figureCode="FIG 2.3.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="ORDERED 7-STEP RCM PROTOCOL"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 14,
          justifyContent: 'space-between',
        }}
      >
        {QUESTIONS.map((q, idx) => {
          const start = idx * 140;
          const op = interpolate(frame, [start, start + 25], [0.25, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const active = frame >= start;
          return (
            <div
              key={q.n}
              style={{
                flex: 1,
                backgroundColor: '#FFFFFF',
                border: `2px solid ${active ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
                borderRadius: 10,
                padding: '0 24px',
                opacity: op,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 8,
                    backgroundColor: active ? EDITORIAL.brandBlue : EDITORIAL.surface,
                    color: active ? '#FFFFFF' : EDITORIAL.inkMuted,
                    fontFamily: IBM_MONO,
                    fontSize: 22,
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  Q{q.n}
                </div>
                <div style={{ fontSize: 25, fontWeight: 800 }}>{q.ar}</div>
              </div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: EDITORIAL.inkMuted, direction: 'ltr' }}>
                {q.en}
              </div>
            </div>
          );
        })}
      </div>
    </EditorialSheet>
  );
};
