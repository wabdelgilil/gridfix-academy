import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookSkillsGap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 8, fps, config: { damping: 17 } });

  return (
    <EditorialSheet
      courseCode="CMRP 5.2"
      chapterTitle="تحليل الفجوة المهارية: سد الفجوة لا دورات عشوائية"
      figureCode="FIG 5.2.1"
      sheetLabel="SHEET 01 / 05"
      referenceNote="SKILLS GAP ANALYSIS • TARGETED TRAINING"
    >
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'inline-block', alignSelf: 'flex-start', padding: '6px 14px', borderRadius: 6, backgroundColor: EDITORIAL.brandBlueSoft, color: EDITORIAL.brandBlue, fontWeight: 800, fontSize: 17 }}>
            حكمة القيادة الصناعية
          </div>
          <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1.25, fontWeight: 900, color: EDITORIAL.ink }}>
            «ماذا لو لم ندربهم وبقوا؟»
          </h1>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            تكلفة الكادر غير المؤهل من <strong>وفيات الرضع</strong> وتلف المعدات والحوادث تفوق ميزانية التدريب بعشرات الأضعاف.
          </p>
        </div>
        <div style={{ opacity: p, backgroundColor: '#FFFFFF', borderRadius: 16, border: `2px solid ${EDITORIAL.rule}`, padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.brandBlue }}>معادلة تحليل الفجوة المهارية:</div>
          <div style={{ padding: 16, borderRadius: 10, backgroundColor: EDITORIAL.surface, fontSize: 20, fontWeight: 800 }}>1. الجدارة المطلوبة (ليزر / اهتزاز / LOTO)</div>
          <div style={{ padding: 16, borderRadius: 10, backgroundColor: EDITORIAL.surface, fontSize: 20, fontWeight: 800 }}>2. المستوى الفعلي الحالي للفني</div>
          <div style={{ padding: 16, borderRadius: 10, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 20, fontWeight: 900, color: EDITORIAL.emerald }}>3. تدريب موجه لسد الفجوة فقط!</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
