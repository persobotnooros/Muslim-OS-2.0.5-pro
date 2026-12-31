import React from 'react';

export type TajweedRuleKind = 'ghunnah' | 'ikhfa' | 'qalqalah' | 'madd' | 'normal';

export interface TajweedSegment {
  text: string;
  rule: TajweedRuleKind;
  ruleDetail?: string;
}

const SUKUN_CHARS = new Set(['\u0652', '\u06E1']); // Standard Sukun and small high head of Khah
const TANWIN_CHARS = new Set(['\u064B', '\u064C', '\u064D', '\u08F0', '\u08F1', '\u08F2']);
const SHADDAH = '\u0651';
const QALQALAH_LETTERS = new Set(['ق', 'ط', 'ب', 'ج', 'د']);
const IDGHAM_LETTERS = new Set(['ي', 'ر', 'م', 'ل', 'و', 'ن']);
const IKHFA_LETTERS = new Set([
  'ت', 'ث', 'ج', 'د', 'ذ', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ف', 'ق', 'ك',
]);
const MADD_MARKS = new Set(['\u0653', '\u06E4']); // Maddah above (~), small high madda
const IQLAB_MARK = '\u06E2'; // Small high Meem isolated

/**
 * Extracts pure Arabic base letters from a word string, stripping diacritics.
 */
function getBaseLetters(word: string): string {
  return word.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08F0-\u08FF]/g, '');
}

/**
 * Analyzes an intact Arabic word (and optional next word) to determine its primary Tajweed rule.
 * Operates at word boundaries to PRESERVE 100% Arabic cursive ligatures without breaking
 * or chopping connected letters (لاتجعل الحروف مقطعة).
 */
function analyzeWordRule(
  word: string,
  nextWord = ''
): { rule: TajweedRuleKind; detailAr: string; detailEn: string } {
  const base = getBaseLetters(word);
  const nextBase = getBaseLetters(nextWord);
  const firstNextLetter = nextBase.length > 0 ? nextBase[0] : '';

  // 1. Madd (المدود الواجبة واللازمة والجائزة - ٤ إلى ٦ حركات) - أحمر قاني
  // Matches words with Maddah symbol, Alef with madda, or special Quranic elongation
  let hasMadd = false;
  for (const ch of word) {
    if (MADD_MARKS.has(ch) || ch === 'آ') {
      hasMadd = true;
      break;
    }
  }
  if (hasMadd) {
    return {
      rule: 'madd',
      detailAr: 'مد (٤ - ٦ حركات)',
      detailEn: 'Madd (4-6 Harakat)',
    };
  }

  // 2. Ghunnah & Idgham (الغنة والإدغام المشدد) - أخضر نضر
  // Noon or Meem with Shaddah (نّ / مّ)
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if ((ch === 'ن' || ch === 'م') && i + 1 < word.length) {
      const rest = word.slice(i + 1, i + 4);
      if (rest.includes(SHADDAH)) {
        return {
          rule: 'ghunnah',
          detailAr: 'غنة مشددة (حركتان)',
          detailEn: 'Ghunnah Mushaddadah',
        };
      }
    }
  }

  // Noon Sakinah / Tanwin before Idgham letters (يرملون)
  const hasTanwin = Array.from(word).some((c) => TANWIN_CHARS.has(c));
  const endsWithNoon = base.endsWith('ن');
  const endsWithNoonSakin =
    endsWithNoon &&
    (word.includes('ن\u0652') || word.includes('ن\u06E1') || !word.match(/ن[\u064E\u064F\u0650]/));

  if ((endsWithNoonSakin || hasTanwin) && firstNextLetter && IDGHAM_LETTERS.has(firstNextLetter)) {
    return {
      rule: 'ghunnah',
      detailAr: 'إدغام بغنة',
      detailEn: 'Idgham with Ghunnah',
    };
  }

  // Meem Sakinah before Meem (Idgham Mithlayn)
  if (base.endsWith('م') && firstNextLetter === 'م') {
    return {
      rule: 'ghunnah',
      detailAr: 'إدغام متماثلين بغنة',
      detailEn: 'Idgham Shafawi',
    };
  }

  // 3. Ikhfa & Iqlab (الإخفاء الشفوي والحقيقي والإقلاب) - برتقالي عنبري
  // Iqlab mark (small Meem above) or Noon/Tanwin before Ba
  if (word.includes(IQLAB_MARK) || ((endsWithNoonSakin || hasTanwin) && firstNextLetter === 'ب')) {
    return {
      rule: 'ikhfa',
      detailAr: 'إقلاب بغنة عند الباء',
      detailEn: 'Iqlab with Ghunnah',
    };
  }

  // Noon Sakinah inside the word followed by an Ikhfa letter (e.g. كنتم، أنزل، أنفسهم)
  for (let i = 0; i < word.length; i++) {
    if (word[i] === 'ن') {
      const remaining = word.slice(i + 1);
      const remainingBase = getBaseLetters(remaining);
      if (remainingBase.length > 0 && IKHFA_LETTERS.has(remainingBase[0])) {
        // Verify it is sakin (has sukun or lacks vowels)
        if (!remaining.match(/^[\u064E\u064F\u0650\u0651]/)) {
          return {
            rule: 'ikhfa',
            detailAr: 'إخفاء حقيقي بغنة',
            detailEn: 'Ikhfa Haqiqi',
          };
        }
      }
    }
  }

  // Noon Sakinah / Tanwin before Ikhfa letters across words (e.g. من قبل)
  if ((endsWithNoonSakin || hasTanwin) && firstNextLetter && IKHFA_LETTERS.has(firstNextLetter)) {
    return {
      rule: 'ikhfa',
      detailAr: 'إخفاء حقيقي بغنة',
      detailEn: 'Ikhfa Haqiqi',
    };
  }

  // Meem Sakinah before Ba (Ikhfa Shafawi)
  if (base.endsWith('م') && firstNextLetter === 'ب') {
    return {
      rule: 'ikhfa',
      detailAr: 'إخفاء شفوي بغنة',
      detailEn: 'Ikhfa Shafawi',
    };
  }

  // 4. Qalqalah (قلقلة قطب جد الساكنة) - أزرق سماوي
  // Any of [ق ط ب ج د] with Sukun mark
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    if (QALQALAH_LETTERS.has(ch) && i + 1 < word.length) {
      const mark = word[i + 1];
      if (SUKUN_CHARS.has(mark)) {
        return {
          rule: 'qalqalah',
          detailAr: 'قلقلة (قطب جد)',
          detailEn: 'Qalqalah',
        };
      }
    }
  }

  return {
    rule: 'normal',
    detailAr: '',
    detailEn: '',
  };
}

