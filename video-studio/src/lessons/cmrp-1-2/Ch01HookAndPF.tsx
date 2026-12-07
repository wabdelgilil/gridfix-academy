import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch01HookAndPF: React.FC<{ subBeats?: Record<string, number> }> = ({ subBeats }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleS = spring({ frame, fps, config: SPRING_CRISP });
  const verdictFrame = subBeats?.verdict ?? Math.floor(durationInFrames * 0.48);
  const verdictS = spring({ frame: Math.max(0, frame - verdictFrame), fps, config: SPRING_CRISP });
  const isFailure = frame >= verdictFrame;

  // Pump flow rate visibly drops from 100 m3/h down to 60 m3/h while STILL rotating!
  const flowRate = Math.round(
    interpolate(frame, [30, verdictFrame], [100, 60], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.quad),
    }),
  );

  return (
    <EditorialSheet
      courseCode="CMRP 1.2"
      chapterTitle="المعضلة: هل العطل يعني توقف المعدة تماماً؟"
      figureCode="FIG 2.0"
      sheetLabel="SHEET 01 / 07"
      referenceNote="SMRP PILLAR 3 • P-F CURVE & CBM"
    >
      <div style={{ display: 'flex', width: '100%', height: '100%' }}>
        {/* Right Column (RTL) */}
        <div
          style={{
            width: '54%',
            borderLeft: `1.5px solid ${EDITORIAL.rule}`,
            padding: '48px 50px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, fontWeight: 700, color: EDITORIAL.brandBlue }}>
              CHAPTER 01 // FUNCTIONAL FAILURE MYTH
            </div>
            <h1
              style={{
                margin: '10px 0 0',
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.24,
                opacity: titleS,
                transform: `translateY(${interpolate(titleS, [0, 1], [24, 0])}px)`,
              }}
            >
              منحنى P-F وتقنيات
              <br />
              الصيانة التنبؤية (CBM)
            </h1>
            <div
              style={{
                marginTop: 18,
                height: 4,
                width: `${interpolate(titleS, [0, 1], [0, 160])}px`,
                backgroundColor: EDITORIAL.brandBlue,
              }}
            />

            <div
              style={{
                marginTop: 34,
                borderRight: `4px solid ${EDITORIAL.ink}`,
                paddingRight: 24,
                opacity: isFailure ? 0.65 : 1,
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 700, color: EDITORIAL.brandBlue }}>سؤال الميدان:</div>
              <div style={{ fontSize: 29, fontWeight: 600, lineHeight: 1.55, marginTop: 6 }}>
                مضخة مصممة لتصرف <span style={{ fontFamily: IBM_MONO, color: EDITORIAL.brandBlue }}>100 m³/h</span>، ما زالت تدور لكنها لا تتجاوز{' '}
                <span style={{ fontFamily: IBM_MONO, color: EDITORIAL.redline }}>60 m³/h</span>...
                <br />
                هل وصلت لحالة الانهيار؟
              </div>
            </div>
          </div>

          {isFailure && (
            <div
              style={{
                borderTop: `3px solid ${EDITORIAL.redline}`,
                backgroundColor: EDITORIAL.redlineSoft,
                padding: '22px 28px',
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: verdictS,
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 56, fontWeight: 700, color: EDITORIAL.redline, lineHeight: 1 }}>
                POINT F
              </div>
              <div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.45 }}>
                نعم! الانهيار الوظيفي يحدث فور عجز المعدة عن معيارها — حتى لو ما زالت تدور.
              </div>
            </div>
          )}
        </div>

        {/* Left Column (RTL): Live 3D Pump with Dropping Flow Gauge Bar */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            padding: 36,
          }}
        >
          <MachinedPump3D
            impellerDeg={(frame * 4.8) % 360}
            flowOffset={frame * 1.4}
            mode={isFailure ? 'fault' : 'healthy'}
            width={420}
            height={375}
            sensorLabel={isFailure ? 'POINT F REACHED' : 'STILL ROTATING'}
          />

          {/* Live Flow Performance Meter */}
          <div
            style={{
              width: '86%',
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${EDITORIAL.ink}`,
              padding: '18px 24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <span style={{ fontSize: 19, fontWeight: 700 }}>التصرف الفعلي للمضخة (Flow Rate)</span>
              <span
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 30,
                  fontWeight: 700,
                  color: flowRate <= 70 ? EDITORIAL.redline : EDITORIAL.brandBlue,
                }}
              >
                {flowRate} m³/h
              </span>
            </div>
            <div style={{ height: 18, width: '100%', backgroundColor: EDITORIAL.surface, position: 'relative' }}>
              <div
                style={{
                  height: '100%',
                  width: `${flowRate}%`,
                  backgroundColor: flowRate <= 70 ? EDITORIAL.redline : EDITORIAL.brandBlue,
                }}
              />
              {/* Required Standard Threshold Marker at 85% */}
              <div
                style={{
                  position: 'absolute',
                  top: -6,
                  bottom: -6,
                  left: '85%',
                  width: 3,
                  backgroundColor: EDITORIAL.ink,
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 13, color: EDITORIAL.inkMuted, marginTop: 8, direction: 'ltr' }}>
              <span>0 m³/h</span>
              <span style={{ color: EDITORIAL.ink, fontWeight: 700 }}>REQUIRED SPEC: 100 m³/h</span>
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
