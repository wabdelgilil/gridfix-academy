import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02ClosingChecklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const bob = Math.sin(frame * 0.09) * 2;
  const items = [
    { label: 'قبول المخرجات', ok: true },
    { label: 'إغلاق العقود', ok: true },
    { label: 'أرشفة الوثائق', ok: true },
    { label: 'نقل الفوائد', ok: true },
    { label: 'تسوية 18k$', ok: false },
    { label: 'توثيق الدروس', ok: false },
  ];
  return (
    <ExecutiveBoardFrame title="قائمة الإغلاق السداسية: 4 من 6 (66.7%) لا تكفي للتوقيع!" statusLabel="66.7% READINESS" statusColor={PMP_THEME.gold} sheetLabel="PMP 8.1 // 02 / 05">
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <CartoonCharacter x={165} y={295} bob={bob} scale={0.96} role="pm" mood="focused" facing="right" holding="clipboard" />
          <g opacity={enter}>
            <rect x={315} y={65} width={815} height={280} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <text x={722} y={108} textAnchor="middle" fill={PMP_THEME.gold} fontSize={17} fontWeight={900} fontFamily={IBM_MONO}>6-POINT CLOSURE AUDIT (4/6 = HOLD)</text>
            {items.map((it, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const x = 350 + col * 255;
              const y = 135 + row * 95;
              return (
                <g key={it.label} transform={`translate(${x}, ${y})`}>
                  <rect x={0} y={0} width={235} height={72} rx={10} fill="#1E293B" stroke={it.ok ? PMP_THEME.emerald : '#EF4444'} strokeWidth={2.5} />
                  <text x={117} y={44} textAnchor="middle" fill={it.ok ? '#A7F3D0' : '#FCA5A5'} fontSize={16} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
                    {`${it.ok ? '✓' : '✕'} ${it.label}`}
                  </text>
                </g>
              );
            })}
          </g>
          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            أغلق كل العقود وسوِّ الفواتير المعلقة قبل تسريح الفريق!
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
