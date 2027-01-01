import React from 'react';
import { AbsoluteFill } from 'remotion';
import { IBM_MONO, SCADA } from '../design/tokens';
import { dirOf, fontOf, t } from './i18n';
import type { Localized, VideoLang } from './types';

interface ScadaFrameV3Props {
  lang?: VideoLang;
  title: Localized | string;
  unitCode: string;
  statusLabel: string;
  statusColor?: string;
  sheetLabel: string;
  children: React.ReactNode;
}

export const ScadaFrameV3: React.FC<ScadaFrameV3Props> = ({
  lang = 'ar',
  title,
  unitCode,
  statusLabel,
  statusColor = SCADA.emerald,
  sheetLabel,
  children,
}) => {
  const titleText = typeof title === 'string' ? title : t(lang, title);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SCADA.bg,
        color: SCADA.text,
        fontFamily: fontOf(lang),
        direction: dirOf(lang),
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
          inset: 28,
          border: `1.5px solid ${SCADA.border}`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: 60,
            borderBottom: `1.5px solid ${SCADA.border}`,
            backgroundColor: SCADA.panel,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 24px',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 12, height: 12, backgroundColor: statusColor, flexShrink: 0 }} />
            <span style={{ fontSize: 18, fontWeight: 700 }}>{titleText}</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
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

        <div style={{ flex: 1, display: 'flex', minHeight: 0, position: 'relative', overflow: 'hidden' }}>
          {children}
        </div>
      </div>
    </AbsoluteFill>
  );
};
