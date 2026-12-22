import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch05OutroPmp43: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const b1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const b2 = spring({ frame: frame - 35, fps, config: SPRING_CRISP });
  const b3 = spring({ frame: frame - 60, fps, config: SPRING_CRISP });
  const cta = spring({ frame: frame - 90, fps, config: SPRING_CRISP });

  return (
    <PmpDossierSheet
      title="ثلاثة مفاتيح تحفظها للامتحان والواقع"
      sectionTag="QUICK RECAP // GRIDFIX.NET"
      sheetLabel="SCENE 05 / 05"
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '32px 52px',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', gap: 22 }}>
          {[
            { s: b1, icon: '📐', formula: 'EV ÷ PV / AC', label: 'ابدأ دائماً بـ EV في البسط' },
            { s: b2, icon: '🔀', formula: 'SPI & CPI < 1', label: 'عالج السبب ثم Fast Tracking' },
            { s: b3, icon: '🚨', formula: 'TCPI > 1.10', label: 'إنذار عجز — ارفع للراعي فوراً' },
          ].map((card) => (
            <div
              key={card.formula}
              style={{
                flex: 1,
                opacity: card.s,
                transform: `translateY(${(1 - card.s) * 24}px)`,
                border: `2px solid ${PMP_THEME.emeraldDeep}`,
                backgroundColor: '#FFFFFF',
                padding: 26,
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 44 }}>{card.icon}</div>
              <div
                style={{
                  fontFamily: IBM_MONO,
                  fontSize: 22,
                  fontWeight: 800,
                  color: PMP_THEME.emeraldDeep,
                  marginTop: 12,
                  direction: 'ltr',
                }}
              >
                {card.formula}
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, color: PMP_THEME.ink, marginTop: 10 }}>
                {card.label}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            opacity: cta,
            transform: `scale(${0.95 + 0.05 * cta})`,
            backgroundColor: PMP_THEME.emeraldDeep,
            color: '#FFFFFF',
            padding: '24px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800 }}>
            جرّب حاسبة EVM واستوديو الـ 12 نموذجاً وكويز الدرس مجاناً الآن
          </div>
          <div
            style={{
              backgroundColor: PMP_THEME.goldBright,
              color: '#0F172A',
              padding: '10px 24px',
              fontSize: 22,
              fontWeight: 900,
              direction: 'ltr',
            }}
          >
            academy.gridfix.net
          </div>
        </div>
      </div>
    </PmpDossierSheet>
  );
};
