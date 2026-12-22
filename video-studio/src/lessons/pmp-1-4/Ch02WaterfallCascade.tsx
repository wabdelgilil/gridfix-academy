import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02WaterfallCascade: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const flowDash = -(frame * 2.8) % 32;
  const bounceX = interpolate((frame % 90) / 90, [0, 0.5, 1], [680, 620, 680]);

  const terraces = [
    { x: 60, y: 70, w: 230, lbl: '1. متطلبات ثابتة', sub: 'عقد ومواصفات واضحة', c: '#0F172A' },
    { x: 310, y: 145, w: 230, lbl: '2. تصميم معتمد', sub: 'مخططات هندسية مقفلة', c: '#0369A1' },
    { x: 560, y: 220, w: 230, lbl: '3. بناء وتنفيذ', sub: 'خرسانة أو خطوط إنتاج', c: '#047857' },
    { x: 810, y: 295, w: 240, lbl: '4. تسليم نهائي', sub: 'تشغيل كامل للمشروع', c: PMP_THEME.emeraldDeep },
  ];

  return (
    <PmpDossierSheet
      title="متى نختار الشلال التنبؤي (Waterfall)؟"
      sectionTag="PREDICTIVE CASCADE"
      sheetLabel="PMP 1.4 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }} opacity={enter}>
          {/* 4 Descending River Lock Terraces + Cascading Waterfall Streams */}
          {terraces.map((t, idx) => (
            <g key={idx}>
              {/* Stone/Concrete Terrace */}
              <rect x={t.x} y={t.y} width={t.w} height={68} rx={6} fill={t.c} stroke={PMP_THEME.gold} strokeWidth={2.5} />
              <rect x={t.x} y={t.y + 68} width={t.w} height={375 - (t.y + 68)} fill="#E2E8F0" opacity={0.45} />
              <text x={t.x + t.w / 2} y={t.y + 28} textAnchor="middle" fill="#FFFFFF" fontSize={18} fontWeight={800} fontFamily={IBM_ARABIC}>
                {t.lbl}
              </text>
              <text x={t.x + t.w / 2} y={t.y + 52} textAnchor="middle" fill="#CBD5E1" fontSize={13} fontFamily={IBM_ARABIC}>
                {t.sub}
              </text>

              {/* Waterfall Cascade Stream into Next Step */}
              {idx < 3 && (
                <g>
                  <path
                    d={`M ${t.x + t.w} ${t.y + 26} Q ${t.x + t.w + 35} ${t.y + 26}, ${t.x + t.w + 35} ${t.y + 82} L ${t.x + t.w + 35} ${t.y + 100}`}
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth={12}
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${t.x + t.w} ${t.y + 26} Q ${t.x + t.w + 35} ${t.y + 26}, ${t.x + t.w + 35} ${t.y + 100}`}
                    fill="none"
                    stroke="#BAE6FD"
                    strokeWidth={4}
                    strokeDasharray="10,6"
                    strokeDashoffset={flowDash}
                  />
                </g>
              )}
            </g>
          ))}

          {/* Completed Building on Final Terrace */}
          <g transform="translate(1080, 235)">
            <rect x={0} y={0} width={72} height={128} rx={4} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.gold} strokeWidth={2.5} />
            <rect x={14} y={18} width={16} height={18} fill="#BAE6FD" />
            <rect x={42} y={18} width={16} height={18} fill="#BAE6FD" />
            <rect x={14} y={50} width={16} height={18} fill="#BAE6FD" />
            <rect x={42} y={50} width={16} height={18} fill="#BAE6FD" />
            <text x={36} y={-12} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={13} fontWeight={900} fontFamily={IBM_MONO}>
              TURNKEY
            </text>
          </g>

          {/* Red Warning Sign: Why Going Backward Against Waterfall is Costly! */}
          <g transform={`translate(${bounceX}, 105)`}>
            <path d="M 110 25 Q 40 -15, -20 20" fill="none" stroke="#DC2626" strokeWidth={4} strokeDasharray="7,5" />
            <polygon points="-25,10 -35,28 -14,28" fill="#DC2626" />
            <rect x={-10} y={-38} width={220} height={36} rx={18} fill="#FEF2F2" stroke="#DC2626" strokeWidth={2} />
            <text x={100} y={-14} textAnchor="middle" fill="#DC2626" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
              الرجوع للخلف مكلف جداً! ($$$)
            </text>
          </g>

          {/* Bottom Callout */}
          <text x={600} y={425} textAnchor="middle" fill={PMP_THEME.ink} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
            مناسب عندما تكون المتطلبات واضحة ومستقرة تماماً والتعديل بعد البناء باهظ التكلفة
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
