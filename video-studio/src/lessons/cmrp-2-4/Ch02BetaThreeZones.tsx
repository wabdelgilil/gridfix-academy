import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch02BetaThreeZones: React.FC<{ subBeats?: Record<string, number> }> = ({
  subBeats,
}) => {
  const frame = useCurrentFrame();
  const sRand = subBeats?.random ?? 400;
  const sWear = subBeats?.wearout ?? 800;

  return (
    <EditorialSheet
      courseCode="CMRP 2.4"
      chapterTitle="معامل الشكل بيتا (β < 1, β = 1, β > 1) ومنحنيات ويبول"
      figureCode="FIG 2.4.2"
      sheetLabel="SHEET 02 / 07"
      referenceNote="WEIBULL SHAPE PARAMETER β"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${EDITORIAL.redline}`,
            borderTop: `8px solid ${EDITORIAL.redline}`,
            borderRadius: 12,
            padding: 26,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.redline, fontWeight: 700 }}>
              β &lt; 1 // INFANT MORTALITY
            </div>
            <h2 style={{ margin: '10px 0 10px', fontSize: 28, fontWeight: 800 }}>
              وفيات الرضع (β = 0.65)
            </h2>
            <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
              معدل الفشل ينخفض مع الزمن بسبب عيوب التركيب وجودة القطع (مضخات هيدروليكية).
            </p>
          </div>
          <div style={{ backgroundColor: '#FEF2F2', borderRadius: 8, padding: 16, fontSize: 19, fontWeight: 800, color: EDITORIAL.redline }}>
            التكتيك: جودة + تدشين دقيق + تجربة تشغيل
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${frame >= sRand ? EDITORIAL.brandBlue : EDITORIAL.rule}`,
            borderTop: `8px solid ${EDITORIAL.brandBlue}`,
            borderRadius: 12,
            padding: 26,
            opacity: interpolate(frame, [sRand - 20, sRand + 10], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.brandBlue, fontWeight: 700 }}>
              β = 1 // EXPONENTIAL RANDOM
            </div>
            <h2 style={{ margin: '10px 0 10px', fontSize: 28, fontWeight: 800 }}>
              فشل عشوائي (β = 1.0)
            </h2>
            <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
              معدل فشل ثابت مستقل عن العمر (إلكترونيات). القطعة الجديدة قد تفشل بعد 3 أيام!
            </p>
          </div>
          <div style={{ backgroundColor: '#EFF6FF', borderRadius: 8, padding: 16, fontSize: 19, fontWeight: 800, color: EDITORIAL.brandBlue }}>
            التكتيك: مراقبة مشروطة (CBM) أو RTF
          </div>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            border: `2px solid ${frame >= sWear ? EDITORIAL.emerald : EDITORIAL.rule}`,
            borderTop: `8px solid ${EDITORIAL.emerald}`,
            borderRadius: 12,
            padding: 26,
            opacity: interpolate(frame, [sWear - 20, sWear + 10], [0.25, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: EDITORIAL.emerald, fontWeight: 700 }}>
              β &gt; 1 // AGE-RELATED WEAR-OUT
            </div>
            <h2 style={{ margin: '10px 0 10px', fontSize: 28, fontWeight: 800 }}>
              التقادم والتآكل (β ≈ 3.5–3.8)
            </h2>
            <p style={{ margin: 0, fontSize: 20, color: EDITORIAL.inkMuted, lineHeight: 1.55 }}>
              معدل يرتفع مع العمر (توزيع طبيعي عند 3.5). مثال: بطانات فرامل سيور فحم (5000h).
            </p>
          </div>
          <div style={{ backgroundColor: '#ECFDF5', borderRadius: 8, padding: 16, fontSize: 19, fontWeight: 800, color: EDITORIAL.emerald }}>
            التكتيك: استبدال مجدول قبل الجرف (PM)
          </div>
        </div>
      </div>
    </EditorialSheet>
  );
};
