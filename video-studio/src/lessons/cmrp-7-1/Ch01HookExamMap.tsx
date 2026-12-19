import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookExamMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 8, fps, config: { damping: 17 } });

  return (
    <EditorialSheet courseCode="CMRP 7.1" chapterTitle="خريطة امتحان CMRP الحقيقي (110 أسئلة / 150 دقيقة)" figureCode="FIG 7.1.1" sheetLabel="SHEET 01 / 05" referenceNote="SMRP EXAM BLUEPRINT • NO GUESS PENALTY">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'inline-block', alignSelf: 'flex-start', padding: '6px 14px', borderRadius: 6, backgroundColor: EDITORIAL.brandBlueSoft, color: EDITORIAL.brandBlue, fontWeight: 800, fontSize: 17 }}>
            المحطة الأخيرة قبل دخول قاعة الامتحان
          </div>
          <h1 style={{ margin: 0, fontSize: 44, lineHeight: 1.25, fontWeight: 900, color: EDITORIAL.ink }}>
            110 أسئلة سيناريو في 150 دقيقة
            <br />
            <span style={{ color: EDITORIAL.emerald }}>82 ثانية فقط لكل سؤال!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 23, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            كلها سيناريوهات عملية لا حفظ مصطلحات مجرد، ولا يوجد أي خصم على الإجابة الخاطئة!
          </p>
        </div>
        <div style={{ opacity: p, backgroundColor: '#FFFFFF', borderRadius: 16, border: `2px solid ${EDITORIAL.rule}`, padding: 24, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 19, fontWeight: 800 }}>
          <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue }}>OFFICIAL SMRP DISTRIBUTION</div>
          <div>• موثوقية المعدات: 33 سؤالاً</div>
          <div>• إدارة العمل: 25 سؤالاً</div>
          <div>• الأعمال والإدارة: 22 سؤالاً</div>
          <div>• موثوقية العمليات: 16 سؤالاً</div>
          <div>• التنظيم والقيادة: 14 سؤالاً</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
