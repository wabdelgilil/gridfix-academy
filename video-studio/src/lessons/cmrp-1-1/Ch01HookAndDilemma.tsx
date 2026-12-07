import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

export const Ch01HookAndDilemma: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const titleS = spring({ frame, fps, config: SPRING_CRISP });
  const qS = spring({ frame: Math.max(0, frame - 45), fps, config: SPRING_CRISP });
  const verdictFrame = subBeats?.verdict ?? Math.floor(durationInFrames * 0.52);
  const verdictS = spring({
    frame: Math.max(0, frame - verdictFrame),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const isFault = frame >= verdictFrame;
  const impellerDeg = (frame * 5.2) % 360;

  return (
    <EditorialSheet
      courseCode="CMRP 1.1"
      chapterTitle="المعضلة الهندسية: هل العمرة تطيل العمر؟"
      figureCode="FIG 1.0"
      sheetLabel="SHEET 01 / 07"
    >
      <div style={{ display: 'flex', width: '100%', height: '100%' }}>
        {/* Right Column (RTL): Editorial Copy */}
        <div
          style={{
            width: '54%',
            borderLeft: `1.5px solid ${EDITORIAL.rule}`,
            padding: '54px 52px',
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
                fontWeight: 700,
                color: EDITORIAL.brandBlue,
                letterSpacing: 1.4,
                marginBottom: 16,
                opacity: titleS,
              }}
            >
              CHAPTER 01 // THE MAINTENANCE PARADOX
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.22,
                transform: `translateY(${interpolate(titleS, [0, 1], [28, 0])}px)`,
                opacity: titleS,
              }}
            >
              أنماط الأعطال ونظرية التقادم
            </h1>
            <div
              style={{
                marginTop: 18,
                height: 4,
                width: `${interpolate(titleS, [0, 1], [0, 170])}px`,
                backgroundColor: EDITORIAL.brandBlue,
              }}
            />

            <div
              style={{
                marginTop: 38,
                borderRight: `4px solid ${EDITORIAL.ink}`,
                paddingRight: 26,
                opacity: qS * (isFault ? 0.65 : 1),
                transform: `translateX(${interpolate(qS, [0, 1], [32, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 21, fontWeight: 700, color: EDITORIAL.brandBlue, marginBottom: 8 }}>
                معضلة الميدان:
              </div>
              <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.55 }}>
                طلمبة تغذية تعمل بكفاءة منذ 5 سنوات دون أي اهتزاز أو حرارة...
                <br />
                هل تفكيكها لعمل <span style={{ color: EDITORIAL.redline }}>عمرة وقائية</span> يُطيل عمرها؟
              </div>
            </div>
          </div>

          {/* Sharp Architectural Verdict Block */}
          {isFault && (
            <div
              style={{
                borderTop: `2.5px solid ${EDITORIAL.redline}`,
                backgroundColor: EDITORIAL.redlineSoft,
                padding: '24px 30px',
                display: 'flex',
                alignItems: 'center',
                gap: 28,
                opacity: verdictS,
                transform: `translateY(${interpolate(verdictS, [0, 1], [24, 0])}px)`,
              }}
            >
              <div style={{ fontSize: 62, fontWeight: 700, color: EDITORIAL.redline, lineHeight: 1 }}>
                لأ!
              </div>
              <div style={{ fontSize: 25, fontWeight: 700, lineHeight: 1.45 }}>
                العمرة غير المبررة قد تُدخل المعدة في ذروة الفشل المبكر خلال أسابيع.
              </div>
            </div>
          )}
        </div>

        {/* Left Column (RTL): Tactile 3D Pump on Drafting Sheet */}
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
            impellerDeg={impellerDeg}
            flowOffset={frame * 1.6}
            mode={isFault ? 'fault' : 'healthy'}
            width={450}
            height={405}
            sensorLabel={isFault ? 'OVERHAUL SHOCK' : '5 YRS STABLE'}
          />

          <div
            style={{
              width: '82%',
              borderTop: `1.5px solid ${EDITORIAL.rule}`,
              paddingTop: 16,
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: IBM_MONO,
              fontSize: 16,
              fontWeight: 700,
              direction: 'ltr',
            }}
          >
            <span style={{ color: EDITORIAL.inkMuted }}>ASSET: PUMP P-104</span>
            <span style={{ color: isFault ? EDITORIAL.redline : EDITORIAL.emerald }}>
              {isFault ? 'STATUS: INFANT MORTALITY RISK' : 'STATUS: NOMINAL OPERATION'}
            </span>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
