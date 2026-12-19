import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const AXES = [
  {
    rank: '01',
    code: 'EHS',
    title: 'السلامة والصحة والبيئة',
    detail: 'إصابة بشرية، حريق، أو تسرب كيميائي — خط أحمر غير قابل للتفاوض.',
    color: EDITORIAL.redline,
  },
  {
    rank: '02',
    code: 'OPS',
    title: 'الأثر التشغيلي والإنتاجي',
    detail: 'هل يتوقف خط الإنتاج؟ هل المعدة نقطة اختناق أم يوجد بديل احتياطي؟',
    color: EDITORIAL.brandBlue,
  },
  {
    rank: '03',
    code: 'COST',
    title: 'تكلفة الصيانة المباشرة',
    detail: 'قيمة قطع الغيار وأجور المقاولين وساعات العمل اللازمة للإصلاح.',
    color: EDITORIAL.amber,
  },
  {
    rank: '04',
    code: 'REP',
    title: 'أثر العملاء والسمعة',
    detail: 'الإخلال بعقود التوريد أو تدهور جودة المنتج النهائي.',
    color: '#0D9488',
  },
];

export const Ch03FourConsequencesAndEHS: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const overrideStart = subBeats?.ehsOverride ?? 1140;
  const overrideSpring = spring({
    frame: Math.max(0, frame - overrideStart),
    fps,
    config: { damping: 14 },
  });
  const showOverride = frame >= overrideStart;

  return (
    <EditorialSheet
      courseCode="CMRP 2.1"
      chapterTitle="الأبعاد الأربعة لعواقب الفشل والقاعدة الذهبية للسلامة"
      figureCode="FIG 2.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="EHS NON-NEGOTIABLE PRIORITY"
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
          gap: 22,
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, flex: 1 }}>
          {AXES.map((axis, idx) => {
            const appear = interpolate(frame, [idx * 140, idx * 140 + 24], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={axis.code}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: `2px solid ${idx === 0 && showOverride ? EDITORIAL.redline : EDITORIAL.rule}`,
                  borderTop: `6px solid ${axis.color}`,
                  borderRadius: 10,
                  padding: 26,
                  opacity: appear,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: axis.color }}>
                      PRIORITY {axis.rank} // {axis.code}
                    </span>
                    {idx === 0 && (
                      <span
                        style={{
                          fontFamily: IBM_MONO,
                          fontSize: 13,
                          fontWeight: 700,
                          padding: '3px 10px',
                          borderRadius: 4,
                          backgroundColor: '#FEE2E2',
                          color: EDITORIAL.redline,
                        }}
                      >
                        NON-NEGOTIABLE
                      </span>
                    )}
                  </div>
                  <h2 style={{ margin: '12px 0 8px', fontSize: 30, fontWeight: 800 }}>{axis.title}</h2>
                  <p style={{ margin: 0, fontSize: 21, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                    {axis.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Golden EHS Override Rule */}
        <div
          style={{
            backgroundColor: showOverride ? '#991B1B' : '#FFFFFF',
            color: showOverride ? '#FFFFFF' : EDITORIAL.ink,
            border: `2.5px solid ${EDITORIAL.redline}`,
            borderRadius: 10,
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `scale(${0.95 + 0.05 * overrideSpring})`,
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 14, opacity: 0.85 }}>
              CMRP GOLDEN RULE // SAFETY OVERRIDE
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>
              عواقب السلامة = 5 (كارثي) ← تصنيف فئة A تلقائياً مهما ندر الاحتمال!
            </div>
          </div>
          <div
            style={{
              fontFamily: IBM_MONO,
              fontSize: 28,
              fontWeight: 900,
              padding: '10px 20px',
              borderRadius: 8,
              backgroundColor: showOverride ? '#FFFFFF' : EDITORIAL.redline,
              color: showOverride ? EDITORIAL.redline : '#FFFFFF',
            }}
          >
            AUTO TIER A
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
