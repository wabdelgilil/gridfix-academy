import React from 'react';
import { Audio, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04HiddenFailuresFFT: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const fftStart = subBeats?.fft ?? 900;
  const showFft = frame >= fftStart;

  return (
    <ScadaFrame
      title="غرفة مولد الطوارئ: الأعطال المخفية ومهمة اكتشاف العطل (FFT)"
      unitCode="GEN-EMG-01 // STANDBY PROTECTION"
      statusLabel={showFft ? 'FAILURE-FINDING TEST ACTIVE' : '99% DORMANT // HIDDEN RISK'}
      statusColor={showFft ? SCADA.emerald : SCADA.amber}
      sheetLabel="SHEET 04 / 07"
    >
      {frame >= fftStart && frame < fftStart + 45 && (
        <Audio src={staticFile('sfx/chime.wav')} volume={0.16} />
      )}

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
            backgroundColor: SCADA.panel,
            border: `2px solid ${SCADA.border}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: '#38BDF8', fontWeight: 700 }}>
              EVIDENT vs HIDDEN FUNCTIONS
            </div>
            <h2 style={{ margin: '10px 0 18px', fontSize: 32, fontWeight: 800 }}>
              الفرق بين الوظيفة الظاهرة والمخفية
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ backgroundColor: SCADA.recess, borderRadius: 10, padding: 20 }}>
                <div style={{ fontSize: 23, fontWeight: 800, color: '#38BDF8' }}>
                  1. وظائف ظاهرة (Evident)
                </div>
                <p style={{ margin: '6px 0 0', fontSize: 20, color: SCADA.muted }}>
                  يلاحظ المشغل عطلها فوراً (توقف مروحة، تسرب مرئي، انخفاض تدفق).
                </p>
              </div>

              <div
                style={{
                  backgroundColor: '#291D0A',
                  border: `1.5px solid ${SCADA.amber}`,
                  borderRadius: 10,
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 23, fontWeight: 800, color: SCADA.amber }}>
                  2. وظائف مخفية (Hidden)
                </div>
                <p style={{ margin: '6px 0 0', fontSize: 20, color: SCADA.text }}>
                  صمامات الأمان PRV، حساسات الدخان، ومولدات الديزل الاحتياطية — ساكنة حتى الطارئ!
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: showFft ? '#0A2218' : '#250D12',
            border: `2.5px solid ${showFft ? SCADA.emerald : SCADA.red}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 15,
                color: showFft ? SCADA.emerald : SCADA.red,
                fontWeight: 700,
              }}
            >
              {showFft ? 'MANDATORY SOLUTION // FFT' : 'UNPROTECTED // MULTIPLE FAILURE RISK'}
            </div>
            <h2 style={{ margin: '10px 0 12px', fontSize: 34, fontWeight: 800 }}>
              {showFft ? 'مهمة اكتشاف العطل (Failure-Finding Task)' : 'خطر الفشل المزدوج!'}
            </h2>
            <p style={{ margin: 0, fontSize: 22, color: SCADA.text, lineHeight: 1.6 }}>
              {showFft
                ? 'اختبار تجريبي دوري مجدول يشغّل جهاز الأمان للتأكد أنه حي وقادر على الاستجابة عند الطلب.'
                : 'إذا تعطل المولد الاحتياطي لا يعلم أحد إلا لحظة انقطاع الكهرباء وتقع الكارثة!'}
            </p>
          </div>

          <div
            style={{
              backgroundColor: SCADA.recess,
              borderRadius: 10,
              padding: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            <span style={{ fontSize: 20, fontWeight: 700 }}>حالة مولد الطوارئ GEN-01:</span>
            <span
              style={{
                fontFamily: IBM_MONO,
                fontSize: 24,
                fontWeight: 900,
                color: showFft ? SCADA.emerald : SCADA.red,
              }}
            >
              {showFft ? 'TESTED & READY' : 'DORMANT / UNKNOWN'}
            </span>
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
