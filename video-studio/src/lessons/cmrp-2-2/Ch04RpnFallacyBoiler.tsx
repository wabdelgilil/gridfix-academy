import React from 'react';
import { Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch04RpnFallacyBoiler: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const valveStart = subBeats?.valve ?? 570;
  const verdictStart = subBeats?.verdict ?? 1080;

  const showValve = frame >= valveStart;
  const showVerdict = frame >= verdictStart;

  const pressureShake = showValve ? Math.sin(frame * 0.45) * 2.2 : 0;
  const verdictSpring = spring({
    frame: Math.max(0, frame - verdictStart),
    fps,
    config: { damping: 14 },
  });

  return (
    <ScadaFrame
      title="ورشة الغلايات: فخ رقم RPN — تسريب 180 مقابل صمام أمان 60!"
      unitCode="BOILER-02 // SAFETY VALVE PSV-14"
      statusLabel={showVerdict ? 'SEVERITY 10 OVERRIDE ACTIVE' : 'RPN COMPARISON'}
      statusColor={showValve ? SCADA.red : SCADA.amber}
      sheetLabel="SHEET 04 / 07"
    >
      {frame >= verdictStart && frame < verdictStart + 45 && (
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
        {/* Case 1: Light Oil Leak (RPN 180) */}
        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `2px solid ${showVerdict ? SCADA.border : SCADA.emerald}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: showVerdict ? 0.55 : 1,
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.emerald, fontWeight: 700 }}>
                CASE 01 // LIGHT LUBE WEEPING
              </span>
              <span
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 28,
                  fontWeight: 900,
                  padding: '6px 16px',
                  borderRadius: 6,
                  backgroundColor: 'rgba(22,163,74,0.18)',
                  color: SCADA.emerald,
                }}
              >
                RPN = 180
              </span>
            </div>
            <h2 style={{ margin: '14px 0 8px', fontSize: 32, fontWeight: 800 }}>
              تسريب خفيف لزيت تزييت
            </h2>
            <p style={{ margin: 0, fontSize: 21, color: SCADA.muted }}>
              رقم مرتفع لكنه لا يهدد الأرواح ولا يوقف خط الإنتاج!
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: 14,
              fontFamily: IBM_MONO,
              direction: 'ltr',
            }}
          >
            <div style={{ backgroundColor: SCADA.recess, padding: 16, borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: SCADA.muted }}>SEVERITY</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: SCADA.emerald }}>S = 3</div>
            </div>
            <div style={{ backgroundColor: SCADA.recess, padding: 16, borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: SCADA.muted }}>OCCURRENCE</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: SCADA.amber }}>O = 10</div>
            </div>
            <div style={{ backgroundColor: SCADA.recess, padding: 16, borderRadius: 8, textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: SCADA.muted }}>DETECTION</div>
              <div style={{ fontSize: 34, fontWeight: 900, color: '#38BDF8' }}>D = 6</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: SCADA.recess,
              borderRadius: 8,
              padding: 18,
              fontSize: 21,
              fontWeight: 700,
              color: SCADA.muted,
            }}
          >
            التصنيف الهندسي: يعالج بعد الحالات الحرجة عالية الشدة.
          </div>
        </div>

        {/* Case 2: Stuck Boiler Safety Valve (RPN 60, S=10) */}
        <div
          style={{
            backgroundColor: showValve ? '#230D12' : SCADA.panel,
            border: `2.5px solid ${showValve ? SCADA.red : SCADA.border}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: interpolate(frame, [valveStart - 30, valveStart], [0.4, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.red, fontWeight: 700 }}>
                CASE 02 // STEAM BOILER SAFETY VALVE
              </span>
              <span
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 28,
                  fontWeight: 900,
                  padding: '6px 16px',
                  borderRadius: 6,
                  backgroundColor: 'rgba(220,38,38,0.2)',
                  color: '#FCA5A5',
                }}
              >
                RPN = 60
              </span>
            </div>
            <h2 style={{ margin: '14px 0 8px', fontSize: 32, fontWeight: 800 }}>
              انسداد صمام أمان غلاية بخار
            </h2>
          </div>

          {/* Boiler Cutaway SVG */}
          <svg
            viewBox="0 0 540 210"
            style={{
              width: '100%',
              height: 'auto',
              direction: 'ltr',
              transform: `translateX(${pressureShake}px)`,
            }}
          >
            <rect width="540" height="210" fill={SCADA.recess} rx="10" />
            <rect x="40" y="65" width="210" height="115" rx="16" fill="#17212C" stroke={SCADA.red} strokeWidth="3" />
            <rect x="48" y="122" width="194" height="50" rx="8" fill="#0284C7" opacity="0.45" />
            <text x="145" y="102" fill="#FCA5A5" fontSize="14" fontFamily={IBM_MONO} textAnchor="middle" fontWeight="700">
              18.5 BAR STEAM PRESSURE
            </text>
            <rect x="125" y="28" width="40" height="37" fill="#334155" stroke="#94A3B8" strokeWidth="2" />
            <line x1="125" y1="46" x2="165" y2="46" stroke={SCADA.red} strokeWidth="7" />
            <text x="395" y="68" fill="#FCA5A5" fontSize="18" fontFamily={IBM_MONO} textAnchor="middle" fontWeight="800">
              PSV-14 SEIZED!
            </text>
            <text x="395" y="106" fill={SCADA.red} fontSize="26" fontFamily={IBM_MONO} textAnchor="middle" fontWeight="900">
              S = 10 (LETHAL)
            </text>
            <text x="395" y="140" fill={SCADA.muted} fontSize="18" fontFamily={IBM_MONO} textAnchor="middle">
              O = 2 • D = 3
            </text>
          </svg>

          <div
            style={{
              backgroundColor: showVerdict ? SCADA.red : '#1A1F29',
              color: '#FFFFFF',
              borderRadius: 8,
              padding: '16px 22px',
              fontSize: 22,
              fontWeight: 800,
              transform: `scale(${0.96 + 0.04 * verdictSpring})`,
            }}
          >
            {showVerdict
              ? 'القاعدة الصارمة: نفرز الجدول حسب أعلى شدة (9 أو 10) أولاً مهما صغر RPN!'
              : 'خطر انفجار قاتل يستلزم المعالجة الفورية القصوى!'}
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
