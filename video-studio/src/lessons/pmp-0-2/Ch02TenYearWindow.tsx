import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { PMP_THEME } from '../../design/tokens';

export const Ch02TenYearWindow: React.FC = () => {
  const frame = useCurrentFrame();

  const windowSlide = interpolate(frame, [20, 140], [0, 1], { extrapolateRight: 'clamp' });
  const overlapHighlight = interpolate(frame, [160, 220], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <PmpDossierSheet
      title="نافذة الـ 10 سنوات وفخ تداخل المشاريع"
      sectionTag="TIMELINE RULE // NO DOUBLE COUNTING"
      sheetLabel="PMP 0.2 // 02"
    >
      <div style={{ flex: 1, display: 'flex', padding: '20px 36px', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 1080 460" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Timeline Axis */}
          <line x1="60" y1="320" x2="1020" y2="320" stroke="#0F172A" strokeWidth="4" />
          {[2014, 2016, 2018, 2020, 2022, 2024, 2026].map((yr, i) => {
            const x = 100 + i * 145;
            return (
              <g key={yr}>
                <line x1={x} y1="310" x2={x} y2="332" stroke="#0F172A" strokeWidth="3" />
                <text x={x} y="362" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="bold">
                  {yr}
                </text>
              </g>
            );
          })}

          {/* Expired Project (<2016 — Faded Out) */}
          <g opacity={0.35}>
            <rect x="75" y="190" width="130" height="44" fill="#EF4444" />
            <text x="140" y="218" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="bold">
              خارج النطاق (&gt;10Y)
            </text>
          </g>

          {/* 10-Year Sliding Window Frame (2016 - 2026) */}
          <rect
            x={245}
            y="60"
            width={740 * windowSlide}
            height="250"
            fill="rgba(16,185,129,0.08)"
            stroke="#064E3B"
            strokeWidth="3"
            strokeDasharray="10 6"
          />
          {windowSlide > 0.5 && (
            <text x="615" y="45" textAnchor="middle" fill="#064E3B" fontSize="22" fontWeight="bold">
              نافذة الـ 10 سنوات المقبولة (آخر 10 سنوات فقط)
            </text>
          )}

          {/* Overlapping Projects A & B */}
          <g opacity={windowSlide}>
            <rect x="400" y="120" width="320" height="44" fill="#064E3B" />
            <text x="560" y="148" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="bold">
              مشروع A (12 شهراً)
            </text>

            <rect x="550" y="182" width="310" height="44" fill="#0284C7" />
            <text x="705" y="210" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="bold">
              مشروع B (12 شهراً)
            </text>
          </g>

          {/* Overlap Warning Zone */}
          {overlapHighlight > 0.2 && (
            <g opacity={overlapHighlight}>
              <rect x="550" y="110" width="170" height="128" fill="rgba(239,68,68,0.18)" stroke="#DC2626" strokeWidth="3" />
              <text x="635" y="268" textAnchor="middle" fill="#DC2626" fontSize="19" fontWeight="bold">
                التداخل الزمني يُحسب مرة واحدة فقط! (الإجمالي = 18 شهراً لا 24)
              </text>
            </g>
          )}

          <text x="540" y="420" textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize="20" fontWeight="bold">
            ملاحظة: الشهر المتداخل بين مشروعين لا يتضاعف في عداد الخبرة!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
