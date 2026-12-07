import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO, SPRING_CRISP } from '../../design/tokens';

interface CurveDetail {
  code: string;
  nameAr: string;
  nameEn: string;
  pct: string;
  group: 'random' | 'age';
  color: string;
  path: string;
  miniPath: string;
  physics: string;
  examples: string;
  strategy: string;
}

const SIX_CURVES: CurveDetail[] = [
  {
    code: 'F',
    nameAr: 'نمط وفيات الرضع',
    nameEn: 'INFANT MORTALITY',
    pct: '68%',
    group: 'random',
    color: EDITORIAL.redline,
    path: 'M 95 75 C 145 270, 225 300, 360 300 L 820 300',
    miniPath: 'M 8 10 Q 26 42 56 42 L 106 42',
    physics: 'احتمالية فشل مرتفعة جداً فور التركيب أو العمرة، ثم تنخفض وتستقر عند مستوى ثابت منخفض.',
    examples: 'المحركات الكهربائية، الطلمبات بعد العمرة، الإلكترونيات والتجميعات المعقدة.',
    strategy: 'ممنوع الاستبدال الزمني — الحل الحصري: المراقبة المشروطة بالحالة (CBM) وضبط جودة التركيب.',
  },
  {
    code: 'E',
    nameAr: 'النمط العشوائي التام',
    nameEn: 'PURELY RANDOM',
    pct: '14%',
    group: 'random',
    color: EDITORIAL.redline,
    path: 'M 95 245 L 820 245',
    miniPath: 'M 8 30 L 106 30',
    physics: 'احتمالية الفشل ثابتة تماماً من اليوم الأول حتى آخر يوم تشغيل دون أي منطقة تقادم.',
    examples: 'الصمامات الكروية، لوحات الدوائر الإلكترونية، السيور المعرضة لصدمات مفاجئة.',
    strategy: 'الصيانة بالزمن عديمة الجدوى — استخدم CBM للمعدات الحرجة أو التشغيل حتى العطل لغير الحرجة.',
  },
  {
    code: 'D',
    nameAr: 'بداية منخفضة ثم استقرار',
    nameEn: 'LOW INITIAL THEN CONSTANT',
    pct: '7%',
    group: 'random',
    color: EDITORIAL.amber,
    path: 'M 95 365 C 175 230, 260 220, 380 220 L 820 220',
    miniPath: 'M 8 50 Q 28 24 58 24 L 106 24',
    physics: 'احتمالية منخفضة جداً والمعدة جديدة، ثم ترتفع تدريجياً وتستقر عند مستوى ثابت.',
    examples: 'الأنابيب المعزولة، الهياكل المعدنية، الخراطيم الهيدروليكية عالية الجودة.',
    strategy: 'لا يحتاج تفكيكاً دورياً — يكفي الفحص الظاهري وضبط ظروف التشغيل.',
  },
  {
    code: 'C',
    nameAr: 'التعب والإجهاد التدريجي',
    nameEn: 'GRADUAL FATIGUE',
    pct: '5%',
    group: 'age',
    color: EDITORIAL.brandBlue,
    path: 'M 95 355 L 820 115',
    miniPath: 'M 8 48 L 106 16',
    physics: 'معدل الخطر يتزايد ببطء وبشكل مستمر مع تراكم ساعات التشغيل ودورات الإجهاد الميكانيكي.',
    examples: 'التروس، نوابض الصمامات، الهياكل المعرضة لاهتزازات دورية مستمرة.',
    strategy: 'الاستبدال الوقائي بالزمن مجدٍ فقط إذا حُسبت دورات الإجهاد بدقة هندسية.',
  },
  {
    code: 'A',
    nameAr: 'منحنى حوض الاستحمام',
    nameEn: 'CLASSICAL BATHTUB',
    pct: '4%',
    group: 'age',
    color: EDITORIAL.brandBlue,
    path: 'M 95 130 C 145 315, 220 330, 330 330 L 600 330 C 700 330, 760 260, 820 85',
    miniPath: 'M 8 14 Q 24 44 48 44 L 74 44 Q 94 42 106 12',
    physics: 'وفيات رضع في البداية، ثم عمر مفيد مستقر، ثم ارتفاع حاد ومفاجئ في نهاية العمر.',
    examples: 'بطانات الأفران الحرارية، الأجزاء الميكانيكية التقليدية البسيطة.',
    strategy: 'الصيانة الوقائية بالزمن مناسبة فقط عند الاقتراب من عتبة التقادم في نهاية العمر.',
  },
  {
    code: 'B',
    nameAr: 'التآكل الصريح مع العمر',
    nameEn: 'EXPLICIT WEAR-OUT',
    pct: '2%',
    group: 'age',
    color: EDITORIAL.emerald,
    path: 'M 95 330 L 580 330 C 690 330, 755 260, 820 80',
    miniPath: 'M 8 44 L 70 44 Q 92 42 106 10',
    physics: 'استقرار منخفض طويل يعقبه صعود حاد ومؤكد عند نقطة استهلاك المادة (Wear-Out Point).',
    examples: 'الإطارات، شفرات التقطيع، بطانات الكسارات، وفلاتر الهواء.',
    strategy: 'النموذج المثالي للاستبدال الوقائي بالتقويم الزمني أو بقياس السمك المباشر.',
  },
];

