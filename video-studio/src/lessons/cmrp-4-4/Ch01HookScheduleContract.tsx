import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookScheduleContract: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p1 = spring({ frame: frame - 8, fps, config: { damping: 17 } });
  const p2 = spring({ frame: frame - 35, fps, config: { damping: 17 } });

  return (
    <EditorialSheet
      courseCode="CMRP 4.4"
      chapterTitle="الجدول الأسبوعي عقد ملزم بين الصيانة والإنتاج"
      figureCode="FIG 4.4.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="MAINTENANCE & OPERATIONS HANDSHAKE"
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
              backgroundColor: EDITORIAL.brandBlueSoft,
              border: `1px solid ${EDITORIAL.brandBlue}`,
              color: EDITORIAL.brandBlue,
              fontWeight: 800,
              fontSize: 17,
            }}
          >
            ليس قائمة أمنيات… بل عقد رسمي!
          </div>
          <h1 style={{ margin: 0, fontSize: 48, lineHeight: 1.2, fontWeight: 900, color: EDITORIAL.ink }}>
            الجدولة تجيب عن: متى ومَن؟
            <br />
            <span style={{ color: EDITORIAL.redline }}>وتحمي المصنع من التوقف الكارثي!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            من لا يختار موعداً للصيانة المخططة، تختار له المعدة موعداً للتوقف المفاجئ بتكلفة <strong>3 إلى 4 أضعاف</strong>!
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
          <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.brandBlue }}>
            طرفا المصافحة في اجتماع الأربعاء/الخميس:
          </div>
          <div style={{ padding: 16, borderRadius: 12, backgroundColor: EDITORIAL.surface }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: EDITORIAL.ink }}>1. الإنتاج (Operations)</div>
            <div style={{ fontSize: 18, color: EDITORIAL.inkMuted, marginTop: 4 }}>
              يوقف المعدة وينظفها ويبردها ويسلمها في النافذة المتفق عليها.
            </div>
          </div>
          <div style={{ padding: 16, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft }}>
            <div style={{ fontSize: 20, fontWeight: 900, color: EDITORIAL.emerald }}>2. الصيانة (Maintenance)</div>
            <div style={{ fontSize: 18, color: EDITORIAL.ink, marginTop: 4 }}>
              تبدأ فوراً وتسلّم المعدة جاهزة في الساعة الموعودة.
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
