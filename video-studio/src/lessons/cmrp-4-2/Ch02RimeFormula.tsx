import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { SCADA } from '../../design/tokens';

export const Ch02RimeFormula: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: frame - 10, fps, config: { damping: 16 } });
  const p2 = spring({ frame: frame - 55, fps, config: { damping: 16 } });

  return (
    <ScadaFrame
      unitCode="RIME // ECR × WCR"
      title="معادلة مؤشر RIME: حرجية الأصل × فئة العمل"
      statusLabel="OBJECTIVE PRIORITY ENGINE"
      statusColor={SCADA.brandBlue}
      sheetLabel="SHEET 02 / 05"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 28,
          alignItems: 'stretch',
          direction: 'rtl',
        }}
      >
        <div
          style={{
            opacity: p1,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.brandBlue}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#38BDF8' }}>1. حرجية الأصل (ECR: 1–10)</div>
            <ul style={{ margin: '18px 0 0', paddingRight: 22, fontSize: 22, lineHeight: 1.8, color: SCADA.text }}>
              <li>نقطة الاختناق الحرجة = 10</li>
              <li>أصل رئيسي فئة A = 8</li>
              <li>نظام مساعد = 4</li>
              <li>ملحق غير حرج = 1 أو 2</li>
            </ul>
          </div>
        </div>

        <div
          style={{
            opacity: p2,
            padding: 28,
            borderRadius: 14,
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.amber}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 28, fontWeight: 900, color: SCADA.amber }}>2. فئة العمل (WCR: 1–10)</div>
            <ul style={{ margin: '18px 0 0', paddingRight: 22, fontSize: 22, lineHeight: 1.8, color: SCADA.text }}>
              <li>خطر سلامة وبيئة داهم = 10</li>
              <li>صيانة وقائية وتنبؤية = 8 أو 9</li>
              <li>تصحيحية مخططة = 6</li>
              <li>دهان وتجميل = 1 أو 2</li>
            </ul>
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