/**
 * Splits text into whole-word and separator tokens, detecting rules on intact words
 * to guarantee that letters remain 100% connected and unbroken (غير مقطعة).
 */
export function segmentTajweedText(text: string): TajweedSegment[] {
  if (!text) return [];

  // Split keeping whitespace and Quranic verse/waqf markers as separate tokens
  const rawTokens = text.split(/(\s+|[۝۞۩ۛۖۗۘۚۜ\(\)﴾﴿\[\]\d]+)/g);
  const segments: TajweedSegment[] = [];

  for (let i = 0; i < rawTokens.length; i++) {
    const token = rawTokens[i];
    if (!token) continue;

    // Check if token contains any Arabic letters
    const hasArabicLetter = /[ء-يٱ]/.test(token);
    if (!hasArabicLetter) {
      segments.push({ text: token, rule: 'normal' });
      continue;
    }

    // Find next word token for cross-word context (Idgham, Ikhfa, Iqlab)
    let nextWord = '';
    for (let j = i + 1; j < rawTokens.length; j++) {
      if (/[ء-يٱ]/.test(rawTokens[j])) {
        nextWord = rawTokens[j];
        break;
      }
    }

    const { rule, detailAr } = analyzeWordRule(token, nextWord);
    segments.push({
      text: token,
      rule,
      ruleDetail: detailAr,
    });
  }

  return segments;
}

export function getTajweedRuleName(rule: TajweedRuleKind, isArabic = true): string {
  switch (rule) {
    case 'madd':
      return isArabic ? 'مد (٤ - ٦ حركات)' : 'Madd (Elongation)';
    case 'ghunnah':
      return isArabic ? 'غنة وإدغام (نّ / مّ)' : 'Ghunnah & Idgham';
    case 'ikhfa':
      return isArabic ? 'إخفاء وإقلاب' : 'Ikhfa & Iqlab';
    case 'qalqalah':
      return isArabic ? 'قلقلة (ق ط ب ج د)' : 'Qalqalah';
    default:
      return '';
  }
}

/**
 * High-contrast, vivid Tajweed color classes.
 * Applied at the intact word level using display:inline to PRESERVE Arabic cursive shaping.
 */
export function getTajweedRuleClass(rule: TajweedRuleKind, darkMode: boolean): string {
  switch (rule) {
    case 'madd':
      return darkMode ? 'text-red-400 font-bold' : 'text-red-600 font-bold';
    case 'ghunnah':
      return darkMode ? 'text-emerald-400 font-bold' : 'text-emerald-600 font-bold';
    case 'ikhfa':
      return darkMode ? 'text-amber-300 font-bold' : 'text-amber-600 font-bold';
    case 'qalqalah':
      return darkMode ? 'text-sky-300 font-bold' : 'text-sky-600 font-bold';
    default:
      return '';
  }
}

interface TajweedColoredTextProps {
  text: string;
  enabled: boolean;
  darkMode: boolean;
  filterRule?: 'all' | TajweedRuleKind;
  isArabic?: boolean;
}

/**
 * Educational Quran Tajweed renderer that preserves 100% Arabic cursive letter shaping
 * by styling complete intact words as inline elements rather than splitting internal glyph runs.
 */
