/**
 * نموذج بيانات شرائح المذاكرة البصرية الصامتة (Visual Focus Deck)
 * يركز على الرسوم الهندسية المتجهة (SVG)، المنحنيات البيانية، والمعادلات المفككة، مع العمق العلمي.
 */

export type VisualSlideType =
  | 'curves-graph' // رسم المنحنيات الهندسية المتجهة SVG
  | 'pf-curve-graph' // رسم منحنى P-F الحقيقي بنقاط الرصد والتكلفة
  | 'formula-board' // تفكيك المعادلات الرياضية بخط رياضي ورموز ملونة
  | 'proportion-bar' // شريط التناسب البصري المقارن
  | 'morph-contrast' // مقارنة بصرية عميقة بين نهجين
  | 'decision-flow'; // مسار قرار هندسي متسلسل

export interface CurveGraphicData {
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  percent: string;
  group: 'age' | 'random';
  description: string;
  failureMechanism: string;
  suitableStrategy: string;
  highlight?: boolean;
}

export interface PFCurveMarker {
  name: string;
  nameEn: string;
  costMultiplier: string;
  estimatedCost: string;
  technology: string;
  timeRemaining: string;
  x: number; // 0 to 100
  color: string;
}

export interface FormulaVariable {
  symbol: string;
  name: string;
  meaning: string;
  color: string;
}

export interface VisualSlide {
  id: string;
  type: VisualSlideType;
  badge: string;
  badgeEn?: string;
  title: string;
  technicalPrinciple: string; // المبدأ الهندسي الرصين والعميق
  bilingualTerm?: {
    ar: string;
    en: string;
  };

  // 1. حمولة المنحنيات الهندسية (Curves Graph)
  curvesPayload?: {
    title: string;
    curves: CurveGraphicData[];
  };

  // 2. حمولة منحنى P-F الكامل (P-F Curve Graph)
  pfCurvePayload?: {
    pPointDesc: string;
    fPointDesc: string;
    intervalFormula: string;
    markers: PFCurveMarker[];
  };

  // 3. حمولة تفكيك المعادلة (Formula Board)
  formulaPayload?: {
    expression: string;
    formulaName: string;
    context: string;
    variables: FormulaVariable[];
    operationalRule: string;
  };

  // 4. حمولة شريط التناسب الإحصائي (Proportion Bar)
  proportionPayload?: {
    title: string;
    left: { percent: number; label: string; desc: string; color: string };
    right: { percent: number; label: string; desc: string; color: string };
    implications: string[];
  };

  // 5. حمولة المقارنة المعمقة (Morph Contrast)
  contrastPayload?: {
    bad: {
      title: string;
      subtitle: string;
      practices: string[];
      financialImpact: string;
    };
    good: {
      title: string;
      subtitle: string;
      practices: string[];
      financialImpact: string;
    };
  };

  // 6. مسار القرار الهندسي (Decision Flow)
  flowPayload?: {
    title: string;
    nodes: Array<{
      step: number;
      questionOrAction: string;
      detail: string;
      outcomeType: 'success' | 'warning' | 'danger' | 'info';
    }>;
  };
}

export interface VisualDeckData {
  lessonId: string;
  course: string;
  deckTitle: string;
  deckTitleEn: string;
  slides: VisualSlide[];
}
