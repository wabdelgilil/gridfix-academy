import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_MONO } from '../design/tokens';
import { EditorialSheetV3 } from './EditorialSheetV3';
import { SvgBiText, t } from './i18n';
import { beatSpring, resolveBeat } from './MotionKit';
import type { Localized, VideoLang } from './types';

export interface ExamOptionSpec {
  letter: string;
  label: Localized;
  isCorrect: boolean;
  trapNote: Localized;
}

export interface ExamTrapPillSpec {
  code: string;
  title: Localized;
  verdict: Localized;
}

interface ExamChallengeFrameProps {
  lang?: VideoLang;
  courseCode: string;
  figureCode: string;
  sheetLabel: string;
  referenceNote: string;
  chapterTitle: Localized;
  scenarioEyebrow: Localized;
  scenarioHeadline: Localized;
  scenarioMetrics: { label: Localized; value: string; accent?: string }[];
  questionPrompt: Localized;
  options: ExamOptionSpec[];
  solutionEquation: string;
  solutionExplainer: Localized;
  extraTraps: ExamTrapPillSpec[];
  subBeats?: Record<string, number>;
}

/**
 * Reusable interactive-feel CMRP exam challenge layout with a live 3..2..1 countdown dial,
 * answer reveal, worked verification formula, and rapid-fire exam traps strip.
 */