export function TajweedColoredText({
  text,
  enabled,
  darkMode,
  filterRule = 'all',
  isArabic = true,
}: TajweedColoredTextProps) {
  if (!enabled) {
    return <>{text}</>;
  }

  const segments = segmentTajweedText(text);

  return (
    <>
      {segments.map((seg, i) => {
        if (seg.rule === 'normal' || (filterRule !== 'all' && seg.rule !== filterRule)) {
          return <React.Fragment key={i}>{seg.text}</React.Fragment>;
        }

        const ruleTitle = seg.ruleDetail || getTajweedRuleName(seg.rule, isArabic);

        return (
          <span
            key={i}
            title={ruleTitle}
            className={`${getTajweedRuleClass(seg.rule, darkMode)} transition-colors duration-150 inline`}
            style={{ display: 'inline', unicodeBidi: 'embed' }}
          >
            {seg.text}
          </span>
        );
      })}
    </>
  );
}

interface TajweedColorLegendProps {
  isArabic: boolean;
  darkMode: boolean;
  activeFilter?: 'all' | TajweedRuleKind;
  onSelectFilter?: (filter: 'all' | TajweedRuleKind) => void;
  onToggleEnabled?: () => void;
  enabled?: boolean;
}

export function TajweedColorLegend({
  isArabic,
  darkMode,
  activeFilter = 'all',
  onSelectFilter,
  onToggleEnabled,
  enabled = true,
}: TajweedColorLegendProps) {
  const items: Array<{
    rule: TajweedRuleKind;
    dot: string;
    labelAr: string;
    labelEn: string;
    exampleAr: string;
  }> = [
    {
      rule: 'madd',
      dot: 'bg-red-500 ring-2 ring-red-400/40',
      labelAr: 'المدود (٤ - ٦ حركات)',
      labelEn: 'Madd (4-6 Harakat)',
      exampleAr: 'السَّمَاءِ / الضَّالِّينَ',
    },
    {
      rule: 'ghunnah',
      dot: 'bg-emerald-500 ring-2 ring-emerald-400/40',
      labelAr: 'الغنة والإدغام',
      labelEn: 'Ghunnah & Idgham',
      exampleAr: 'إِنَّ / مَن يَقُولُ',
    },
    {
      rule: 'ikhfa',
      dot: 'bg-amber-500 ring-2 ring-amber-400/40',
      labelAr: 'الإخفاء والإقلاب',
      labelEn: 'Ikhfa & Iqlab',
      exampleAr: 'مِن قَبْلِ / أَنۢبِئْهُم',
    },
    {
      rule: 'qalqalah',
      dot: 'bg-sky-500 ring-2 ring-sky-400/40',
      labelAr: 'القلقلة (قطب جد)',
      labelEn: 'Qalqalah (5 Letters)',
      exampleAr: 'قَدْ / أَبْصَارِهِمْ',
    },
  ];

  return (
    <div
      data-testid="tajweed-color-legend"
      className={`rounded-2xl border p-3 sm:p-4 shadow-sm space-y-2.5 ${
        darkMode
          ? 'bg-emerald-950/85 border-emerald-800 text-emerald-100'
          : 'bg-white border-emerald-200 text-emerald-950 shadow-sm'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <h4 className="text-xs sm:text-sm font-bold text-amber-500">
            {isArabic ? 'دليل ألوان التجويد المصحفية (متصلة الحروف)' : 'Tajweed Color Guide (Full Cursive)'}
          </h4>
        </div>

        {onToggleEnabled && (
          <button
            type="button"
            onClick={onToggleEnabled}
            className={`px-3 py-1 rounded-xl text-xs font-bold border transition ${
              enabled
                ? 'bg-emerald-600 text-white border-emerald-500'
                : darkMode
                ? 'bg-emerald-900/60 text-amber-200 border-emerald-700'
                : 'bg-emerald-50 text-emerald-900 border-emerald-200'
            }`}
          >
            {enabled
              ? isArabic
                ? 'إخفاء الألوان للاختبار'
                : 'Hide for Self-Test'
              : isArabic
              ? 'إظهار التلوين التجويدي'
              : 'Show Tajweed Colors'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
        {items.map((item) => {
          const isSelected = activeFilter === item.rule;
          return (
            <button
              key={item.rule}
              type="button"
              onClick={() => onSelectFilter?.(isSelected ? 'all' : item.rule)}
              className={`p-2.5 rounded-xl border text-start transition flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-500/20 border-amber-400 ring-2 ring-amber-400/40'
                  : darkMode
                  ? 'bg-emerald-900/40 border-emerald-800/80 hover:border-amber-400/50'
                  : 'bg-emerald-50/60 border-emerald-200/80 hover:bg-emerald-100/50'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={`w-3 h-3 rounded-full shrink-0 ${item.dot}`} aria-hidden="true" />
                <span className="font-bold truncate">{isArabic ? item.labelAr : item.labelEn}</span>
              </div>
              <span className="font-arabic text-amber-500 text-xs sm:text-sm font-semibold opacity-90" dir="rtl">
                {item.exampleAr}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
