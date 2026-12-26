import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter, CartoonSpeechBubble } from '../../design/CartoonStudio';
import { ExecutiveBoardFrame } from '../../design/ExecutiveBoardFrame';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch01CcbGate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame: frame - 8, fps, config: SPRING_CRISP });
  const impact = spring({ frame: frame - 45, fps, config: SPRING_CRISP });

  return (
    <ExecutiveBoardFrame
      title="بوابة التحكم بالتغيير (CCB Gate): أوقف زحف النطاق!"
      statusLabel="CHANGE CONTROL"
      statusColor={PMP_THEME.crimson}
      sheetLabel="PMP 7.3 // 01 / 03"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          <line x1={40} y1={365} x2={1160} y2={365} stroke="#334155" strokeWidth={4} />

          {/* Stakeholder pushing Scope Creep */}
          <g opacity={enter}>
            <CartoonCharacter x={180} y={298} scale={0.94} role="stakeholder" mood="angry" facing="right" holding="megaphone" />
            <CartoonSpeechBubble x={180} y={132} w={230} text="تقرير بسيط مجاناً قبل الإغلاق!" color="#991B1B" bg="#FEE2E2" />
          </g>

          {/* PM Stopping Side Door */}
          <g opacity={enter}>
            <CartoonCharacter x={470} y={298} scale={0.96} role="pm" mood="focused" facing="left" holding="clipboard" />
            <CartoonSpeechBubble x={470} y={132} w={225} text="لا تنفيذ بلا تسجيل وتحليل أثر!" color="#92400E" bg="#FEF3C7" />
          </g>

          {/* CCB Gate Impact Panel */}
          <g opacity={impact}>
            <rect x={675} y={100} width={455} height={195} rx={14} fill="#0F172A" stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={902} y={142} textAnchor="middle" fill={PMP_THEME.gold} fontSize={18} fontWeight={900} fontFamily={IBM_MONO}>
              CCB IMPACT ANALYSIS
            </text>
            <text x={902} y={182} textAnchor="middle" fill="#FCA5A5" fontSize={16} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الأثر الكامل: +10 أيام تأخير | +15,000$ (مقابل 9k$ متبقية)
            </text>
            <text x={902} y={222} textAnchor="middle" fill="#A7F3D0" fontSize={17} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              قرار اللجنة: تأجيل للإصدار الثاني (Defer to v2)
            </text>
            <text x={902} y={262} textAnchor="middle" fill="#38BDF8" fontSize={15} fontWeight={800} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
              الخط الأساسي محفوظ بلا أي زحف نطاق!
            </text>
          </g>

          <text x={600} y={425} textAnchor="middle" fill="#E2E8F0" fontSize={18} fontWeight={900} fontFamily={IBM_ARABIC} style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}>
            كل طلب يدخل عبر البوابة نفسها: تسجيل ← تحليل أثر ← قرار CCB ← تحديث الخط الأساسي
          </text>
        </svg>
      </div>
    </ExecutiveBoardFrame>
  );
};