export const ExamChallengeFrame: React.FC<ExamChallengeFrameProps> = ({
  lang = 'ar',
  courseCode,
  figureCode,
  sheetLabel,
  referenceNote,
  chapterTitle,
  scenarioEyebrow,
  scenarioHeadline,
  scenarioMetrics,
  questionPrompt,
  options,
  solutionEquation,
  solutionExplainer,
  extraTraps,
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const optionsBeat = resolveBeat(subBeats, 'options', durationInFrames, 0.22);
  const countdownBeat = resolveBeat(subBeats, 'countdown', durationInFrames, 0.42);
  const revealBeat = resolveBeat(subBeats, 'reveal', durationInFrames, 0.55);
  const trapsBeat = resolveBeat(subBeats, 'traps', durationInFrames, 0.72);

  const isCounting = frame >= countdownBeat && frame < revealBeat;
  const isRevealed = frame >= revealBeat;

  const countdownProgress = interpolate(frame, [countdownBeat, revealBeat], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const secondsLeft = Math.max(1, Math.ceil((1 - countdownProgress) * 3));

  const enterS = beatSpring(frame, 4, fps);
  const revealS = beatSpring(frame, revealBeat, fps, { damping: 16, stiffness: 150, mass: 0.9 });

  const dialR = 56;
  const dialCirc = 2 * Math.PI * dialR;
  const dashOffset = isRevealed ? 0 : dialCirc * countdownProgress;

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={courseCode}
      chapterTitle={chapterTitle}
      figureCode={figureCode}
      sheetLabel={sheetLabel}
      referenceNote={referenceNote}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px 36px 26px',
          gap: 22,
          opacity: enterS,
        }}
      >
        {/* Top Row: Scenario Statement + Live Countdown / Verdict Dial */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 290px',
            gap: 24,
            alignItems: 'stretch',
          }}
        >
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${EDITORIAL.rule}`,
              borderRight: lang === 'ar' ? `6px solid ${EDITORIAL.brandBlue}` : undefined,
              borderLeft: lang === 'en' ? `6px solid ${EDITORIAL.brandBlue}` : undefined,
              borderRadius: 12,
              padding: '20px 26px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 800,
                  color: EDITORIAL.brandBlue,
                  backgroundColor: EDITORIAL.brandBlueSoft,
                  padding: '4px 12px',
                  borderRadius: 6,
                }}
              >
                {t(lang, scenarioEyebrow)}
              </span>
              <span style={{ fontFamily: IBM_MONO, fontSize: 14, fontWeight: 700, color: EDITORIAL.inkMuted }}>
                CMRP SCENARIO CHECK
              </span>
            </div>

            <div style={{ fontSize: 28, fontWeight: 800, lineHeight: 1.38, color: EDITORIAL.ink }}>
              {t(lang, scenarioHeadline)}
            </div>

            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {scenarioMetrics.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    borderRadius: 8,
                    padding: '8px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 15, color: '#CBD5E1', fontWeight: 600 }}>
                    {t(lang, m.label)}
                  </span>
                  <span
                    style={{
                      fontFamily: IBM_MONO,
                      fontSize: 20,
                      fontWeight: 700,
                      color: m.accent ?? '#38BDF8',
                      direction: 'ltr',
                    }}
                  >
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Live SVG Countdown & Verdict Dial */}
          <div
            style={{
              backgroundColor: isRevealed ? '#0F172A' : '#FFFFFF',
              border: `2px solid ${isRevealed ? EDITORIAL.emerald : isCounting ? EDITORIAL.redline : EDITORIAL.rule}`,
              borderRadius: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 12,
            }}
          >
            <svg viewBox="0 0 260 170" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
              <circle
                cx={130}
                cy={76}
                r={dialR}
                fill="none"
                stroke={isRevealed ? 'rgba(255,255,255,0.12)' : '#E2E8F0'}
                strokeWidth={10}
              />
              <circle
                cx={130}
                cy={76}
                r={dialR}
                fill="none"
                stroke={isRevealed ? '#10B981' : isCounting ? EDITORIAL.redline : EDITORIAL.brandBlue}
                strokeWidth={10}
                strokeLinecap="round"
                strokeDasharray={dialCirc}
                strokeDashoffset={isCounting ? dashOffset : isRevealed ? 0 : dialCirc * 0.25}
                transform="rotate(-90 130 76)"
              />
              {isRevealed ? (
                <g>
                  <path
                    d="M 108 77 L 123 92 L 154 60"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth={8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <SvgBiText
                    lang={lang}
                    x={130}
                    y={154}
                    textAnchor="middle"
                    fill="#34D399"
                    fontSize={16}
                    fontWeight={800}
                  >
                    {lang === 'ar' ? 'الإجابة الصحيحة مكشوفة' : 'ANSWER VERIFIED'}
                  </SvgBiText>
                </g>
              ) : isCounting ? (
                <g>
                  <text
                    x={130}
                    y={92}
                    textAnchor="middle"
                    fill={EDITORIAL.redline}
                    fontSize={52}
                    fontWeight={800}
                    fontFamily={IBM_MONO}
                  >
                    {secondsLeft}
                  </text>
                  <SvgBiText
                    lang={lang}
                    x={130}
                    y={154}
                    textAnchor="middle"
                    fill={EDITORIAL.redline}
                    fontSize={16}
                    fontWeight={800}
                  >
                    {lang === 'ar' ? 'احسبها قبل انتهاء العداد!' : 'CALCULATE NOW!'}
                  </SvgBiText>
                </g>
              ) : (
                <g>
                  <text
                    x={130}
                    y={86}
                    textAnchor="middle"
                    fill={EDITORIAL.brandBlue}
                    fontSize={34}
                    fontWeight={800}
                    fontFamily={IBM_MONO}
                  >
                    ?
                  </text>
                  <SvgBiText
                    lang={lang}
                    x={130}
                    y={154}
                    textAnchor="middle"
                    fill={EDITORIAL.inkMuted}
                    fontSize={15}
                    fontWeight={700}
                  >
                    {lang === 'ar' ? 'اقرأ المعطيات بدقة' : 'READ THE GIVEN DATA'}
                  </SvgBiText>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Question Prompt + 3 Choice Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 21, fontWeight: 800, color: EDITORIAL.inkMuted }}>
            {t(lang, questionPrompt)}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {options.map((opt, idx) => {
              const p = beatSpring(frame, optionsBeat + idx * 14, fps);
              const highlightCorrect = isRevealed && opt.isCorrect;
              const fadeWrong = isRevealed && !opt.isCorrect;

              return (
                <div
                  key={opt.letter}
                  style={{
                    opacity: fadeWrong ? p * 0.52 : p,
                    transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px) scale(${
                      highlightCorrect ? 1 + 0.025 * revealS : 1
                    })`,
                    backgroundColor: highlightCorrect ? '#ECFDF5' : '#FFFFFF',
                    border: `2px solid ${
                      highlightCorrect
                        ? EDITORIAL.emerald
                        : fadeWrong
                          ? 'rgba(217,72,15,0.45)'
                          : EDITORIAL.rule
                    }`,
                    borderRadius: 12,
                    padding: '20px 22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 14,
                    minHeight: 200,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        backgroundColor: highlightCorrect
                          ? EDITORIAL.emerald
                          : fadeWrong
                            ? EDITORIAL.redline
                            : EDITORIAL.ink,
                        color: '#FFFFFF',
                        fontFamily: IBM_MONO,
                        fontSize: 18,
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {opt.letter}
                    </span>
                    <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.4, color: EDITORIAL.ink }}>
                      {t(lang, opt.label)}
                    </div>
                  </div>

                  {isRevealed && (
                    <div
                      style={{
                        borderTop: `1px solid ${highlightCorrect ? 'rgba(21,128,61,0.28)' : 'rgba(15,23,42,0.12)'}`,
                        paddingTop: 8,
                        fontSize: 16,
                        fontWeight: 700,
                        color: highlightCorrect ? EDITORIAL.emerald : EDITORIAL.redline,
                        lineHeight: 1.4,
                      }}
                    >
                      {t(lang, opt.trapNote)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Worked Proof Banner (on reveal) + Rapid Exam Traps Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1.85fr',
            gap: 18,
            alignItems: 'stretch',
            minHeight: 196,
          }}
        >
          <div
            style={{
              opacity: revealS,
              transform: `translateY(${interpolate(revealS, [0, 1], [14, 0])}px)`,
              backgroundColor: '#0F172A',
              color: '#F8FAFC',
              borderRadius: 12,
              padding: '16px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
              border: `2px solid ${EDITORIAL.emerald}`,
            }}
          >
            <div
              style={{
                fontFamily: IBM_MONO,
                fontSize: 20,
                fontWeight: 700,
                color: '#34D399',
                direction: 'ltr',
                textAlign: 'center',
              }}
            >
              {solutionEquation}
            </div>
            <div style={{ fontSize: 17, fontWeight: 600, color: '#E2E8F0', lineHeight: 1.45 }}>
              {t(lang, solutionExplainer)}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${extraTraps.length}, 1fr)`, gap: 12 }}>
            {extraTraps.map((trap, idx) => {
              const tp = beatSpring(frame, trapsBeat + idx * 18, fps);
              return (
                <div
                  key={trap.code}
                  style={{
                    opacity: tp,
                    transform: `translateY(${interpolate(tp, [0, 1], [16, 0])}px)`,
                    backgroundColor: '#FFFFFF',
                    border: `1.5px solid ${EDITORIAL.rule}`,
                    borderTop: `4px solid ${EDITORIAL.redline}`,
                    borderRadius: 10,
                    padding: '12px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 6,
                  }}
                >
                  <div style={{ fontFamily: IBM_MONO, fontSize: 12, fontWeight: 800, color: EDITORIAL.redline }}>
                    {trap.code}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: EDITORIAL.ink, lineHeight: 1.35 }}>
                    {t(lang, trap.title)}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: EDITORIAL.inkMuted, lineHeight: 1.45 }}>
                    {t(lang, trap.verdict)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </EditorialSheetV3>
  );
};
