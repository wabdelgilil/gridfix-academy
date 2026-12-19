import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03LccCheaperTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 10, fps, config: { damping: 16 } });

  return (
    <EditorialSheet courseCode="CMRP 6.1" chapterTitle="تكلفة دورة الحياة (LCC) وفخ السعر الأرخص" figureCode="FIG 6.1.2" sheetLabel="SHEET 03 / 05" referenceNote="CAPEX (10–20%) vs OPEX (80–90%)">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, padding: 28, borderRadius: 16, backgroundColor: '#FFFFFF', border: `2.5px solid ${EDITORIAL.redline}` }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: EDITORIAL.redline }}>المورد (أ): فخ السعر الأرخص</div>
          <div style={{ fontSize: 20, color: EDITORIAL.inkMuted, marginTop: 10 }}>شراء $500K + صيانة 10 سنوات ($120K/yr)</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 40, fontWeight: 900, color: EDITORIAL.redline, marginTop: 14 }}>$1,700,000</div>
        </div>
        <div style={{ opacity: p, padding: 28, borderRadius: 16, backgroundColor: '#FFFFFF', border: `2.5px solid ${EDITORIAL.emerald}` }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: EDITORIAL.emerald }}>المورد (ب): الأقل تكلفة دورة حياة (LCC)</div>
          <div style={{ fontSize: 20, color: EDITORIAL.inkMuted, marginTop: 10 }}>شراء $800K + صيانة 10 سنوات ($30K/yr)</div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 40, fontWeight: 900, color: EDITORIAL.emerald, marginTop: 14 }}>$1,100,000 (وفر $600K)</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