export const Ch04SixCurvesDeepDive: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const framesPerCurveFallback = Math.floor(durationInFrames / SIX_CURVES.length);
  const curveStarts = SIX_CURVES.map((c, idx) =>
    idx === 0 ? 0 : (subBeats?.[c.code] ?? idx * framesPerCurveFallback),
  );

  let activeIdx = 0;
  for (let i = 0; i < curveStarts.length; i++) {
    if (frame >= curveStarts[i]) {
      activeIdx = i;
    }
  }
  const localFrame = Math.max(0, frame - curveStarts[activeIdx]);

  const curve = SIX_CURVES[activeIdx];
  const cardSpring = spring({ frame: localFrame, fps, config: SPRING_CRISP });
  const drawProgress = interpolate(localFrame, [8, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const PATH_LEN = 1000;

  return (
    <EditorialSheet
      courseCode="CMRP 1.1"
      chapterTitle="التشريح الكامل للمنحنيات الستة (F, E, D, C, A, B)"
      figureCode={`FIG 1.3.${activeIdx + 1}`}
      sheetLabel="SHEET 04 / 07"
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px 44px',
          gap: 20,
        }}
      >
        {/* Main Spotlight Stage */}
        <div style={{ flex: 1, display: 'flex', gap: 36, minHeight: 0 }}>
          {/* Right Column (RTL): Active Curve Technical Brief */}
          <div
            style={{
              width: '43%',
              borderLeft: `1.5px solid ${EDITORIAL.rule}`,
              paddingLeft: 32,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: cardSpring,
              transform: `translateY(${interpolate(cardSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 15,
                    fontWeight: 700,
                    color: curve.color,
                    letterSpacing: 1.2,
                  }}
                >
                  PATTERN {curve.code} // {curve.nameEn}
                </span>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    padding: '4px 12px',
                    backgroundColor: curve.group === 'random' ? EDITORIAL.redlineSoft : EDITORIAL.brandBlueSoft,
                    color: curve.group === 'random' ? EDITORIAL.redline : EDITORIAL.brandBlue,
                  }}
                >
                  {curve.group === 'random' ? 'عشوائي (ضمن 89%)' : 'مرتبط بالعمر (ضمن 11%)'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18, marginTop: 12 }}>
                <span
                  style={{
                    fontFamily: IBM_MONO,
                    fontSize: 88,
                    fontWeight: 700,
                    color: curve.color,
                    lineHeight: 0.95,
                  }}
                >
                  {curve.pct}
                </span>
                <h2 style={{ margin: 0, fontSize: 38, fontWeight: 700 }}>{curve.nameAr}</h2>
              </div>

              <div style={{ marginTop: 22, borderTop: `2px solid ${EDITORIAL.ink}`, paddingTop: 18 }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: EDITORIAL.brandBlue }}>الفيزياء والسلوك:</div>
                <p style={{ margin: '6px 0 0', fontSize: 22, lineHeight: 1.55, color: EDITORIAL.ink }}>
                  {curve.physics}
                </p>
              </div>

              <div style={{ marginTop: 18 }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: EDITORIAL.inkMuted }}>أمثلة من المصنع:</div>
                <p style={{ margin: '6px 0 0', fontSize: 21, lineHeight: 1.5, color: EDITORIAL.inkMuted }}>
                  {curve.examples}
                </p>
              </div>
            </div>

            <div
              style={{
                borderRight: `4px solid ${curve.color}`,
                backgroundColor: EDITORIAL.surface,
                padding: '16px 20px',
                fontSize: 20,
                fontWeight: 700,
                lineHeight: 1.5,
              }}
            >
              {curve.strategy}
            </div>
          </div>

          {/* Left Column (RTL): Large Crisp Technical SVG Plot */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${EDITORIAL.rule}`,
              padding: '22px 26px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <svg width="100%" height="100%" viewBox="0 0 880 460" style={{ direction: 'ltr' }}>
              {[80, 160, 240, 320].map((y) => (
                <line
                  key={y}
                  x1="85"
                  y1={y}
                  x2="835"
                  y2={y}
                  stroke="rgba(15, 23, 42, 0.1)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              ))}

              <line x1="85" y1="395" x2="840" y2="395" stroke={EDITORIAL.ink} strokeWidth="2.5" />
              <line x1="85" y1="395" x2="85" y2="45" stroke={EDITORIAL.ink} strokeWidth="2.5" />

              {[220, 370, 520, 670, 820].map((x) => (
                <line key={x} x1={x} y1="395" x2={x} y2="405" stroke={EDITORIAL.ink} strokeWidth="2" />
              ))}

              <text x="462" y="442" textAnchor="middle" fill={EDITORIAL.inkMuted} fontSize="18" fontFamily={IBM_MONO} fontWeight="700">
                OPERATING AGE (t)
              </text>
              <text
                x="38"
                y="220"
                textAnchor="middle"
                fill={EDITORIAL.ink}
                fontSize="18"
                fontFamily={IBM_MONO}
                fontWeight="700"
                transform="rotate(-90 38 220)"
              >
                FAILURE RATE λ(t)
              </text>

              <path
                d={curve.path}
                fill="none"
                stroke={curve.color}
                strokeWidth="6"
                strokeLinecap="square"
                strokeDasharray={PATH_LEN}
                strokeDashoffset={PATH_LEN * (1 - drawProgress)}
              />

              <rect x="655" y="48" width="175" height="44" fill={curve.color} />
              <text x="742" y="77" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontFamily={IBM_MONO} fontWeight="700">
                {curve.code} — {curve.pct}
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom 6-Curve Index Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 14 }}>
          {SIX_CURVES.map((item, idx) => {
            const isActive = idx === activeIdx;
            const isPast = idx < activeIdx;
            return (
              <div
                key={item.code}
                style={{
                  border: `${isActive ? 2.5 : 1}px solid ${isActive ? item.color : EDITORIAL.rule}`,
                  backgroundColor: isActive ? '#FFFFFF' : EDITORIAL.surface,
                  padding: '10px 14px',
                  opacity: isActive ? 1 : isPast ? 0.78 : 0.45,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontFamily: IBM_MONO,
                    fontSize: 16,
                    fontWeight: 700,
                    color: item.color,
                    direction: 'ltr',
                  }}
                >
                  <span>{item.code}</span>
                  <span>{item.pct}</span>
                </div>
                <svg width="114" height="54" viewBox="0 0 114 54" style={{ direction: 'ltr' }}>
                  <line x1="6" y1="50" x2="108" y2="50" stroke={EDITORIAL.rule} strokeWidth="1.5" />
                  <line x1="6" y1="50" x2="6" y2="6" stroke={EDITORIAL.rule} strokeWidth="1.5" />
                  <path d={item.miniPath} fill="none" stroke={item.color} strokeWidth="3" />
                </svg>
                <div style={{ fontSize: 14, fontWeight: 700, color: EDITORIAL.ink }}>{item.nameAr}</div>
              </div>
            );
          })}
        </div>
      </div>
    </EditorialSheet>
  );
};
