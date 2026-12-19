import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

const TIERS = [
  {
    key: 'tierA',
    tier: 'TIER A',
    name: 'الأصول الحرجة',
    pct: '10% – 15%',
    tactic: 'مراقبة مشروطة مستمرة (CBM)',
    spares: 'قطع غيار تأمينية (Insurance Spares)',
    badgeBg: '#FEE2E2',
    accent: EDITORIAL.redline,
  },
  {
    key: 'tierB',
    tier: 'TIER B',
    name: 'الأصول الأساسية',
    pct: '30% – 40%',
    tactic: 'صيانة وقائية دورية (PM) + فحص محمول',
    spares: 'مخزون قياسي بنظام الحدين (Min/Max)',
    badgeBg: '#FEF3C7',
    accent: EDITORIAL.amber,
  },
  {
    key: 'tierC',
    tier: 'TIER C',
    name: 'الأصول غير الحرجة',
    pct: '~50%',
    tactic: 'التشغيل حتى العطل (Run to Failure)',
    spares: 'صفر تجميد لرأس المال (شراء عند الحاجة)',
    badgeBg: '#CCFBF1',
    accent: '#0D9488',
  },
];

export const Ch04ParetoWarehouseABC: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const sA = subBeats?.tierA ?? 300;
  const sB = subBeats?.tierB ?? 960;
  const sC = subBeats?.tierC ?? 1560;

  const starts = [sA, sB, sC];

  return (
    <EditorialSheet
      courseCode="CMRP 2.1"
      chapterTitle="التصنيف الثلاثي (A / B / C) وقاعدة باريتو في المستودع"
      figureCode="FIG 2.4"
      sheetLabel="SHEET 04 / 07"
      referenceNote="PARETO 80/20 • SPARES INVENTORY POLICY"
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
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: 34, fontWeight: 800 }}>
            ثلاثة أبواب في مستودع قطع الغيار — ولكل فئة قرار هندسي ومالي
          </h2>
          <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
            PARETO 80 / 20 DISTRIBUTION
          </div>
        </div>

        {/* 3 Warehouse Bays */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, flex: 1 }}>
          {TIERS.map((item, idx) => {
            const active = frame >= starts[idx];
            const op = interpolate(frame, [starts[idx] - 30, starts[idx]], [0.45, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={item.tier}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: `2.5px solid ${active ? item.accent : EDITORIAL.rule}`,
                  borderTop: `10px solid ${item.accent}`,
                  borderRadius: 12,
                  padding: 26,
                  opacity: op,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontFamily: IBM_MONO,
                        fontSize: 18,
                        fontWeight: 800,
                        padding: '5px 14px',
                        borderRadius: 6,
                        backgroundColor: item.badgeBg,
                        color: item.accent,
                      }}
                    >
                      {item.tier}
                    </span>
                    <span style={{ fontFamily: IBM_MONO, fontSize: 22, fontWeight: 800, color: item.accent }}>
                      {item.pct}
                    </span>
                  </div>

                  <h3 style={{ margin: '18px 0 8px', fontSize: 30, fontWeight: 800 }}>{item.name}</h3>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div
                    style={{
                      backgroundColor: EDITORIAL.paper,
                      border: `1px solid ${EDITORIAL.rule}`,
                      borderRadius: 8,
                      padding: 16,
                    }}
                  >
                    <div style={{ fontFamily: IBM_MONO, fontSize: 12, color: EDITORIAL.inkMuted }}>
                      MAINTENANCE TACTIC
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{item.tactic}</div>
                  </div>

                  <div
                    style={{
                      backgroundColor: EDITORIAL.paper,
                      border: `1px solid ${EDITORIAL.rule}`,
                      borderRadius: 8,
                      padding: 16,
                    }}
                  >
                    <div style={{ fontFamily: IBM_MONO, fontSize: 12, color: EDITORIAL.inkMuted }}>
                      WAREHOUSE SPARES POLICY
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4, color: item.accent }}>
                      {item.spares}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </EditorialSheet>
  );
};
