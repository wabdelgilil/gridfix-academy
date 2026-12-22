import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CartoonCharacter } from '../../design/CartoonStudio';
import { PmpDossierSheet } from '../../design/PmpDossierSheet';
import { IBM_ARABIC, IBM_MONO, PMP_THEME, SPRING_CRISP } from '../../design/tokens';

export const Ch02RaciRule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerEnter = spring({ frame: frame - 6, fps, config: SPRING_CRISP });
  const rEnter = spring({ frame: frame - 18, fps, config: SPRING_CRISP });
  const aEnter = spring({ frame: frame - 30, fps, config: SPRING_CRISP });
  const cEnter = spring({ frame: frame - 42, fps, config: SPRING_CRISP });
  const iEnter = spring({ frame: frame - 54, fps, config: SPRING_CRISP });
  const dash = -(frame * 2) % 24;

  return (
    <PmpDossierSheet
      title="مصفوفة RACI — القاعدة الحديدية للمساءلة (A)"
      sectionTag="RACI MATRIX"
      sheetLabel="PMP 2.2 // 02 / 05"
    >
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '8px 24px' }}>
        <svg viewBox="0 0 1200 470" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
          {/* CENTER: WORK PACKAGE */}
          <g opacity={centerEnter} transform="translate(600, 210)">
            <rect x={-95} y={-55} width={190} height={110} rx={10} fill="#FFFFFF" stroke={PMP_THEME.emeraldDeep} strokeWidth={3} />
            <rect x={-95} y={-55} width={190} height={30} rx={10} fill={PMP_THEME.emeraldDeep} />
            <text x={0} y={-35} textAnchor="middle" fill="#FFF" fontSize={12} fontWeight={800} fontFamily={IBM_MONO}>
              WORK PACKAGE
            </text>
            <text x={0} y={10} textAnchor="middle" fill={PMP_THEME.ink} fontSize={20} fontWeight={800} fontFamily={IBM_ARABIC}>
              حزمة العمل
            </text>
            <text x={0} y={35} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={13} fontFamily={IBM_ARABIC}>
              مهمة واحدة قيد التنفيذ
            </text>
          </g>

          {/* 1. R - RESPONSIBLE (TOP-LEFT) */}
          <g opacity={rEnter}>
            <path d="M 310 135 L 505 185" stroke="#0284C7" strokeWidth={3} strokeDasharray="7,4" strokeDashoffset={dash} />
            <CartoonCharacter x={215} y={105} scale={0.95} role="worker" mood="focused" facing="right" holding="wrench" />
            <circle cx={150} cy={62} r={20} fill="#0284C7" />
            <text x={150} y={69} textAnchor="middle" fill="#FFF" fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              R
            </text>
            <text x={215} y={192} textAnchor="middle" fill="#0369A1" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              المنفّذ (Responsible)
            </text>
            <text x={215} y={214} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={14} fontFamily={IBM_ARABIC}>
              ينجز المهمة عملياً
            </text>
          </g>

          {/* 2. A - ACCOUNTABLE (TOP-RIGHT) */}
          <g opacity={aEnter}>
            <path d="M 890 135 L 695 185" stroke={PMP_THEME.emeraldDeep} strokeWidth={3.5} />
            <CartoonCharacter x={975} y={105} scale={0.95} role="pm" mood="happy" facing="left" holding="clipboard" />
            <circle cx={1045} cy={62} r={22} fill={PMP_THEME.emeraldDeep} stroke={PMP_THEME.gold} strokeWidth={3} />
            <text x={1045} y={70} textAnchor="middle" fill="#FFF" fontSize={24} fontWeight={900} fontFamily={IBM_MONO}>
              A
            </text>
            <text x={975} y={192} textAnchor="middle" fill={PMP_THEME.emeraldDeep} fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              المساءل الوحيد (Accountable)
            </text>
            <text x={975} y={214} textAnchor="middle" fill="#DC2626" fontSize={14} fontWeight={800} fontFamily={IBM_ARABIC}>
              شخص واحد فقط يملك التوقيع!
            </text>
          </g>

          {/* 3. C - CONSULTED (BOTTOM-LEFT) */}
          <g opacity={cEnter}>
            <path d="M 310 315 L 505 245" stroke="#D97706" strokeWidth={2.5} strokeDasharray="5,4" />
            <CartoonCharacter x={215} y={305} scale={0.95} role="dev" mood="happy" facing="right" holding="tablet" />
            <circle cx={150} cy={262} r={20} fill="#D97706" />
            <text x={150} y={269} textAnchor="middle" fill="#FFF" fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              C
            </text>
            <text x={215} y={392} textAnchor="middle" fill="#B45309" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              المستشار (Consulted)
            </text>
            <text x={215} y={414} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={14} fontFamily={IBM_ARABIC}>
              حوار ثنائي الاتجاه قبل التنفيذ
            </text>
          </g>

          {/* 4. I - INFORMED (BOTTOM-RIGHT) */}
          <g opacity={iEnter}>
            <path d="M 695 245 L 890 315" stroke="#475569" strokeWidth={2.5} strokeDasharray="5,4" />
            <CartoonCharacter x={975} y={305} scale={0.95} role="stakeholder" mood="happy" facing="left" />
            <circle cx={1045} cy={262} r={20} fill="#475569" />
            <text x={1045} y={269} textAnchor="middle" fill="#FFF" fontSize={22} fontWeight={900} fontFamily={IBM_MONO}>
              I
            </text>
            <text x={975} y={392} textAnchor="middle" fill="#334155" fontSize={19} fontWeight={800} fontFamily={IBM_ARABIC}>
              المُبلَّغ (Informed)
            </text>
            <text x={975} y={414} textAnchor="middle" fill={PMP_THEME.inkMuted} fontSize={14} fontFamily={IBM_ARABIC}>
              تحديث باتجاه واحد بالنتائج
            </text>
          </g>

          <text x={600} y={452} textAnchor="middle" fill="#DC2626" fontSize={17} fontWeight={800} fontFamily={IBM_ARABIC}>
            تحذير الامتحان: وجود اثنين (A) لنفس المهمة يشتت المسؤولية — يجب شخص واحد فقط!
          </text>
        </svg>
      </div>
    </PmpDossierSheet>
  );
};
