import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp71: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper, fontFamily: IBM_ARABIC, direction: 'rtl', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr' }}>
      <div style={{ backgroundColor: SCADA.bg, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', direction: 'ltr' }}>
        <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: '#38BDF8' }}>FINAL MOCK // 110 Qs • 150 MIN</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 20, color: '#38BDF8', fontWeight: 800 }}>82 SEC / QUESTION</div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 20, color: SCADA.emerald, fontWeight: 800 }}>3-ROUND PACING</div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 20, color: SCADA.amber, fontWeight: 800 }}>PASS TARGET: ≥ 70%</div>
        </div>
        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 900, color: SCADA.emerald }}>NO PENALTY FOR GUESSING!</div>
      </div>
      <div style={{ padding: '48px 54px 90px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ backgroundColor: EDITORIAL.brandBlue, color: '#FFFFFF', fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, padding: '8px 16px', borderRadius: 8 }}>CMRP 7.1 // GRIDFIX</span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>FINAL EXAM GUIDE</span>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: EDITORIAL.redline, marginBottom: 10 }}>كيف تنجح في CMRP من أول محاولة؟</div>
          <h1 style={{ margin: 0, fontSize: 56, lineHeight: 1.15, fontWeight: 900, color: EDITORIAL.ink }}>
            محاكي الامتحان
            <br />
            <span style={{ color: EDITORIAL.brandBlue }}>النهائي (110 أسئلة)</span>
          </h1>
          <p style={{ margin: '18px 0 0', fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>الإقصاء + الـ 3 جولات + العقلية الاستباقية</p>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 20, fontWeight: 800, color: EDITORIAL.ink }}>
          <span style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#E2E8F0' }}>150 دقيقة</span>
          <span style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#DCFCE7', color: '#166534' }}>تقرير تشخيصي للركائز</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
