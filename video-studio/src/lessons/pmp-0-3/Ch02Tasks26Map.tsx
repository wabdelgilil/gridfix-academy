import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME } from '../../design/tokens';

export const Ch02Tasks26Map: React.FC = () => {
  const frame = useCurrentFrame();
  const lit = Math.floor(interpolate(frame, [15, 450], [0, 26], { extrapolateRight: 'clamp' }));

  const groups = [
    { name: 'الأفراد (8 مهام — 33%)', count: 8, offset: 0, c: '#0284C7' },
    { name: 'العمليات (10 مهام — 41%)', count: 10, offset: 8, c: '#064E3B' },
    { name: 'بيئة الأعمال (8 مهام — 26%)', count: 8, offset: 18, c: '#D97706' },
  ];

  return (
    <PmpDossierSheet title="المهام الـ 26 في مخطط ECO 2026" sectionTag="26 EXAM TASKS" sheetLabel="PMP 0.3 // 02 / 05">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px 44px', justifyContent: 'center', gap: 22 }}>
        {groups.map((g) => (
          <div key={g.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
            <div style={{ width: 290, fontSize: 20, fontWeight: 800, color: g.c }}>{g.name}</div>
            <div style={{ flex: 1, display: 'flex', gap: 10 }}>
              {Array.from({ length: g.count }).map((_, i) => {
                const isLit = g.offset + i < lit;
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 48,
                      border: `2px solid ${g.c}`,
                      backgroundColor: isLit ? g.c : '#FFF',
                      color: isLit ? '#FFF' : g.c,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: 16,
                    }}
                  >
                    T{g.offset + i + 1}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        <div style={{ fontSize: 19, fontWeight: 700, color: PMP_THEME.inkMuted, textAlign: 'center', marginTop: 8 }}>
          كل مهمة تمثل سلوكاً عملياً يُختبر بسيناريو «ماذا تفعل أولاً؟»
        </div>
      </div>
    </PmpDossierSheet>
  );
};
