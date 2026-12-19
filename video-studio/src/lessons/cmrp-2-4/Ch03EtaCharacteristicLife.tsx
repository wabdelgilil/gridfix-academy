import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03EtaCharacteristicLife: React.FC<{ subBeats?: Record<string, number> }> = () => {
  const frame = useCurrentFrame();
  const barPct = Math.round(interpolate(frame, [20, 120], [0, 63.2], { extrapolateRight: 'clamp' }) * 10) / 10;

  return (
    <EditorialSheet
      courseCode="CMRP 2.4"
      chapterTitle="معامل المقياس إيتا (η) والعمر المميز عند 63.2%"
      figureCode="FIG 2.4.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="CHARACTERISTIC LIFE η = 63.2% FAILURE POINT"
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
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 12,
            padding: 32,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 16, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
              SCALE PARAMETER η (ETA) // CHARACTERISTIC LIFE
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 36, fontWeight: 800 }}>
              العمر المميز إيتا (η) = نقطة فشل 63.2% من المجتمع
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted }}>
              مثال: بطانات فرامل سيور فحم بمعامل β = 3.8 وعمر مميز η = 5,000 ساعة تشغيل.
            </p>
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 64, fontWeight: 900, color: EDITORIAL.brandBlue }}>
            {barPct}%
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${EDITORIAL.rule}`,
            borderRadius: 12,
            padding: 28,
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 20,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800 }}>
            توزيع الفشل التراكمي عند بلوغ العمر المميز (t = η):
          </div>
          <div style={{ height: 34, backgroundColor: '#E5E0D5', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ width: `${barPct}%`, height: '100%', backgroundColor: EDITORIAL.brandBlue }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 18, color: EDITORIAL.inkMuted }}>
            <span>0% FAILED</span>
            <span style={{ color: EDITORIAL.brandBlue, fontWeight: 800 }}>63.2% FAILED @ t = η</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
