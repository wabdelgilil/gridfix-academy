import React from 'react';
import { IBM_ARABIC, PMP_THEME } from './tokens';

export type CharacterMood = 'happy' | 'worried' | 'focused' | 'angry';
export type CharacterRole = 'pm' | 'sponsor' | 'worker' | 'dev' | 'stakeholder';

interface CartoonCharacterProps {
  x: number;
  y: number;
  scale?: number;
  role?: CharacterRole;
  mood?: CharacterMood;
  facing?: 'left' | 'right';
  shirtColor?: string;
  hairColor?: string;
  hasHardhat?: boolean;
  hasGlasses?: boolean;
  holding?: 'clipboard' | 'tablet' | 'wrench' | 'key' | 'megaphone' | 'none';
  bob?: number;
}

/**
 * High-craft vector character with layered clothing, hair/hardhat, facial expression,
 * articulated arms, shoes, and soft ground shadow.
 */
export const CartoonCharacter: React.FC<CartoonCharacterProps> = ({
  x,
  y,
  scale = 1,
  role = 'pm',
  mood = 'happy',
  facing = 'right',
  shirtColor,
  hairColor = '#1E293B',
  hasHardhat = role === 'worker',
  hasGlasses = role === 'pm' || role === 'dev',
  holding = 'none',
  bob = 0,
}) => {
  const dir = facing === 'left' ? -1 : 1;
  const jacket =
    shirtColor ??
    (role === 'sponsor'
      ? '#0F172A'
      : role === 'worker'
        ? '#0284C7'
        : role === 'dev'
          ? PMP_THEME.emeraldDeep
          : role === 'stakeholder'
            ? '#7C3AED'
            : '#047857');

  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale * dir}, ${scale})`}>
      {/* Soft Ground Shadow */}
      <ellipse cx={0} cy={66} rx={26} ry={6} fill="rgba(15, 23, 42, 0.22)" />

      {/* Legs & Shoes */}
      <rect x={-13} y={24} width={10} height={36} rx={4} fill="#1E293B" />
      <rect x={3} y={24} width={10} height={36} rx={4} fill="#0F172A" />
      <ellipse cx={-7} cy={61} rx={9} ry={4.5} fill="#0F172A" />
      <ellipse cx={10} cy={61} rx={9} ry={4.5} fill="#0F172A" />

      {/* Back Arm */}
      <path d="M -16 -14 Q -28 2, -20 18" fill="none" stroke={jacket} strokeWidth={9} strokeLinecap="round" />
      <circle cx={-20} cy={19} r={5} fill="#FDE68A" />

      {/* Torso / Jacket with Collar & Tie/Vest */}
      <path d="M -20 -18 C -20 -24, 20 -24, 20 -18 L 22 26 C 22 30, -22 30, -22 26 Z" fill={jacket} />
      {/* Shirt Collar */}
      <polygon points="-7,-22 0,-10 7,-22" fill="#FFFFFF" />
      {role === 'sponsor' && <polygon points="-3,-12 3,-12 2,12 0,16 -2,12" fill={PMP_THEME.gold} />}
      {role === 'worker' && (
        <>
          <rect x={-17} y={-8} width={34} height={28} rx={3} fill={PMP_THEME.gold} opacity={0.9} />
          <line x1={-17} y1={6} x2={17} y2={6} stroke="#FFFBEB" strokeWidth={3} />
        </>
      )}

      {/* Neck & Head */}
      <rect x={-6} y={-30} width={12} height={10} rx={3} fill="#FCD34D" />
      <circle cx={0} cy={-46} r={20} fill="#FDE68A" stroke="#D97706" strokeWidth={1.5} />

      {/* Hair or Safety Hardhat */}
      {hasHardhat ? (
        <g>
          <path d="M -21 -50 C -21 -72, 21 -72, 21 -50 Z" fill={PMP_THEME.gold} stroke="#B45309" strokeWidth={2} />
          <rect x={-24} y={-52} width={48} height={6} rx={3} fill="#F59E0B" stroke="#B45309" strokeWidth={1.5} />
          <rect x={-4} y={-68} width={8} height={16} rx={2} fill="#FEF3C7" opacity={0.6} />
        </g>
      ) : (
        <path
          d="M -20 -48 C -22 -70, 20 -72, 20 -48 C 14 -56, -8 -58, -20 -48 Z"
          fill={hairColor}
        />
      )}

      {/* Facial Expression */}
      <g>
        {/* Eyes */}
        <circle cx={-5} cy={-46} r={2.3} fill="#0F172A" />
        <circle cx={9} cy={-46} r={2.3} fill="#0F172A" />
        {/* Eyebrows */}
        {mood === 'angry' && (
          <>
            <line x1={-9} y1={-53} x2={-2} y2={-50} stroke="#7F1D1D" strokeWidth={2} strokeLinecap="round" />
            <line x1={13} y1={-53} x2={6} y2={-50} stroke="#7F1D1D" strokeWidth={2} strokeLinecap="round" />
          </>
        )}
        {mood === 'worried' && (
          <>
            <line x1={-9} y1={-51} x2={-2} y2={-53} stroke="#78350F" strokeWidth={1.8} strokeLinecap="round" />
            <line x1={13} y1={-51} x2={6} y2={-53} stroke="#78350F" strokeWidth={1.8} strokeLinecap="round" />
          </>
        )}
        {/* Mouth */}
        {mood === 'happy' && <path d="M -3 -36 Q 3 -31, 9 -36" fill="none" stroke="#78350F" strokeWidth={2} strokeLinecap="round" />}
        {mood === 'focused' && <line x1={-2} y1={-35} x2={8} y2={-35} stroke="#78350F" strokeWidth={2} strokeLinecap="round" />}
        {mood === 'worried' && <path d="M -3 -34 Q 3 -38, 9 -34" fill="none" stroke="#991B1B" strokeWidth={2} strokeLinecap="round" />}
        {mood === 'angry' && <path d="M -4 -33 Q 3 -39, 10 -33" fill="none" stroke="#991B1B" strokeWidth={2.5} strokeLinecap="round" />}

        {/* Glasses */}
        {hasGlasses && (
          <g fill="none" stroke="#0F172A" strokeWidth={1.6}>
            <rect x={-11} y={-50} width={11} height={8} rx={2} />
            <rect x={3} y={-50} width={11} height={8} rx={2} />
            <line x1={0} y1={-46} x2={3} y2={-46} />
          </g>
        )}
      </g>

      {/* Front Arm & Held Prop */}
      <path d="M 16 -14 Q 30 -2, 26 12" fill="none" stroke={jacket} strokeWidth={9} strokeLinecap="round" />
      <circle cx={26} cy={13} r={5} fill="#FDE68A" />

      {holding === 'clipboard' && (
        <g transform="translate(26, 2)">
          <rect x={-4} y={-14} width={18} height={24} rx={2} fill="#92400E" />
          <rect x={-1} y={-10} width={12} height={17} rx={1} fill="#FFFFFF" />
          <rect x={1} y={-16} width={8} height={4} rx={1} fill="#CBD5E1" />
        </g>
      )}
      {holding === 'tablet' && (
        <g transform="translate(24, 0) rotate(-12)">
          <rect x={-3} y={-12} width={20} height={26} rx={3} fill="#0F172A" stroke="#38BDF8" strokeWidth={1.5} />
          <rect x={0} y={-9} width={14} height={18} rx={1} fill="#0284C7" opacity={0.8} />
        </g>
      )}
      {holding === 'wrench' && (
        <g transform="translate(28, 6) rotate(-35)">
          <rect x={-2} y={-22} width={5} height={26} rx={2} fill="#64748B" />
          <circle cx={0.5} cy={-24} r={7} fill="none" stroke="#64748B" strokeWidth={3.5} />
        </g>
      )}
      {holding === 'megaphone' && (
        <g transform="translate(24, -18) rotate(-10)">
          <polygon points="0,0 24,-10 24,10" fill="#DC2626" />
          <rect x={-6} y={-4} width={8} height={8} rx={2} fill="#991B1B" />
        </g>
      )}
      {holding === 'key' && (
        <g transform="translate(26, 8)">
          <circle cx={14} cy={0} r={6} fill="none" stroke={PMP_THEME.gold} strokeWidth={3} />
          <line x1={0} y1={0} x2={8} y2={0} stroke={PMP_THEME.gold} strokeWidth={3} />
          <line x1={2} y1={0} x2={2} y2={5} stroke={PMP_THEME.gold} strokeWidth={2.5} />
        </g>
      )}
    </g>
  );
};

interface SpeechBubbleProps {
  x: number;
  y: number;
  w?: number;
  text: string;
  color?: string;
  bg?: string;
  tail?: 'left' | 'right' | 'bottom';
}

export const CartoonSpeechBubble: React.FC<SpeechBubbleProps> = ({
  x,
  y,
  w = 190,
  text,
  color = PMP_THEME.ink,
  bg = '#FFFFFF',
  tail = 'bottom',
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-w / 2} y={-22} width={w} height={38} rx={19} fill={bg} stroke={color} strokeWidth={2} />
    {tail === 'bottom' && <polygon points="-8,15 8,15 0,25" fill={bg} stroke={color} strokeWidth={2} />}
    {tail === 'left' && <polygon points={`${-w / 2 + 2},-6 ${-w / 2 + 2},6 ${-w / 2 - 10},0`} fill={bg} stroke={color} strokeWidth={2} />}
    {tail === 'right' && <polygon points={`${w / 2 - 2},-6 ${w / 2 - 2},6 ${w / 2 + 10},0`} fill={bg} stroke={color} strokeWidth={2} />}
    <text
      x={0}
      y={3}
      textAnchor="middle"
      fill={color}
      fontSize={14}
      fontWeight={800}
      fontFamily={IBM_ARABIC}
      style={{ direction: 'rtl', unicodeBidi: 'plaintext' }}
    >
      {text}
    </text>
  </g>
);
