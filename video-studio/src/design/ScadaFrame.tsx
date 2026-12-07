import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_ARABIC, IBM_MONO, SCADA } from './tokens';

interface ScadaFrameProps {
  title: string;
  unitCode: string;
  statusLabel: string;
  statusColor?: string;
  sheetLabel: string;
  children: React.ReactNode;
}

export const ScadaFrame: React.FC<ScadaFrameProps> = ({
  title,
  unitCode,
  statusLabel,
  statusColor = SCADA.emerald,
  sheetLabel,
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: SCADA.bg,
        color: SCADA.text,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        backgroundImage: `
          linear-gradient(to right, ${SCADA.grid} 1px, transparent 1px),
          linear-gradient(to bottom, ${SCADA.grid} 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 30,
          border: `1.5px solid ${SCADA.border}`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 62,
            borderBottom: `1.5px solid ${SCADA.border}`,
            backgroundColor: SCADA.panel,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 26px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 12, height: 12, backgroundColor: statusColor }} />
            <span style={{ fontSize: 19, fontWeight: 700 }}>{title}</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              fontFamily: IBM_MONO,
              fontSize: 14,
              fontWeight: 700,
              color: SCADA.muted,
              direction: 'ltr',
            }}
          >
            <span>{unitCode}</span>
            <span style={{ color: statusColor }}>{statusLabel}</span>
            <span style={{ color: SCADA.amber }}>{sheetLabel}</span>
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', minHeight: 0, position: 'relative' }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
