import { applyArabicTtsGlossary } from './arabic-tts-glossary.mjs';

const ONES = [
  'صفر',
  'واحد',
  'اتنين',
  'تلاتة',
  'أربعة',
  'خمسة',
  'ستة',
  'سبعة',
  'تمانية',
  'تسعة',
  'عشرة',
  'حداشر',
  'اتناشر',
  'تلاتاشر',
  'أربعتاشر',
  'خمستاشر',
  'ستاشر',
  'سبعتاشر',
  'تمنتاشر',
  'تسعتاشر',
];

const TENS = [
  '',
  '',
  'عشرين',
  'تلاتين',
  'أربعين',
  'خمسين',
  'ستين',
  'سبعين',
  'تمانين',
  'تسعين',
];

const HUNDREDS = [
  '',
  'مِيَّة',
  'مِيتِين',
  'تلتومية',
  'ربعمية',
  'خمسمية',
  'ستمية',
  'سبعمية',
  'تمنمية',
  'تسعمية',
];

const ARABIC_INDIC_MAP = {
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

function toAsciiDigits(text) {
  return text.replace(/[٠-٩]/g, (ch) => ARABIC_INDIC_MAP[ch] ?? ch);
}

/**
 * Converts an integer (0..9999) into natural spoken Egyptian Arabic.
 */
export function numberToEgyptianArabic(num) {
  if (!Number.isFinite(num) || num < 0) return String(num);
  const n = Math.floor(num);
  if (n < 20) return ONES[n];
  if (n < 100) {
    const t = Math.floor(n / 10);
    const r = n % 10;
    return r === 0 ? TENS[t] : `${ONES[r]} و${TENS[t]}`;
  }
  if (n < 1000) {
    const h = Math.floor(n / 100);
    const r = n % 100;
    return r === 0 ? HUNDREDS[h] : `${HUNDREDS[h]} و${numberToEgyptianArabic(r)}`;
  }
  if (n < 10000) {
    const th = Math.floor(n / 1000);
    const r = n % 1000;
    let prefix;
    if (th === 1) prefix = 'ألف';
    else if (th === 2) prefix = 'ألفين';
    else prefix = `${ONES[th]} تلاف`;
    return r === 0 ? prefix : `${prefix} و${numberToEgyptianArabic(r)}`;
  }
  return String(n);
}

function replaceKnownTermsAndSymbols(text) {
  return text
    .replace(/academy\.gridfix\.net/gi, 'أكاديمي دوت جريد فيكس دوت نت')
    .replace(/gridfix\.net/gi, 'جريد فيكس دوت نت')
    // Spoken form avoids English acronym spelling glitches inside Egyptian narration.
    .replace(/\b(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\b/g, (_, a, b) => {
      const n1 = Number(a);
      const n2 = Number(b);
      if (Number.isInteger(n1) && Number.isInteger(n2) && n1 <= 9999 && n2 <= 9999) {
        return `${numberToEgyptianArabic(n1)} على ${numberToEgyptianArabic(n2)}`;
      }
      return `${a} على ${b}`;
    })
    .replace(/±\s*(\d+)\s*%/g, (_, d) => `موجب أو سالب ${numberToEgyptianArabic(Number(d))} فِي المِيَّة`)
    .replace(/(\d+)\s*%/g, (_, d) => `${numberToEgyptianArabic(Number(d))} فِي المِيَّة`)
    .replace(/(\d+)\s*-\s*(\d+)/g, (_, a, b) => `${numberToEgyptianArabic(Number(a))} لـ ${numberToEgyptianArabic(Number(b))}`)
    .replace(/\b(\d+)\.(\d+)\b/g, (_, a, b) => `${numberToEgyptianArabic(Number(a))} بوينت ${numberToEgyptianArabic(Number(b))}`);
}

function replaceStandaloneNumbers(text) {
  return text.replace(
    /(^|[^\p{L}\d])(و)?(\d{1,4})(?=$|[^\p{L}\d])/gu,
    (match, prefix, waw, digits) => {
      const value = Number(digits);
      if (!Number.isInteger(value)) return match;
      return `${prefix}${waw ?? ''}${numberToEgyptianArabic(value)}`;
    },
  );
}

function cleanPunctuation(text) {
  return text
    .replace(/[—–]/g, '، ')
    .replace(/\.{3,}/g, '، ')
    .replace(/\r?\n+/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\s+،/g, '،')
    .replace(/،\s*،+/g, '، ')
    .replace(/^\s+|\s+$/gm, '')
    .trim();
}

/**
 * Prepares Arabic + English code-switching lesson text for audio.cpp VoiceTuT-TTS,
 * which bypasses VoiceTuT's Python normalizer and passes text straight to the tokenizer.
 */
export function normalizeForVoiceTut(rawText) {
  let out = toAsciiDigits(rawText);
  out = replaceKnownTermsAndSymbols(out);
  out = replaceStandaloneNumbers(out);
  out = cleanPunctuation(out);
  out = applyArabicTtsGlossary(out);
  return out;
}
