import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO } from '../../design/tokens';
import { EditorialSheetV3 } from '../../v3/EditorialSheetV3';
import { SvgBiText, t } from '../../v3/i18n';
import { beatSpring, CameraRig, resolveBeat } from '../../v3/MotionKit';
import type { V3ChapterProps } from '../../v3/types';
import { ANATOMY_LAYERS, LESSON_COPY } from './copy';

export const Ch02FmeaAnatomy: React.FC<V3ChapterProps> = ({
  lang = 'ar',
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const blameBeat = resolveBeat(subBeats, 'blameWarn', durationInFrames, 0.08);
  const causeBeat = resolveBeat(subBeats, 'causeStep', durationInFrames, 0.28);
  const modeBeat = resolveBeat(subBeats, 'modeStep', durationInFrames, 0.45);
  const effectsBeat = resolveBeat(subBeats, 'effectsCascade', durationInFrames, 0.62);
  const examFixBeat = resolveBeat(subBeats, 'examFix', durationInFrames, 0.84);

  const layerBeats = [causeBeat, modeBeat, effectsBeat, effectsBeat + 120, effectsBeat + 240];
  const blameP = beatSpring(frame, blameBeat, fps);
  const fixP = beatSpring(frame, examFixBeat, fps);

  return (
    <EditorialSheetV3
      lang={lang}
      courseCode={LESSON_COPY.courseCode}
      chapterTitle={LESSON_COPY.ch02Title}
      figureCode="FIG 2.2.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="PUMP P-201 • CAUSE → MODE → EFFECT"
    >
      <CameraRig
        keyframes={[
          { frame: 0, scale: 1.0, x: 0, y: 0 },
          { frame: causeBeat + 40, scale: 1.02, x: 12, y: -4 },
          { frame: modeBeat + 40, scale: 1.028, x: 0, y: 0 },
          { frame: effectsBeat + 60, scale: 1.02, x: -16, y: 4 },
          { frame: examFixBeat + 20, scale: 1.0, x: 0, y: 0 },
        ]}
      >
        <div style={{ width: '100%', height: '100%', padding: '14px 22px 18px' }}>
          <svg viewBox="0 0 1800 880" style={{ width: '100%', height: '100%', direction: 'ltr' }}>
            <defs>
              <linearGradient id="flowLineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="28%" stopColor="#D9480F" />
                <stop offset="60%" stopColor="#CA8A04" />
                <stop offset="80%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#BE123C" />
              </linearGradient>
              <marker id="fmeaArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155" />
              </marker>
            </defs>

            <rect x={24} y={18} width={1752} height={844} rx={16} fill="#FBF9F5" stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Top Header */}
            <SvgBiText lang={lang} x={1740} y={72} textAnchor="end" fill={EDITORIAL.ink} fontSize={34} fontWeight={800}>
              {lang === 'ar'
                ? 'تشريح العطل القياسي على مضخة التغذية P-201'
                : 'Standard Failure Dissection on Feed Pump P-201'}
            </SvgBiText>
            <text x={60} y={68} fill={EDITORIAL.brandBlue} fontSize={18} fontWeight={800} fontFamily={IBM_MONO}>
              ASSET: P-201 • 18.5 bar • TIER A
            </text>
            <line x1={60} y1={96} x2={1740} y2={96} stroke={EDITORIAL.rule} strokeWidth={2} />

            {/* Top Wrong Wording Alert Strip */}
            <g opacity={blameP} transform={`translate(60, ${118 + interpolate(blameP, [0, 1], [-12, 0])})`}>
              <rect x={0} y={0} width={1680} height={84} rx={12} fill="#FFF1F2" stroke="#BE123C" strokeWidth={2.5} />
              <rect x={1440} y={18} width={212} height={48} rx={8} fill="#BE123C" />
              <SvgBiText lang={lang} x={1546} y={50} textAnchor="middle" fill="#FFFFFF" fontSize={21} fontWeight={800}>
                {lang === 'ar' ? 'صياغة خاطئة شائعة' : 'WRONG WORDING'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1412} y={51} textAnchor="end" fill="#881337" fontSize={25} fontWeight={800}>
                {lang === 'ar'
                  ? '«الموتور لا يعمل بسبب إهمال المشغّل» — دمج السبب والنمط والأثر في جملة لوم واحدة!'
                  : '"Motor does not run due to operator negligence" — scrambles Cause, Mode, and Effect!'}
              </SvgBiText>
            </g>

            {/* Horizontal Backbone Flow Line */}
            <line x1={180} y1={356} x2={1620} y2={356} stroke="url(#flowLineGrad)" strokeWidth={10} strokeLinecap="round" opacity={0.32} />

            {/* 5 Cascade Step Columns */}
            {ANATOMY_LAYERS.map((layer, idx) => {
              const p = beatSpring(frame, layerBeats[idx], fps);
              const px = 60 + idx * 342;
              const isEnd = layer.key === 'end';

              return (
                <g key={layer.key}>
                  <g
                    opacity={Math.max(0.22, p)}
                    transform={`translate(${px}, ${236 + interpolate(p, [0, 1], [24, 0])})`}
                  >
                    <rect
                      x={0}
                      y={0}
                      width={312}
                      height={412}
                      rx={16}
                      fill={layer.bgTint}
                      stroke={layer.color}
                      strokeWidth={isEnd ? 4 : 2.5}
                    />
                    {/* Badge header */}
                    <rect x={0} y={0} width={312} height={70} rx={14} fill={layer.color} />
                    <text x={156} y={45} textAnchor="middle" fill="#FFFFFF" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                      {layer.code}
                    </text>

                    <foreignObject x={18} y={84} width={276} height={310}>
                      <div
                        style={{
                          fontFamily: IBM_ARABIC,
                          direction: lang === 'ar' ? 'rtl' : 'ltr',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          height: '100%',
                          textAlign: 'center',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: 21, fontWeight: 800, color: '#0F172A', marginBottom: 6 }}>
                            {t(lang, layer.label)}
                          </div>
                          <div style={{ fontSize: 17, fontWeight: 700, color: layer.color, marginBottom: 12 }}>
                            {t(lang, layer.question)}
                          </div>
                          <div style={{ fontSize: 17, fontWeight: 600, color: '#334155', lineHeight: 1.5 }}>
                            {t(lang, layer.detail)}
                          </div>
                        </div>

                        <div
                          style={{
                            backgroundColor: '#0F172A',
                            color: '#F8FAFC',
                            borderRadius: 10,
                            padding: '12px 10px',
                            fontSize: 16,
                            fontWeight: 700,
                            lineHeight: 1.45,
                            borderTop: `3px solid ${layer.color}`,
                          }}
                        >
                          {t(lang, layer.example)}
                        </div>
                      </div>
                    </foreignObject>
                  </g>

                  {idx < 4 && (
                    <line
                      x1={px + 314}
                      y1={442}
                      x2={px + 338}
                      y2={442}
                      stroke="#334155"
                      strokeWidth={3.5}
                      markerEnd="url(#fmeaArrow)"
                    />
                  )}
                </g>
              );
            })}

            {/* Bottom Medical Analogy & Severity Rule Banner */}
            <g opacity={fixP} transform={`translate(60, ${688 + interpolate(fixP, [0, 1], [18, 0])})`}>
              <rect x={0} y={0} width={1680} height={140} rx={16} fill="#0F172A" stroke="#0F766E" strokeWidth={3} />
              <rect x={36} y={28} width={356} height={84} rx={12} fill="#064E3B" stroke="#10B981" strokeWidth={2} />
              <SvgBiText lang={lang} x={214} y={64} textAnchor="middle" fill="#A7F3D0" fontSize={18} fontWeight={800}>
                {lang === 'ar' ? 'القاعدة الذهبية للتقييم' : 'GOLDEN SCORING RULE'}
              </SvgBiText>
              <text x={214} y={96} textAnchor="middle" fill="#34D399" fontSize={22} fontWeight={800} fontFamily={IBM_MONO}>
                END EFFECT → S (1–10)
              </text>

              <SvgBiText lang={lang} x={1642} y={58} textAnchor="end" fill="#FFFFFF" fontSize={26} fontWeight={800}>
                {lang === 'ar'
                  ? 'تشبيه الطبيب: ارتفاع الحرارة عرَض عام... التهاب الرئة هو «نمط الفشل» الفيزيائي الدقيق!'
                  : 'Medical analogy: Fever is a symptom — lung inflammation is the exact physical Failure Mode!'}
              </SvgBiText>
              <SvgBiText lang={lang} x={1642} y={106} textAnchor="end" fill="#CBD5E1" fontSize={21} fontWeight={600}>
                {lang === 'ar'
                  ? 'تقييم الشدة (S) يُؤخذ دائماً من الأثر النهائي وحده، وكلمة «إهمال المشغّل» تُستبدل بالفجوة النظامية (غياب قائمة فحص).'
                  : 'Severity (S) always anchors to End Effect alone; replace "operator error" with the systemic gap.'}
              </SvgBiText>
            </g>
          </svg>
        </div>
      </CameraRig>
    </EditorialSheetV3>
  );
};
