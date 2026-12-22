import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { SPRING_CRISP } from '../../design/tokens';

export const Ch02Hierarchy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const step1 = spring({ frame: frame - 10, fps, config: SPRING_CRISP });
  const step2 = spring({ frame: frame - 65, fps, config: SPRING_CRISP });
  const step3 = spring({ frame: frame - 125, fps, config: SPRING_CRISP });
  const flowPulse = (frame * 2.5) % 100;

  return (
    <PmpDossierSheet
      title="كيف تتحول الرؤية إلى واقع؟ (المحفظة ← البرنامج ← المشروع)"
      sectionTag="VISUAL MAP // PORTFOLIO TO OPERATIONS"
      sheetLabel="SCENE 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', padding: '18px 36px', alignItems: 'center', justifyContent: 'center' }}>
        <svg viewBox="0 0 1120 500" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* Background Zone Frames */}
          <rect x="20" y="18" width="1080" height="125" fill="rgba(15,23,42,0.05)" stroke="#0F172A" strokeWidth="1.5" strokeDasharray="6 4" />
          <rect x="20" y="168" width="1080" height="140" fill="rgba(6,78,59,0.05)" stroke="#064E3B" strokeWidth="1.5" strokeDasharray="6 4" />
          <rect x="20" y="335" width="1080" height="145" fill="rgba(217,119,6,0.05)" stroke="#D97706" strokeWidth="1.5" strokeDasharray="6 4" />

          {/* TOP: PORTFOLIO = Executive Compass Target */}
          <g opacity={step1}>
            <circle cx="960" cy="80" r="44" fill="#0F172A" />
            <circle cx="960" cy="80" r="28" fill="none" stroke="#F59E0B" strokeWidth="4" />
            <circle cx="960" cy="80" r="10" fill="#10B981" />
            <text x="890" y="72" textAnchor="end" fill="#0F172A" fontSize="26" fontWeight="bold">
              المحفظة (Portfolio) — بوصلة الاستثمار
            </text>
            <text x="890" y="106" textAnchor="end" fill="#475569" fontSize="19">
              تختار «أين نضع الميزانية؟» لخدمة استراتيجية الشركة الكبرى
            </text>
          </g>

          {/* MIDDLE: PROGRAM = Suspension Bridge */}
          <g opacity={step2}>
            <line x1="960" y1="124" x2="960" y2="195" stroke="#064E3B" strokeWidth="4" />
            <path d="M 895 265 Q 960 205 1025 265" fill="none" stroke="#064E3B" strokeWidth="6" />
            <line x1="885" y1="265" x2="1035" y2="265" stroke="#064E3B" strokeWidth="6" />
            <line x1="925" y1="238" x2="925" y2="265" stroke="#064E3B" strokeWidth="3" />
            <line x1="995" y1="238" x2="995" y2="265" stroke="#064E3B" strokeWidth="3" />

            <text x="860" y="226" textAnchor="end" fill="#064E3B" fontSize="26" fontWeight="bold">
              البرنامج (Program) — الجسر الرابط
            </text>
            <text x="860" y="260" textAnchor="end" fill="#475569" fontSize="19">
              يربط عدة مشاريع متكاملة (تطبيق + مستودع + تدريب) لتحقيق منفعة موحدة
            </text>
          </g>

          {/* BOTTOM: 3 PROJECTS -> HANDOVER -> OPERATIONS FACTORY (No clipping!) */}
          <g opacity={step3}>
            <line x1="960" y1="265" x2="960" y2="365" stroke="#D97706" strokeWidth="4" />
            {[690, 810, 930].map((px, i) => (
              <g key={px} transform={`translate(${px}, 368)`}>
                <rect width="95" height="82" fill="#064E3B" stroke="#10B981" strokeWidth="2" />
                <polygon points="0,0 47,-22 95,0" fill="#10B981" />
                <text x="47" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">
                  مشروع {i + 1}
                </text>
              </g>
            ))}

            {/* Animated Handover Arrow flowing LEFT into Operations Factory */}
            <line
              x1="665"
              y1="408"
              x2="535"
              y2="408"
              stroke="#D97706"
              strokeWidth="6"
              strokeDasharray="14 10"
              strokeDashoffset={flowPulse}
            />
            <polygon points="535,396 510,408 535,420" fill="#D97706" />

            {/* Factory Icon + Text comfortably bounded inside x=40..500 */}
            <g transform="translate(385, 358)">
              <rect x="0" y="30" width="110" height="68" fill="#0F172A" />
              <polygon points="0,30 36,8 36,30 73,8 73,30 110,8 110,30" fill="#334155" />
              <rect x="18" y="0" width="14" height="22" fill="#475569" />
            </g>
            <text x="365" y="398" textAnchor="end" fill="#B45309" fontSize="22" fontWeight="bold">
              التسليم للتشغيل (Operations)
            </text>
            <text x="365" y="428" textAnchor="end" fill="#475569" fontSize="17">
              تنتقل المخرجات للتشغيل اليومي وتبدأ القيمة
            </text>
          </g>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
