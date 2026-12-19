import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL } from '../../design/tokens';

const RIBS = [
  { label: 'الآلة (Machine)', detail: 'عيوب التصميم والمكونات', x: 250, y: 70, top: true, color: '#2563EB', delay: 20 },
  { label: 'الإنسان (Man)', detail: 'المهارات والتدريب والإجهاد', x: 480, y: 70, top: true, color: '#0D9488', delay: 45 },
  { label: 'المادة (Material)', detail: 'جودة الزيوت وقطع الغيار', x: 710, y: 70, top: true, color: '#D97706', delay: 70 },
  { label: 'الطريقة (Method)', detail: 'تعليمات العمل وبطاقات PM', x: 250, y: 410, top: false, color: '#0284C7', delay: 95 },
  { label: 'القياس (Measurement)', detail: 'معايرة الحساسات والأجهزة', x: 480, y: 410, top: false, color: '#E11D48', delay: 120 },
  { label: 'البيئة (Milieu)', detail: 'الحرارة والرطوبة والأتربة', x: 710, y: 410, top: false, color: '#475569', delay: 145 },
];

export const Ch03Fishbone6Ms: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spineIn = spring({ frame: frame - 5, fps, config: { damping: 18 } });

  return (
    <EditorialSheet
      courseCode="CMRP 3.3"
      chapterTitle="مخطط إيشيكاوا / عظمة السمكة (6Ms)"
      figureCode="FIG 3.3.2"
      sheetLabel="SHEET 03 / 05"
      referenceNote="ISHIKAWA FISHBONE // 6Ms"
    >
      <div
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          direction: 'rtl',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 800, color: EDITORIAL.brandBlue }}>
              أداة العصف الذهني الهندسي // 6Ms
            </div>
            <h2 style={{ margin: '4px 0 0', fontSize: 40, fontWeight: 900, color: EDITORIAL.ink }}>
              ست فئات شاملة تمنع إغفال أي احتمال
            </h2>
          </div>
          <div
            style={{
              padding: '10px 18px',
              borderRadius: 10,
              backgroundColor: 'rgba(220, 38, 38, 0.1)',
              border: '1.5px solid #DC2626',
              fontSize: 20,
              fontWeight: 900,
              color: '#DC2626',
            }}
          >
            المشكلة: كسر عمود المضخة
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: 16,
            border: `2px solid ${EDITORIAL.rule}`,
            marginTop: 18,
            padding: 16,
          }}
        >
          <svg viewBox="0 0 1120 480" style={{ width: '100%', height: '100%', maxHeight: 540 }}>
            <line
              x1="70"
              y1="240"
              x2={70 + 820 * spineIn}
              y2="240"
              stroke={EDITORIAL.ink}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="890" y="190" width="200" height="100" rx="14" fill="#DC2626" opacity={spineIn} />
            <text x="990" y="235" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="bold">
              العطل الرئيسي
            </text>
            <text x="990" y="266" textAnchor="middle" fill="#FEE2E2" fontSize="16" fontWeight="bold">
              Shaft Failure
            </text>

            {RIBS.map((rib) => {
              const p = spring({ frame: frame - rib.delay, fps, config: { damping: 16 } });
              const spineX = rib.x + 80;
              return (
                <g key={rib.label} opacity={p}>
                  <line
                    x1={rib.x}
                    y1={rib.top ? 105 : 375}
                    x2={spineX}
                    y2="240"
                    stroke={rib.color}
                    strokeWidth="4"
                  />
                  <rect
                    x={rib.x - 125}
                    y={rib.top ? 22 : 382}
                    width="250"
                    height="82"
                    rx="10"
                    fill="#F8FAFC"
                    stroke={rib.color}
                    strokeWidth="2.5"
                  />
                  <text
                    x={rib.x}
                    y={rib.top ? 55 : 415}
                    textAnchor="middle"
                    fill={rib.color}
                    fontSize="20"
                    fontWeight="bold"
                  >
                    {rib.label}
                  </text>
                  <text
                    x={rib.x}
                    y={rib.top ? 85 : 445}
                    textAnchor="middle"
                    fill={EDITORIAL.inkMuted}
                    fontSize="16"
                    fontWeight="600"
                  >
                    {rib.detail}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </EditorialSheet>
  );
};
