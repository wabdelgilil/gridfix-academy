import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03Pm10PercentRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.5"
      chapterTitle="قاعدة 10% للالتزام بالصيانة الوقائية (PM Compliance)"
      figureCode="FIG 4.5.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="SMRP 10% PM TOLERANCE WINDOW"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 28,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div style={{ opacity: p, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: EDITORIAL.brandBlue }}>
            نافذة السماح = تردد المهمة ± (10% × التردد)
          </div>
          <h2 style={{ margin: 0, fontSize: 42, fontWeight: 900, color: EDITORIAL.ink }}>
            المهمة الشهرية (30 يوماً)
            <br />
            <span style={{ color: EDITORIAL.emerald }}>نافذتها: من يوم 27 إلى يوم 33</span>
          </h2>
          <p style={{ margin: 0, fontSize: 23, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            تنفيذها في اليوم 35 يسجلها النظام <strong>غير ملتزمة (Non-compliant)</strong>! والمستهدف العالمي: <strong>95% – 99%</strong>.
          </p>
        </div>

        <div
          style={{
            opacity: p,
            padding: 28,
            borderRadius: 16,
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.rule}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            30 DAYS ± 3 DAYS WINDOW
          </div>
          <div style={{ padding: 16, borderRadius: 10, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 22, fontWeight: 900, color: EDITORIAL.emerald }}>
            ✅ DAY 27 → DAY 33: COMPLIANT
          </div>
          <div style={{ padding: 16, borderRadius: 10, backgroundColor: EDITORIAL.redlineSoft, fontSize: 22, fontWeight: 900, color: EDITORIAL.redline }}>
            ❌ DAY 35: NON-COMPLIANT
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
