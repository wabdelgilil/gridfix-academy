import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp21: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: EDITORIAL.paper,
        fontFamily: IBM_ARABIC,
        direction: 'rtl',
        display: 'grid',
        gridTemplateColumns: '0.9fr 1.1fr',
      }}
    >
      {/* Left Dark Risk Matrix Panel */}
      <div
        style={{
          backgroundColor: SCADA.bg,
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          direction: 'ltr',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 16 }}>
          <span style={{ color: SCADA.emerald }}>TIER C: 50%</span>
          <span style={{ color: SCADA.red }}>TIER A: 10–15%</span>
        </div>

        {/* Mini 5x5 Matrix */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
          {[5, 4, 3, 2, 1].flatMap((p) =>
            [1, 2, 3, 4, 5].map((c) => {
              const s = p * c;
              const bg = s >= 15 ? '#D92D20' : s >= 8 ? '#D97706' : s >= 4 ? '#EAB308' : '#0D9488';
              return (
                <div
                  key={`${p}-${c}`}
                  style={{
                    height: 54,
                    borderRadius: 6,
                    backgroundColor: bg,
                    color: s >= 4 && s < 8 ? '#111827' : '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: IBM_MONO,
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  {s}
                </div>
              );
            })
          )}
        </div>

        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 800, color: SCADA.amber }}>
          RISK = P × C // EHS FIRST
        </div>
      </div>

      {/* Right Editorial Copy (Bottom-Right Safe Area Kept Clear) */}
      <div
        style={{
          padding: '48px 54px 100px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              backgroundColor: EDITORIAL.brandBlue,
              color: '#FFFFFF',
              fontFamily: IBM_MONO,
              fontSize: 24,
              fontWeight: 800,
              padding: '8px 20px',
              borderRadius: 6,
            }}
          >
            CMRP 2.1
          </span>
          <span style={{ fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>
            أكاديمية GridFix
          </span>
        </div>

        <div>
          <div style={{ fontSize: 78, fontWeight: 900, color: EDITORIAL.redline, fontFamily: IBM_MONO, lineHeight: 1 }}>
            A / B / C
          </div>
          <h1 style={{ fontSize: 54, fontWeight: 900, color: EDITORIAL.ink, margin: '14px 0 0', lineHeight: 1.2 }}>
            كيف تصنّف أصول المصنع؟
          </h1>
        </div>

        <div
          style={{
            alignSelf: 'flex-start',
            backgroundColor: EDITORIAL.ink,
            color: '#FFFFFF',
            padding: '14px 26px',
            borderRadius: 8,
            fontSize: 28,
            fontWeight: 800,
          }}
        >
          مصفوفة الخطر 5×5 والازدواجية
        </div>
      </div>
    </AbsoluteFill>
  );
};
