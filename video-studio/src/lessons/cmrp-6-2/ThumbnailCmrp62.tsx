import React from 'react';
import { AbsoluteFill } from 'remotion';
import { EDITORIAL, IBM_ARABIC, IBM_MONO, SCADA } from '../../design/tokens';

export const ThumbnailCmrp62: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: EDITORIAL.paper, fontFamily: IBM_ARABIC, direction: 'rtl', display: 'grid', gridTemplateColumns: '0.9fr 1.1fr' }}>
      <div style={{ backgroundColor: SCADA.bg, padding: 40, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', direction: 'ltr' }}>
        <div style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, color: '#38BDF8' }}>BSC // LEADING vs LAGGING</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 20, color: '#38BDF8', fontWeight: 800 }}>MTBF = 245 HRS</div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 20, color: SCADA.amber, fontWeight: 800 }}>MTTR = 5.0 HRS</div>
          <div style={{ backgroundColor: '#171A21', borderRadius: 10, padding: 16, fontFamily: IBM_MONO, fontSize: 20, color: SCADA.emerald, fontWeight: 800 }}>AVAIL = 98.0%</div>
        </div>
        <div style={{ fontFamily: IBM_MONO, fontSize: 20, fontWeight: 900, color: SCADA.red }}>NO PENCIL WHIPPING!</div>
      </div>
      <div style={{ padding: '48px 54px 90px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ backgroundColor: EDITORIAL.brandBlue, color: '#FFFFFF', fontFamily: IBM_MONO, fontSize: 18, fontWeight: 800, padding: '8px 16px', borderRadius: 8 }}>CMRP 6.2 // GRIDFIX</span>
          <span style={{ fontFamily: IBM_MONO, fontSize: 18, fontWeight: 700, color: EDITORIAL.inkMuted }}>BSC &amp; MTBF</span>
        </div>
        <div>
          <div style={{ fontSize: 28, fontWeight: 800, color: EDITORIAL.redline, marginBottom: 10 }}>التزام PM 98%… والأعطال بتزيد؟!</div>
          <h1 style={{ margin: 0, fontSize: 56, lineHeight: 1.15, fontWeight: 900, color: EDITORIAL.ink }}>
            بطاقة الأداء المتوازن
            <br />
            <span style={{ color: EDITORIAL.brandBlue }}>Leading vs Lagging</span>
          </h1>
          <p style={{ margin: '18px 0 0', fontSize: 26, fontWeight: 700, color: EDITORIAL.inkMuted }}>MTBF و MTTR والإتاحة + التأشير الشكلي</p>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 20, fontWeight: 800, color: EDITORIAL.ink }}>
          <span style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#E2E8F0' }}>4 أبعاد BSC</span>
          <span style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#DCFCE7', color: '#166534' }}>98.0% إتاحة</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
