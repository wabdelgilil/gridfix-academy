import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch03AuditProcess: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lensX = interpolate(frame, [20, 170], [120, 420], { extrapolateRight: 'clamp' });
  const stampReveal = spring({ frame: frame - 190, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="تقديم الطلب والمراجعة العشوائية (PMI Audit)"
      statusLabel="APPLICATION CHECK"
      statusColor={PMP_THEME.emerald}
      sheetLabel="PMP 0.2 // 03"
    >
      <div style={{ flex: 1, display: 'flex', padding: '24px 44px', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 1000 420" style={{ width: '100%', height: 420, direction: 'ltr' }}>
          {/* Application Form Document */}
          <rect x="80" y="60" width="440" height="300" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="3" />
          <text x="300" y="110" textAnchor="middle" fill="#F59E0B" fontSize="24" fontWeight="bold">
            PMI APPLICATION FILE
          </text>
          {[
            { y: 160, t: '✓ التواريخ والشركات الدقيقة' },
            { y: 210, t: '✓ أفعال قيادية (قاد / خطط / أدار)' },
            { y: 260, t: '✓ شهادة الـ 35 ساعة تدريب' },
            { y: 310, t: '✓ توقيع المدير المباشر (Audit)' },
          ].map((line) => (
            <text key={line.y} x="480" y={line.y} textAnchor="end" fill="#E2E8F0" fontSize="19" fontWeight="bold">
              {line.t}
            </text>
          ))}

          {/* Moving Magnifying Glass */}
          <g transform={`translate(${lensX}, 170)`}>
            <circle cx="0" cy="0" r="56" fill="rgba(56,189,248,0.16)" stroke="#38BDF8" strokeWidth="6" />
            <line x1="40" y1="40" x2="82" y2="82" stroke="#38BDF8" strokeWidth="10" strokeLinecap="round" />
          </g>

          {/* Arrow to Approved Exam Ticket */}
          <line x1="550" y1="210" x2="650" y2="210" stroke="#10B981" strokeWidth="6" />
          <polygon points="650,196 678,210 650,224" fill="#10B981" />

          {/* Golden Exam Eligibility Ticket */}
          <g opacity={stampReveal} transform={`translate(700, 115) scale(${0.9 + 0.1 * stampReveal})`}>
            <rect width="240" height="190" rx="12" fill="#064E3B" stroke="#10B981" strokeWidth="4" />
            <text x="120" y="65" textAnchor="middle" fill="#F59E0B" fontSize="22" fontWeight="bold">
              APPROVED!
            </text>
            <text x="120" y="105" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="bold">
              صالح لمدة سنة كاملة
            </text>
            <text x="120" y="145" textAnchor="middle" fill="#A7F3D0" fontSize="17">
              3 محاولات متاحة للامتحان
            </text>
          </g>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
