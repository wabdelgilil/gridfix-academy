import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookFmeaTrap: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const trapStart = subBeats?.trap ?? 420;
  const pct = Math.round(
    interpolate(frame, [20, 140], [0, 70], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }),
  );
  const cardSpring = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 16 } });
  const showTraps = frame >= trapStart;

  return (
    <EditorialSheet
      courseCode="CMRP 2.2"
      chapterTitle="المعضلة: لماذا تفشل 70% من تطبيقات FMEA؟"
      figureCode="FIG 2.2.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="AIAG FMEA • RELIABILITY ENGINEERING"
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
          gap: 28,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue }}>
              01 // WHY FMEA FAILS IN PLANTS
            </div>
            <h1 style={{ margin: '6px 0 0', fontSize: 44, fontWeight: 800 }}>
              أقوى أداة لمنع الأعطال... لكن لماذا تفشل في 70% من المصانع؟
            </h1>
          </div>
          <div
            style={{
              padding: '14px 26px',
              backgroundColor: '#FEE2E2',
              border: `2px solid ${EDITORIAL.redline}`,
              borderRadius: 10,
              fontFamily: IBM_MONO,
              fontSize: 40,
              fontWeight: 900,
              color: EDITORIAL.redline,
            }}
          >
            {pct}% FAIL
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            flex: 1,
            transform: `translateY(${(1 - cardSpring) * 20}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `2px solid ${showTraps ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
              borderTop: `8px solid ${EDITORIAL.brandBlue}`,
              borderRadius: 12,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
                ERROR #01 // CONCEPT CONFUSION
              </div>
              <h2 style={{ margin: '14px 0 10px', fontSize: 34, fontWeight: 800 }}>
                الخلط بين النمط والسبب والأثر
              </h2>
              <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
                دمج النتيجة والسبب داخل خانة واحدة يمنع توجيه الإجراء التصحيحي نحو الجذر الحقيقي.
              </p>
            </div>
            <div
              style={{
                backgroundColor: EDITORIAL.paper,
                border: `1px solid ${EDITORIAL.rule}`,
                borderRadius: 8,
                padding: 18,
                fontSize: 20,
                fontWeight: 700,
                color: EDITORIAL.ink,
              }}
            >
              MODE (كيف؟) ≠ CAUSE (لماذا؟) ≠ EFFECT (ماذا ترتب؟)
            </div>
          </div>

          <div
            style={{
              backgroundColor: showTraps ? '#FFF5F5' : '#FFFFFF',
              border: `2px solid ${showTraps ? EDITORIAL.redline : EDITORIAL.rule}`,
              borderTop: `8px solid ${EDITORIAL.redline}`,
              borderRadius: 12,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.redline, fontWeight: 700 }}>
                ERROR #02 // BLIND RPN RELIANCE
              </div>
              <h2 style={{ margin: '14px 0 10px', fontSize: 34, fontWeight: 800 }}>
                الاعتماد الأعمى على رقم RPN
              </h2>
              <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
                تجاهل عطل قاتل شدته 10 لأن حاصل ضربه 60، والانشغال بتسريب بسيط حاصله 180!
              </p>
            </div>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.redline}`,
                borderRadius: 8,
                padding: 18,
                fontSize: 20,
                fontWeight: 800,
                color: EDITORIAL.redline,
              }}
            >
              الشدة 9 أو 10 أولاً دائماً قبل أي رقم!
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
