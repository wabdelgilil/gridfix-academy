import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

export const Ch01HookCultureTrap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 8, fps, config: { damping: 17 } });

  return (
    <EditorialSheet courseCode="CMRP 5.3" chapterTitle="القيادة وإدارة التغيير الثقافي (Change Management)" figureCode="FIG 5.3.1" sheetLabel="SHEET 01 / 05" referenceNote="CULTURE & CHANGE MANAGEMENT">
      <div style={{ flex: 1, width: '100%', height: '100%', padding: 28, boxSizing: 'border-box', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 32, alignItems: 'center', direction: 'rtl' }}>
        <div style={{ opacity: p, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'inline-block', alignSelf: 'flex-start', padding: '6px 14px', borderRadius: 6, backgroundColor: EDITORIAL.redlineSoft, color: EDITORIAL.redline, fontWeight: 800, fontSize: 17 }}>
            لماذا تفشل معظم مشاريع CMMS والاعتمادية؟
          </div>
          <h1 style={{ margin: 0, fontSize: 46, lineHeight: 1.2, fontWeight: 900, color: EDITORIAL.ink }}>
            ليس عيباً في البرمجيات…
            <br />
            <span style={{ color: EDITORIAL.brandBlue }}>بل في إدارة التغيير الثقافي!</span>
          </h1>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.65, color: EDITORIAL.inkMuted }}>
            لا تُفرض الموثوقية بالقرارات الفوقية، بل تُقاد عبر مراحل منهجية تغير سلوك الأفراد أولاً.
          </p>
        </div>
        <div style={{ opacity: p, backgroundColor: '#FFFFFF', borderRadius: 16, border: `2px solid ${EDITORIAL.rule}`, padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: EDITORIAL.brandBlue }}>محركا التغيير الناجح:</div>
          <div style={{ padding: 16, borderRadius: 12, backgroundColor: EDITORIAL.brandBlueSoft, fontSize: 21, fontWeight: 800 }}>1. نموذج كوتر (Kotter): قيادة المؤسسة بـ 8 خطوات</div>
          <div style={{ padding: 16, borderRadius: 12, backgroundColor: EDITORIAL.emeraldSoft, fontSize: 21, fontWeight: 800, color: EDITORIAL.emerald }}>2. نموذج أدكار (ADKAR): علاج مقاومة كل فرد</div>
        </div>
      </div>
    </EditorialSheet>
  );
};
