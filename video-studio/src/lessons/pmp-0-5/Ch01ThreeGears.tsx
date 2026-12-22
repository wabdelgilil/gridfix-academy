import React from 'react';
import { useCurrentFrame } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME } from '../../design/tokens';

export const Ch01ThreeGears: React.FC = () => {
  const frame = useCurrentFrame();
  const rot1 = (frame * 2) % 360;
  const rot2 = -(frame * 2) % 360;
  const rot3 = (frame * 2) % 360;

  return (
    <ExecutiveBoardFrame
      title="كيف تدرس PMP بذكاء؟ المثلث الذهبي للمراجع الثلاثة"
      statusLabel="STUDY ENGINE"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 0.5 // 01"
    >
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', gap: 32, alignItems: 'center' }}>
        {/* Left: 3 Meshing Animated Gears */}
        <svg viewBox="0 0 440 380" style={{ width: 450, height: 380, direction: 'ltr' }}>
          {/* Gear 1: PMBOK 8 */}
          <g transform={`translate(150, 145) rotate(${rot1})`}>
            <circle cx="0" cy="0" r="74" fill="#064E3B" stroke="#10B981" strokeWidth="10" strokeDasharray="18 10" />
            <circle cx="0" cy="0" r="46" fill="#0B1320" />
          </g>
          <text x="150" y="142" textAnchor="middle" fill="#10B981" fontSize="16" fontWeight="bold">PMBOK 8</text>
          <text x="150" y="164" textAnchor="middle" fill="#CBD5E1" fontSize="12">المعرفة والقيمة</text>

          {/* Gear 2: Agile Practice Guide */}
          <g transform={`translate(290, 145) rotate(${rot2})`}>
            <circle cx="0" cy="0" r="66" fill="#1E293B" stroke="#38BDF8" strokeWidth="10" strokeDasharray="16 9" />
            <circle cx="0" cy="0" r="40" fill="#0B1320" />
          </g>
          <text x="290" y="142" textAnchor="middle" fill="#38BDF8" fontSize="15" fontWeight="bold">Agile Guide</text>
          <text x="290" y="164" textAnchor="middle" fill="#CBD5E1" fontSize="12">المرونة والتكيّف</text>

          {/* Gear 3: ECO 2026 */}
          <g transform={`translate(220, 270) rotate(${rot3})`}>
            <circle cx="0" cy="0" r="66" fill="#78350F" stroke="#F59E0B" strokeWidth="10" strokeDasharray="16 9" />
            <circle cx="0" cy="0" r="40" fill="#0B1320" />
          </g>
          <text x="220" y="267" textAnchor="middle" fill="#F59E0B" fontSize="16" fontWeight="bold">ECO 2026</text>
          <text x="220" y="289" textAnchor="middle" fill="#FEF3C7" fontSize="12">بوصلة الامتحان</text>
        </svg>

        {/* Right: Concise Visual Roles */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {[
            { t: '1. PMBOK Guide 8', d: 'يعطيك المبادئ ومجالات الأداء والتركيز على القيمة.', c: PMP_THEME.emerald },
            { t: '2. Agile Practice Guide', d: 'يعطيك عقلية Scrum وKanban وسرعة التكيّف مع التغيير.', c: '#38BDF8' },
            { t: '3. ECO 2026', d: 'يخبرك بالضبط: ما هي الـ 26 مهمة التي تُسأل عنها في الامتحان!', c: PMP_THEME.goldBright },
          ].map((b) => (
            <div
              key={b.t}
              style={{
                borderRight: `6px solid ${b.c}`,
                backgroundColor: PMP_THEME.warRoomPanel,
                padding: '18px 22px',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: b.c }}>{b.t}</div>
              <div style={{ fontSize: 17, color: PMP_THEME.warRoomText, marginTop: 6 }}>{b.d}</div>
            </div>
          ))}
        </div>
      </div>
    </ExecutiveBoardFrame>
  );
};
