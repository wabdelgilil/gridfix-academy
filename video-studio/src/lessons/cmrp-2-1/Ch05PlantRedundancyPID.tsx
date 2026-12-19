import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ScadaFrame } from '../../design/ScadaFrame';
import { IBM_MONO, SCADA } from '../../design/tokens';

export const Ch05PlantRedundancyPID: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const standbyStart = subBeats?.standby ?? 960;
  const hasStandby = frame >= standbyStart;

  const standbySpring = spring({
    frame: Math.max(0, frame - standbyStart),
    fps,
    config: { damping: 14 },
  });

  const flowOffset = (frame * 3) % 24;
  const statusColor = hasStandby ? SCADA.emerald : SCADA.red;

  return (
    <ScadaFrame
      title="مخطط P&ID الحي: خط البسترة — كيف تغيّر الازدواجية حرجية نفس المضخة؟"
      unitCode="P&ID // LINE-PST-04"
      statusLabel={hasStandby ? '1+1 REDUNDANT ACTIVE' : 'SINGLE POINT OF FAILURE'}
      statusColor={statusColor}
      sheetLabel="SHEET 05 / 07"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.65fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 28,
        }}
      >
        {/* Live P&ID Schematic Canvas */}
        <div
          style={{
            backgroundColor: '#0A0F14',
            border: `1.5px solid ${SCADA.border}`,
            borderRadius: 12,
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: IBM_MONO, fontSize: 15 }}>
            <span style={{ color: SCADA.muted }}>PASTEURIZATION FEED LOOP</span>
            <span style={{ color: statusColor, fontWeight: 700 }}>
              {hasStandby ? 'BACKUP PUMP P-101B ONLINE' : 'NO STANDBY INSTALLED'}
            </span>
          </div>

          <svg
            viewBox="0 0 820 420"
            style={{ width: '100%', height: 'auto', direction: 'ltr' }}
          >
            {/* Tank TK-101 */}
            <rect x="30" y="135" width="95" height="150" rx="10" fill="#131C26" stroke="#64748B" strokeWidth="3" />
            <rect x="36" y="190" width="83" height="89" rx="4" fill="#0284C7" opacity="0.5" />
            <text x="77" y="170" fill="#E2E8F0" fontSize="16" fontFamily={IBM_MONO} textAnchor="middle" fontWeight="700">
              TK-101
            </text>

            {/* Main Inlet Pipe */}
            <line x1="125" y1="210" x2="230" y2="210" stroke="#38BDF8" strokeWidth="7" />
            <line
              x1="125"
              y1="210"
              x2="230"
              y2="210"
              stroke="#E0F2FE"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              strokeDashoffset={-flowOffset}
            />

            {/* Top Branch P-101A */}
            <path d="M 230 210 L 230 110 L 380 110" fill="none" stroke={hasStandby ? '#38BDF8' : SCADA.red} strokeWidth="7" />
            <circle cx="425" cy="110" r="40" fill="#111923" stroke={hasStandby ? '#38BDF8' : SCADA.red} strokeWidth="4" />
            <polygon points="412,92 450,110 412,128" fill={hasStandby ? '#38BDF8' : SCADA.red} />
            <text x="425" y="52" fill="#F8FAFC" fontSize="17" fontFamily={IBM_MONO} textAnchor="middle" fontWeight="700">
              P-101A (MAIN)
            </text>
            <path d="M 465 110 L 605 110 L 605 210" fill="none" stroke={hasStandby ? '#38BDF8' : SCADA.red} strokeWidth="7" />

            {/* Bottom Branch P-101B (Standby) */}
            <g style={{ opacity: hasStandby ? interpolate(standbySpring, [0, 1], [0.25, 1]) : 0.28 }}>
              <path
                d="M 230 210 L 230 315 L 380 315"
                fill="none"
                stroke={hasStandby ? SCADA.emerald : '#475569'}
                strokeWidth={hasStandby ? 7 : 3}
                strokeDasharray={hasStandby ? undefined : '10 8'}
              />
              <circle
                cx="425"
                cy="315"
                r="40"
                fill="#111923"
                stroke={hasStandby ? SCADA.emerald : '#475569'}
                strokeWidth={hasStandby ? 4 : 2}
                strokeDasharray={hasStandby ? undefined : '8 6'}
              />
              <polygon points="412,297 450,315 412,333" fill={hasStandby ? SCADA.emerald : '#475569'} />
              <text
                x="425"
                y="382"
                fill={hasStandby ? SCADA.emerald : '#64748B'}
                fontSize="17"
                fontFamily={IBM_MONO}
                textAnchor="middle"
                fontWeight="700"
              >
                {hasStandby ? 'P-101B (STANDBY READY)' : 'NO STANDBY PUMP'}
              </text>
              <path
                d="M 465 315 L 605 315 L 605 210"
                fill="none"
                stroke={hasStandby ? SCADA.emerald : '#475569'}
                strokeWidth={hasStandby ? 7 : 3}
                strokeDasharray={hasStandby ? undefined : '10 8'}
              />
            </g>

            {/* Outlet to Heat Exchanger */}
            <line x1="605" y1="210" x2="670" y2="210" stroke="#38BDF8" strokeWidth="7" />
            <rect x="670" y="135" width="120" height="150" rx="10" fill="#131C26" stroke="#64748B" strokeWidth="3" />
            <path
              d="M 690 175 L 770 175 L 690 210 L 770 210 L 690 245 L 770 245"
              fill="none"
              stroke={SCADA.amber}
              strokeWidth="4"
            />
            <text x="730" y="315" fill="#E2E8F0" fontSize="16" fontFamily={IBM_MONO} textAnchor="middle" fontWeight="700">
              HX-201 LINE
            </text>
          </svg>

          <div
            style={{
              backgroundColor: '#121922',
              border: `1px solid ${SCADA.border}`,
              borderRadius: 8,
              padding: '14px 20px',
              fontSize: 22,
              fontWeight: 700,
              color: SCADA.text,
            }}
          >
            القاعدة الهندسية: الحرجية صفة الوظيفة وسياق التشغيل... لا صفة الحديد!
          </div>
        </div>

        {/* Right Live Classification Card */}
        <div
          style={{
            backgroundColor: SCADA.panel,
            border: `2px solid ${statusColor}`,
            borderRadius: 12,
            padding: 28,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: SCADA.muted }}>
              LIVE ASSET CLASSIFICATION
            </div>
            <div
              style={{
                marginTop: 18,
                display: 'inline-block',
                padding: '12px 24px',
                borderRadius: 8,
                backgroundColor: hasStandby ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.18)',
                border: `2px solid ${statusColor}`,
                fontFamily: IBM_MONO,
                fontSize: 42,
                fontWeight: 900,
                color: statusColor,
              }}
            >
              {hasStandby ? 'TIER B' : 'TIER A'}
            </div>
            <h3 style={{ margin: '18px 0 8px', fontSize: 28, fontWeight: 800 }}>
              {hasStandby ? 'توافر بديل يمتص الصدمة' : 'نقطة فشل مفردة (SPOF)'}
            </h3>
            <p style={{ margin: 0, fontSize: 21, color: SCADA.muted, lineHeight: 1.6 }}>
              {hasStandby
                ? 'تعطل P-101A لا يوقف خط البسترة لأن P-101B يدخل الخدمة تلقائياً.'
                : 'أي عطل في P-101A يوقف خط البسترة بالكامل فوراً.'}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ borderTop: `1px solid ${SCADA.border}`, paddingTop: 16 }}>
              <div style={{ fontSize: 16, color: SCADA.muted }}>التكتيك الهندسي:</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>
                {hasStandby ? 'صيانة وقائية دورية (PM)' : 'مراقبة مشروطة مستمرة (CBM)'}
              </div>
            </div>
            <div style={{ borderTop: `1px solid ${SCADA.border}`, paddingTop: 16 }}>
              <div style={{ fontSize: 16, color: SCADA.muted }}>سياسة المخزون:</div>
              <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, color: statusColor }}>
                {hasStandby ? 'مخزون قياسي (Min/Max)' : 'قطع غيار تأمينية مخصصة'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </ScadaFrame>
  );
};
