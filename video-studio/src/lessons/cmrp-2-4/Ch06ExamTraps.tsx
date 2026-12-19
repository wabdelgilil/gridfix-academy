import React from 'react';
import { EditorialSheet } from '../../design/EditorialSheet';
import { EDITORIAL, IBM_MONO } from '../../design/tokens';

export const Ch06ExamTraps: React.FC<{ subBeats?: Record<string, number> }> = () => {
  return (
    <EditorialSheet
      courseCode="CMRP 2.4"
      chapterTitle="فخاخ امتحان CMRP: بيتا 0.65 و3.8 والإتاحة"
      figureCode="FIG 2.4.6"
      sheetLabel="SHEET 06 / 07"
      referenceNote="CMRP EXAM KEYS // WEIBULL & AVAILABILITY"
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          flex: 1,
          width: '100%',
          height: '100%',
          padding: 28,
          boxSizing: 'border-box',
          gap: 24,
        }}
      >
        {[
          {
            code: 'TRAP 01',
            q: 'مضخة هيدروليكية بمعامل β = 0.65: هل نعمل لها استبدالاً دورياً؟',
            a: 'خطأ! β < 1 يعني وفيات رضع — الصيانة بالزمن تزيد الأعطال. الحل: جودة تركيب وتدشين.',
            color: EDITORIAL.redline,
          },
          {
            code: 'TRAP 02',
            q: 'متى نختار الصيانة الوقائية بالزمن (Time-Based PM)؟',
            a: 'فقط عندما يكون β > 1 (مثل β = 3.8 في بطانات الفرامل) حيث يوجد تآكل مرتبط بالعمر.',
            color: EDITORIAL.emerald,
          },
          {
            code: 'TRAP 03',
            q: 'ماذا يمثل العمر المميز إيتا (η)؟',
            a: 'الزمن الذي يُتوقع أن يفشل عنده 63.2% من مجتمع المعدات.',
            color: EDITORIAL.brandBlue,
          },
          {
            code: 'TRAP 04',
            q: 'ما الفرق بين الإتاحة الذاتية (Ai) والإتاحة التشغيلية؟',
            a: 'Ai = MTBF ÷ (MTBF + MTTR) وتستبعد توقفات الوقائية وتأخير قطع الغيار.',
            color: EDITORIAL.amber,
          },
        ].map((t) => (
          <div
            key={t.code}
            style={{
              backgroundColor: '#FFFFFF',
              border: `2px solid ${t.color}`,
              borderRadius: 12,
              padding: 26,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: IBM_MONO, fontSize: 15, color: t.color, fontWeight: 700 }}>
                {t.code}
              </div>
              <h3 style={{ margin: '8px 0 10px', fontSize: 25, fontWeight: 800 }}>{t.q}</h3>
            </div>
            <div style={{ backgroundColor: EDITORIAL.paper, borderRadius: 8, padding: 16, fontSize: 20, fontWeight: 700 }}>
              {t.a}
            </div>
          </div>
        ))}
      </div>
    </EditorialSheet>
  );
};
