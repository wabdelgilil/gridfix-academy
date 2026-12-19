import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch03OperatingContext: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const gardenStart = subBeats?.garden ?? 570;
  const gardenOp = interpolate(frame, [gardenStart, gardenStart + 25], [0.28, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <EditorialSheet
      courseCode="CMRP 2.3"
      chapterTitle="سياق التشغيل: مضخة تبريد مفاعل مقابل مضخة ري حديقة!"
      figureCode="FIG 2.3.3"
      sheetLabel="SHEET 03 / 07"
      referenceNote="OPERATING CONTEXT PROTECTS FUNCTION, NOT IRON"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 28,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFF5F5',
            border: `2.5px solid ${EDITORIAL.redline}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.redline, fontWeight: 700 }}>
              CONTEXT A // NUCLEAR REACTOR COOLING
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 32, fontWeight: 800 }}>
              مضخة تبريد مفاعل نووي
            </h2>
            <p style={{ margin: 0, fontSize: 21, color: EDITORIAL.inkMuted }}>
              فشلها يسبب كارثة سلامة وبيئة فورية.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <MachinedPump3D
              impellerDeg={frame * 5}
              flowOffset={frame * 2.5}
              mode="fault"
              width={250}
              height={220}
              sensorLabel="REACTOR-P1"
            />
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${EDITORIAL.redline}`,
              borderRadius: 8,
              padding: 18,
              fontSize: 22,
              fontWeight: 800,
              color: EDITORIAL.redline,
            }}
          >
            الخطة: مراقبة مشروطة متقدمة (CBM) + مضخات بديلة (1+1)
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2.5px solid ${frame >= gardenStart ? EDITORIAL.emerald : EDITORIAL.rule}`,
            borderRadius: 12,
            padding: 28,
            opacity: gardenOp,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.emerald, fontWeight: 700 }}>
              CONTEXT B // IDENTICAL PUMP IN PLANT GARDEN
            </div>
            <h2 style={{ margin: '10px 0 8px', fontSize: 32, fontWeight: 800 }}>
              نفس المضخة تماماً لري حديقة المصنع
            </h2>
            <p style={{ margin: 0, fontSize: 21, color: EDITORIAL.inkMuted }}>
              توقفها لا يهدد السلامة ولا يوقف أي خط إنتاج.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <MachinedPump3D
              impellerDeg={frame * 3}
              flowOffset={frame * 1.5}
              mode="healthy"
              width={250}
              height={220}
              sensorLabel="GARDEN-P1"
            />
          </div>

          <div
            style={{
              backgroundColor: '#ECFDF5',
              border: `1.5px solid ${EDITORIAL.emerald}`,
              borderRadius: 8,
              padding: 18,
              fontSize: 22,
              fontWeight: 800,
              color: EDITORIAL.emerald,
            }}
          >
            الخطة: تشغيل حتى العطل (Run to Failure) — فئة C!
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
