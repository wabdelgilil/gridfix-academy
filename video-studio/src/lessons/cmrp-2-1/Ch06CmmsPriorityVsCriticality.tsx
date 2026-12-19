import React from 'react';
import { Audio, staticFile, useCurrentFrame } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch06CmmsPriorityVsCriticality: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const leakStart = subBeats?.leak ?? 750;
  const revealStart = subBeats?.reveal ?? 1350;

  const hasLeak = frame >= leakStart;
  const showReveal = frame >= revealStart;

  return (
    <ScadaFrame
      title="لوحة أوامر الشغل (CMMS): الحرجية الثابتة مقابل الأولوية الديناميكية"
      unitCode="CMMS // WO-2026-8841"
      statusLabel={hasLeak ? 'P1 — URGENT EHS DISPATCH' : 'P3 — ROUTINE BACKLOG'}
      statusColor={hasLeak ? SCADA.red : SCADA.emerald}
      sheetLabel="SHEET 06 / 07"
    >
      {frame >= revealStart && frame < revealStart + 45 && (
        <Audio src={staticFile('sfx/chime.wav')} volume={0.16} />
      )}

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
        {/* Equation Strip */}
        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `1.5px solid ${SCADA.border}`,
            borderRadius: 10,
            padding: '18px 28px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800 }}>
            أولوية أمر الشغل = حرجية الأصل (ثابتة) × الإلحاح اللحظي (متغير)
          </div>
          <div style={{ fontFamily: IBM_MONO, fontSize: 20, color: SCADA.amber, fontWeight: 700 }}>
            PRIORITY = CRITICALITY × URGENCY
          </div>
        </div>

        {/* 3 Live CMMS Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, flex: 1 }}>
          <div
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${SCADA.emerald}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.muted }}>
                1. ASSET CRITICALITY (STATIC)
              </div>
              <div style={{ fontSize: 56, fontWeight: 900, color: SCADA.emerald, fontFamily: IBM_MONO, marginTop: 14 }}>
                TIER C
              </div>
              <h3 style={{ margin: '10px 0 8px', fontSize: 26, fontWeight: 800 }}>
                مروحة تهوية فرعية
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: 20, color: SCADA.muted, lineHeight: 1.55 }}>
              قيمة ثابتة بالتصميم — لا تتغير لأن المروحة لا توقف خط الإنتاج.
            </p>
          </div>

          <div
            style={{
              backgroundColor: SCADA.panel,
              border: `2px solid ${hasLeak ? SCADA.amber : SCADA.border}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.muted }}>
                2. MOMENTARY URGENCY (DYNAMIC)
              </div>
              <div
                style={{
                  fontSize: 42,
                  fontWeight: 900,
                  color: hasLeak ? SCADA.amber : '#38BDF8',
                  fontFamily: IBM_MONO,
                  marginTop: 18,
                }}
              >
                {hasLeak ? 'CRITICAL (EHS)' : 'LOW / NORMAL'}
              </div>
              <h3 style={{ margin: '14px 0 8px', fontSize: 26, fontWeight: 800 }}>
                {hasLeak ? 'تسرب زيت على ممر الفنيين!' : 'تآكل عادي بدون خطر'}
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: 20, color: SCADA.muted, lineHeight: 1.55 }}>
              {hasLeak
                ? 'خطر انزلاق وإصابة فورية — يتطلب تدخلاً فورياً لحماية الأرواح.'
                : 'لا يهدد السلامة ولا يوقف الإنتاج في الوقت الحالي.'}
            </p>
          </div>

          <div
            style={{
              backgroundColor: hasLeak ? '#2A0F14' : SCADA.panel,
              border: `2.5px solid ${hasLeak ? SCADA.red : SCADA.border}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.muted }}>
                3. WORK ORDER PRIORITY
              </div>
              <div
                style={{
                  fontSize: 46,
                  fontWeight: 900,
                  color: hasLeak ? SCADA.red : SCADA.text,
                  fontFamily: IBM_MONO,
                  marginTop: 18,
                }}
              >
                {hasLeak ? 'P1 — URGENT' : 'P3 — ROUTINE'}
              </div>
              <h3 style={{ margin: '14px 0 8px', fontSize: 26, fontWeight: 800 }}>
                {hasLeak ? 'تنفيذ فوري اليوم!' : 'جدولة أسبوعية عادية'}
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: 20, color: SCADA.text, lineHeight: 1.55 }}>
              {showReveal
                ? 'فخ CMRP المحلول: حرجية الأصل بقيت C، لكن أولوية أمر الشغل قفزت لـ P1!'
                : 'الأولوية تتغير لحظياً حسب الإلحاح دون تغيير تصنيف الأصل.'}
            </p>
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
