import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookLoudestVoice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = spring({ frame: frame - 10, fps, config: { damping: 17 } });
  const p2 = spring({ frame: frame - 35, fps, config: { damping: 17 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.2"
      chapterTitle="متلازمة الصوت الأعلى مقابل مصفوفة RIME"
      figureCode="FIG 4.2.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="LOUDEST VOICE SYNDROME • RIME INDEX"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: 32,
          alignItems: 'center',
          direction: 'rtl',
        }}
      >
        <div style={{ opacity: p1, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              display: 'inline-block',
              alignSelf: 'flex-start',
              padding: '6px 14px',
              borderRadius: 6,
              backgroundColor: EDITORIAL.redlineSoft,
              border: `1px solid ${EDITORIAL.redline}`,
              color: EDITORIAL.redline,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            متلازمة الصوت الأعلى (Loudest Voice Syndrome)
          </div>
          <h1 style={{ margin: 0, fontSize: 48, lineHeight: 1.2, fontWeight: 900, color: EDITORIAL.ink }}>
            مكيّف مكتب المدير أولاً…
            <br />
            <span style={{ color: EDITORIAL.redline }}>بينما خط الإنتاج الحرج ينتظر!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            عندما يغيب المعيار الرياضي، يفرض الصوت الأعلى أولوياته على الجدول. الحل هو <strong>مؤشر RIME</strong> الموضوعي.
          </p>
        </div>

        <div
          style={{
            opacity: p2,
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2px solid ${EDITORIAL.rule}`,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ fontFamily: IBM_MONO, fontSize: 16, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            RIME = ECR × WCR (1..100)
          </div>
          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft, border: `1.5px solid ${EDITORIAL.emerald}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.emerald }}>طلمبة الغلاية (9 × 8 = 72)</div>
            <div style={{ fontSize: 18, color: EDITORIAL.ink, marginTop: 4 }}>أولوية قصوى لا تقبل التأجيل!</div>
          </div>
          <div style={{ padding: 18, borderRadius: 12, backgroundColor: EDITORIAL.surface, border: `1px solid ${EDITORIAL.rule}` }}>
            <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.inkMuted }}>مكيف المكتب (2 × 3 = 6)</div>
            <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 4 }}>يؤجل بلا جدال بعد لغة الأرقام.</div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
