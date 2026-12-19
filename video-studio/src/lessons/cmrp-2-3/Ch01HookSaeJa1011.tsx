import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookSaeJa1011: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stdStart = subBeats?.standard ?? 390;

  const sealSpring = spring({ frame: Math.max(0, frame - stdStart), fps, config: { damping: 14 } });
  const showStd = frame >= stdStart;

  return (
    <EditorialSheet
      courseCode="CMRP 2.3"
      chapterTitle="المعضلة: لماذا تُرفض 90% من دراسات RCM المزيفة؟"
      figureCode="FIG 2.3.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="SAE JA1011 • MOUBRAY RCM II"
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
              01 // THE FAKE RCM PROBLEM
            </div>
            <h1 style={{ margin: '6px 0 0', fontSize: 44, fontWeight: 800 }}>
              هل كل جدول صيانة وقائية يُسمى صيانة اعتمادية (RCM)؟
            </h1>
          </div>
          <div
            style={{
              padding: '12px 24px',
              backgroundColor: showStd ? EDITORIAL.brandBlue : EDITORIAL.ink,
              color: '#FFFFFF',
              borderRadius: 10,
              fontFamily: IBM_MONO,
              fontSize: 28,
              fontWeight: 900,
              transform: `scale(${0.95 + 0.05 * sealSpring})`,
            }}
          >
            SAE JA1011
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, flex: 1 }}>
          <div
            style={{
              backgroundColor: '#FFF5F5',
              border: `2px solid ${EDITORIAL.redline}`,
              borderRadius: 12,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.redline, fontWeight: 700 }}>
                REJECTED // TRADITIONAL PM DISGUISED AS RCM
              </div>
              <h2 style={{ margin: '14px 0 10px', fontSize: 32, fontWeight: 800 }}>
                القفز مباشرة لقوائم التزييت وتغيير القطع
              </h2>
              <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
                بدون تعريف الوظائف والأعطال الوظيفية في سياق التشغيل، الدراسة تفقد الاعتماد فوراً!
              </p>
            </div>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `1.5px solid ${EDITORIAL.redline}`,
                borderRadius: 8,
                padding: 18,
                fontFamily: IBM_MONO,
                fontSize: 22,
                fontWeight: 800,
                color: EDITORIAL.redline,
              }}
            >
              NOT COMPLIANT WITH SAE JA1011
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `2.5px solid ${showStd ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
              borderRadius: 12,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: interpolate(frame, [20, 45], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
                MANDATORY STANDARD // 7 QUESTIONS IN ORDER
              </div>
              <h2 style={{ margin: '14px 0 10px', fontSize: 32, fontWeight: 800 }}>
                شرط معيار SAE JA1011 الصارم
              </h2>
              <p style={{ margin: 0, fontSize: 22, color: EDITORIAL.inkMuted, lineHeight: 1.6 }}>
                لا يُسمى أي تحليل RCM إلا إذا أجاب بالترتيب على الأسئلة السبعة الإلزامية بدءاً
                بالوظائف.
              </p>
            </div>
            <div
              style={{
                backgroundColor: EDITORIAL.paper,
                border: `1px solid ${EDITORIAL.rule}`,
                borderRadius: 8,
                padding: 18,
                fontFamily: IBM_MONO,
                fontSize: 22,
                fontWeight: 800,
                color: EDITORIAL.brandBlue,
              }}
            >
              Q1 → Q2 → Q3 → Q4 → Q5 → Q6 → Q7
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
