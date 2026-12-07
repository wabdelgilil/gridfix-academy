/**
 * Engineering Arabic TTS Pronunciation Dictionary.
 * Uses Unicode-aware boundaries (since JS \b only matches ASCII) to apply
 * targeted tashkeel ONLY to the TTS stream while keeping on-screen text clean.
 */
const WORD_MAP = [
  ['العمرة', 'العَمْرَة'],
  ['عمرة', 'عَمْرَة'],
  ['العمرات', 'العَمْرَات'],
  ['عمرات', 'عَمْرَات'],
  ['الطلمبة', 'الطُّلُمْبَة'],
  ['طلمبة', 'طُلُمْبَة'],
  ['طلمبات', 'طُلُمْبَات'],
  ['المحامل', 'المَحَامِل'],
  ['محامل', 'مَحَامِل'],
  ['الفشل', 'الفَشَل'],
  ['فشل', 'فَشَل'],
  ['المعدة', 'المُعِدَّة'],
  ['معدة', 'مُعِدَّة'],
  ['المعدات', 'المُعِدَّات'],
  ['معدات', 'مُعِدَّات'],
  ['العطل', 'العُطْل'],
  ['عطل', 'عُطْل'],
  ['الأعطال', 'الأَعْطَال'],
  ['أعطال', 'أَعْطَال'],
  ['التقادم', 'التَّقَادُم'],
  ['تقادم', 'تَقَادُم'],
  ['الشحم', 'الشَّحْم'],
  ['شحم', 'شَحْم'],
  ['التشحيم', 'التَّشْحِيم'],
  ['التروس', 'التُّرُوس'],
  ['تروس', 'تُرُوس'],
  ['التآكل', 'التَّآكُل'],
  ['تآكل', 'تَآكُل'],
  ['المحاذاة', 'المُحَاذَاة'],
  ['محاذاة', 'مُحَاذَاة'],
];

const COMPILED_RULES = WORD_MAP.map(([plain, voweled]) => ({
  regex: new RegExp(`(^|[^\\p{L}\\p{M}])${plain}(?=$|[^\\p{L}\\p{M}])`, 'gu'),
  replacement: `$1${voweled}`,
}));

export function applyArabicTtsGlossary(rawText) {
  let out = rawText;
  for (const { regex, replacement } of COMPILED_RULES) {
    out = out.replace(regex, replacement);
  }
  return out;
}
