import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { MachinedPump3D } from '../../design/MachinedPump3D';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch01HookAndBudget: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const drainStart = subBeats?.drain ?? 210;
  const contrastStart = subBeats?.contrast ?? 630;

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const cardSpring = spring({ frame: Math.max(0, frame - 25), fps, config: { damping: 16 } });

  const wasteProgress = interpolate(frame, [drainStart, drainStart + 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const highlightA = interpolate(frame, [contrastStart, contrastStart + 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const budgetWastedPct = Math.round(wasteProgress * 62);
  const criticalLeftPct = 100 - budgetWastedPct;

  return (
    <EditorialSheet
      courseCode="CMRP 2.1"
      chapterTitle="المعضلة: لماذا تُدمر المساواة في الصيانة ميزانية المصنع؟"
      figureCode="FIG 2.1"
      sheetLabel="SHEET 01 / 07"
      referenceNote="SMRP PILLAR 1 & 2 • ISO 31000 RISK"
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
          gap: 28,
          opacity: titleOp,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue }}>
              01 // THE EQUAL-MAINTENANCE TRAP
            </div>
            <h1 style={{ margin: '6px 0 0', fontSize: 44, fontWeight: 800, color: EDITORIAL.ink }}>
              هل المساواة بين كل المعدات عدل أم كارثة؟
            </h1>
          </div>
          <div
            style={{
              padding: '10px 18px',
              backgroundColor: EDITORIAL.ink,
              color: '#fff',
              fontFamily: IBM_MONO,
              fontSize: 18,
              fontWeight: 700,
              borderRadius: 6,
            }}
          >
            ASSET CRITICALITY = P × C
          </div>
        </div>

        {/* Comparison Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 28,
            flex: 1,
            transform: `translateY(${(1 - cardSpring) * 24}px)`,
          }}
        >
          {/* Tier C Fan */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `2px solid ${EDITORIAL.rule}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 4,
                    backgroundColor: '#E6F4F1',
                    color: '#0D6E5C',
                  }}
                >
                  TIER C // AUXILIARY FAN ($200)
                </span>
                <span style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.inkMuted }}>
                  FAN-AUX-09
                </span>
              </div>
              <h2 style={{ margin: '14px 0 8px', fontSize: 28, fontWeight: 700 }}>
                مروحة تهوية فرعية
              </h2>
              <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.5 }}>
                عطلها لا يوقف خط الإنتاج، وتكلفتها بسيطة، وبديلها متوفر في السوق فوراً.
              </p>
            </div>

            {/* Budget Drain Bar */}
            <div
              style={{
                backgroundColor: EDITORIAL.paper,
                border: `1px solid ${EDITORIAL.rule}`,
                borderRadius: 8,
                padding: 18,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 17,
                  fontWeight: 700,
                  marginBottom: 10,
                }}
              >
                <span>استنزاف ساعات الفنيين والميزانية</span>
                <span style={{ fontFamily: IBM_MONO, color: EDITORIAL.amber }}>
                  {budgetWastedPct}% WASTED
                </span>
              </div>
              <div
                style={{
                  height: 16,
                  backgroundColor: '#E5E0D5',
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${budgetWastedPct}%`,
                    height: '100%',
                    backgroundColor: EDITORIAL.amber,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Tier A Pasteurization Pump */}
          <div
            style={{
              backgroundColor: highlightA > 0.2 ? '#FFF5F5' : '#FFFFFF',
              border: `2.5px solid ${highlightA > 0.2 ? EDITORIAL.redline : EDITORIAL.rule}`,
              borderRadius: 12,
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 14,
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 4,
                    backgroundColor: '#FDE8EA',
                    color: EDITORIAL.redline,
                  }}
                >
                  TIER A // SINGLE POINT OF FAILURE
                </span>
                <span style={{ fontFamily: IBM_MONO, fontSize: 14, color: EDITORIAL.redline }}>
                  P-101A
                </span>
              </div>
              <h2 style={{ margin: '14px 0 8px', fontSize: 28, fontWeight: 700 }}>
                مضخة خط البسترة الرئيسية (بدون بديل)
              </h2>
              <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.5 }}>
                عطلها يوقف المصنع بالكامل — لكنها تترك مكشوفة عندما تتساوى الميزانية!
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
              <div style={{ width: 170, height: 155 }}>
                <MachinedPump3D
                  impellerDeg={frame * 4}
                  flowOffset={frame * 2}
                  mode={highlightA > 0.2 ? 'fault' : 'healthy'}
                  width={170}
                  height={155}
                  sensorLabel="P-101A"
                />
              </div>
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${EDITORIAL.redline}`,
                  borderRadius: 8,
                  padding: 16,
                }}
              >
                <div style={{ fontSize: 16, color: EDITORIAL.inkMuted }}>
                  التغطية المتبقية للأصول الحرجة:
                </div>
                <div
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 34,
                    fontWeight: 800,
                    color: EDITORIAL.redline,
                    marginTop: 4,
                  }}
                >
                  {criticalLeftPct}% EXPOSED
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
