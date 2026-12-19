import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

function cellColor(score: number): { bg: string; fg: string } {
  if (score >= 15) return { bg: '#D92D20', fg: '#FFFFFF' };
  if (score >= 8) return { bg: '#D97706', fg: '#FFFFFF' };
  if (score >= 4) return { bg: '#EAB308', fg: '#111827' };
  return { bg: '#0D9488', fg: '#FFFFFF' };
}

export const Ch02RiskMatrix5x5: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const probStart = subBeats?.prob ?? 360;
  const consStart = subBeats?.cons ?? 780;
  const heatmapStart = subBeats?.heatmap ?? 1200;

  const eqSpring = spring({ frame, fps, config: { damping: 16 } });
  const probActive = frame >= probStart;
  const consActive = frame >= consStart;
  const showRedZone = frame >= heatmapStart;

  const rows = [5, 4, 3, 2, 1];
  const cols = [1, 2, 3, 4, 5];

  return (
    <EditorialSheet
      courseCode="CMRP 2.1"
      chapterTitle="معادلة الخطر ومصفوفة الـ 25 خلية (P × C)"
      figureCode="FIG 2.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="ISO 31000 // 5×5 RISK MATRIX"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        {/* Formula Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.ink}`,
            borderRadius: 10,
            padding: '16px 28px',
            transform: `scale(${0.96 + 0.04 * eqSpring})`,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 800 }}>
            معادلة الخطر الهندسي:
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              fontFamily: IBM_MONO,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            <span style={{ color: EDITORIAL.redline }}>RISK (1..25)</span>
            <span>=</span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                backgroundColor: probActive ? '#DBEAFE' : '#F3F4F6',
                color: EDITORIAL.brandBlue,
              }}
            >
              PROBABILITY (1..5)
            </span>
            <span>×</span>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 6,
                backgroundColor: consActive ? '#FEE2E2' : '#F3F4F6',
                color: EDITORIAL.redline,
              }}
            >
              CONSEQUENCE (1..5)
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 28, flex: 1 }}>
          {/* 5x5 Matrix */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${EDITORIAL.rule}`,
              borderRadius: 12,
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <div style={{ fontFamily: IBM_MONO, fontSize: 13, color: EDITORIAL.inkMuted, marginBottom: 12 }}>
              PROBABILITY (Y) × CONSEQUENCE (X) // 25 CELLS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, direction: 'ltr' }}>
              {rows.map((p, rIdx) => (
                <div key={p} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div
                    style={{
                      width: 44,
                      fontFamily: IBM_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: probActive ? EDITORIAL.brandBlue : EDITORIAL.inkMuted,
                    }}
                  >
                    P={p}
                  </div>
                  {cols.map((c, cIdx) => {
                    const score = p * c;
                    const colors = cellColor(score);
                    const cellDelay = (rIdx + cIdx) * 4;
                    const op = interpolate(frame, [20 + cellDelay, 36 + cellDelay], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    });
                    const isHot = showRedZone && score >= 15;
                    return (
                      <div
                        key={c}
                        style={{
                          flex: 1,
                          height: 62,
                          borderRadius: 6,
                          backgroundColor: colors.bg,
                          color: colors.fg,
                          opacity: showRedZone ? (isHot ? 1 : 0.35) : op,
                          border: isHot ? `3px solid ${EDITORIAL.ink}` : '1px solid rgba(0,0,0,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontFamily: IBM_MONO,
                          fontSize: 22,
                          fontWeight: 800,
                        }}
                      >
                        {score}
                      </div>
                    );
                  })}
                </div>
              ))}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
                <div style={{ width: 44 }} />
                {cols.map((c) => (
                  <div
                    key={c}
                    style={{
                      flex: 1,
                      textAlign: 'center',
                      fontFamily: IBM_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      color: consActive ? EDITORIAL.redline : EDITORIAL.inkMuted,
                    }}
                  >
                    C={c}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Scale Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, justifyContent: 'center' }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `2px solid ${probActive ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
                borderRadius: 10,
                padding: 22,
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
                AXIS 1 // PROBABILITY OF FAILURE
              </div>
              <h3 style={{ margin: '6px 0 8px', fontSize: 24, fontWeight: 800 }}>
                احتمالية الفشل (1 إلى 5)
              </h3>
              <p style={{ margin: 0, fontSize: 19, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                من <strong>1 (نادر جداً)</strong> أقل من مرة كل 5–10 سنوات، إلى{' '}
                <strong>5 (مستمر)</strong> يتكرر شهرياً أو أسبوعياً.
              </p>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: `2px solid ${consActive ? EDITORIAL.redline : EDITORIAL.rule}`,
                borderRadius: 10,
                padding: 22,
              }}
            >
              <div style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.redline, fontWeight: 700 }}>
                AXIS 2 // CONSEQUENCE SEVERITY
              </div>
              <h3 style={{ margin: '6px 0 8px', fontSize: 24, fontWeight: 800 }}>
                شدة العواقب (1 إلى 5)
              </h3>
              <p style={{ margin: 0, fontSize: 19, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
                من <strong>1 (ضئيل)</strong> بلا توقف، إلى <strong>5 (كارثي)</strong> خسائر بشرية أو
                حريق أو إغلاق المنشأة.
              </p>
            </div>

            <div
              style={{
                backgroundColor: showRedZone ? '#FEF2F2' : '#FFFFFF',
                border: `2px solid ${showRedZone ? EDITORIAL.redline : EDITORIAL.rule}`,
                borderRadius: 10,
                padding: 18,
                fontSize: 19,
                fontWeight: 700,
                color: showRedZone ? EDITORIAL.redline : EDITORIAL.ink,
              }}
            >
              النتيجة: المصفوفة توجه عيون فريق الصيانة فوراً نحو المنطقة الحمراء (15–25).
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
