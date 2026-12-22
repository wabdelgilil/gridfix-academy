import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME } from '../../design/tokens';

export const Ch02KanbanBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const cardMove1 = interpolate(frame, [25, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cardMove2 = interpolate(frame, [130, 220], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <PmpDossierSheet
      title="لوحة كانبان (Kanban) — التدفق المستمر وضبط WIP"
      sectionTag="AGILE FLOW // KANBAN BOARD"
      sheetLabel="PMP 0.5 // 02"
    >
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 1000 400" style={{ width: '100%', height: 400, direction: 'ltr' }}>
          {/* 3 Columns */}
          {[
            { x: 60, title: 'To Do (الانتظار)', bg: '#F1F5F9', stroke: '#64748B' },
            { x: 370, title: 'Doing (WIP Limit: 2)', bg: '#FEF3C7', stroke: '#D97706' },
            { x: 680, title: 'Done (مكتمل ✓)', bg: '#ECFDF5', stroke: '#064E3B' },
          ].map((col) => (
            <g key={col.title}>
              <rect x={col.x} y="30" width="260" height="310" rx="10" fill={col.bg} stroke={col.stroke} strokeWidth="3" />
              <text x={col.x + 130} y="65" textAnchor="middle" fill={col.stroke} fontSize="19" fontWeight="bold">
                {col.title}
              </text>
              <line x1={col.x + 15} y1="80" x2={col.x + 245} y2="80" stroke={col.stroke} strokeWidth="1.5" />
            </g>
          ))}

          {/* Moving Card 1: To Do -> Doing -> Done */}
          <g transform={`translate(${90 + cardMove1 * 310 + cardMove2 * 310}, 110)`}>
            <rect width="200" height="65" rx="6" fill="#FFFFFF" stroke="#064E3B" strokeWidth="2.5" />
            <text x="100" y="39" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="bold">
              مهمة A: واجهة التقارير
            </text>
          </g>

          {/* Static Card in Doing */}
          <g transform="translate(400, 195)">
            <rect width="200" height="65" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
            <text x="100" y="39" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="bold">
              مهمة B: ربط قاعدة البيانات
            </text>
          </g>

          <text x="500" y="378" textAnchor="middle" fill={PMP_THEME.ink} fontSize="20" fontWeight="bold">
            تحديد حد أقصى للعمل الجاري (WIP Limit) يمنع التكدس ويسرّع التسليم!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
