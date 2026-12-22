import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch04ScrumVsKanban: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - 20, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet title="متى تختار Scrum ومتى تختار Kanban؟" sectionTag="AGILE DECISION" sheetLabel="PMP 0.5 // 04 / 05">
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', gap: 32, alignItems: 'center', opacity: s }}>
        <div style={{ flex: 1, border: `2.5px solid ${PMP_THEME.emeraldDeep}`, backgroundColor: '#ECFDF5', padding: 28, textAlign: 'center' }}>
          <div style={{ fontSize: 32 }}>🔄</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: PMP_THEME.emeraldDeep, marginTop: 10 }}>Scrum</div>
          <div style={{ fontSize: 19, color: PMP_THEME.ink, marginTop: 12 }}>
            إيقاع سبرنت ثابت (1–4 أسابيع) + أدوار محددة + تسليم مجمّع.
          </div>
        </div>
        <div style={{ flex: 1, border: `2.5px solid ${PMP_THEME.gold}`, backgroundColor: '#FEF3C7', padding: 28, textAlign: 'center' }}>
          <div style={{ fontSize: 32 }}>📋</div>
          <div style={{ fontSize: 26, fontWeight: 900, color: PMP_THEME.gold, marginTop: 10 }}>Kanban</div>
          <div style={{ fontSize: 19, color: PMP_THEME.ink, marginTop: 12 }}>
            تدفق مستمر وطلبات يومية متغيرة + ضبط WIP لتقليل الانتظار.
          </div>
        </div>
      </div>
    </PmpDossierSheet>
  );
};
