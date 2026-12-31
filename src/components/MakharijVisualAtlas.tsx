import React, { useEffect, useState } from 'react';
import { Maximize2, X, Eye, Sparkles } from 'lucide-react';
import type { MakhrajEntry } from '../data/tajweedData';

import overviewImg from '../assets/images/makharij_overview_diagram_1798713841582.jpg';
import jawfImg from '../assets/images/makharij_jawf_diagram_1798713841329.jpg';
import halqImg from '../assets/images/makharij_halq_diagram_1798713842651.jpg';
import lisanImg from '../assets/images/makharij_lisan_diagram_1798713843815.jpg';
import shafatanImg from '../assets/images/makharij_shafatan_diagram_1798713843318.jpg';
import khayshumImg from '../assets/images/makharij_khayshum_diagram_1798713843877.jpg';

export type AtlasAreaId = 'all' | MakhrajEntry['areaId'];

interface LegendItem {
  dotClass: string;
  labelAr: string;
  labelEn: string;
  lettersAr: string;
  detailAr: string;
  detailEn: string;
}

interface DiagramMeta {
  id: AtlasAreaId;
  image: string;
  titleAr: string;
  titleEn: string;
  shortLabelAr: string;
  shortLabelEn: string;
  subtitleAr: string;
  subtitleEn: string;
  altAr: string;
  altEn: string;
  bookNoteAr: string;
  bookNoteEn: string;
  legend: LegendItem[];
}

export const MAKHARIJ_DIAGRAMS: DiagramMeta[] = [
  {
    id: 'all',
    image: overviewImg,
    titleAr: 'اللوحة الجامعة للمخارج العامة الخمسة',
    titleEn: 'Overview of the 5 Major Articulation Areas',
    shortLabelAr: 'اللوحة الجامعة',
    shortLabelEn: 'Overview',
    subtitleAr: 'خريطة تشريحية توضيحية لجهاز النطق البشري كما قسّمه علماء التجويد وحرّره د. أيمن سويد',
    subtitleEn: 'Anatomical map of the human vocal tract organized into the 5 classical articulation regions',
    altAr: 'رسم تشريحي لمقطع جانبي للرأس يوضح المخارج العامة الخمسة للحروف العربية',
    altEn: 'Sagittal cross-section diagram of the head showing the 5 major Arabic articulation regions',
    bookNoteAr: 'تُقسّم مخارج الحروف العربية الـ 17 على 5 مخارج رئيسية: الجوف، الحلق، اللسان، الشفتان، والخيشوم.',
    bookNoteEn: 'All 17 specific Arabic articulation points fall under 5 main areas: Jawf, Halq, Lisan, Shafatan, and Khayshum.',
    legend: [
      {
        dotClass: 'bg-sky-400',
        labelAr: 'الخيشوم (التجويف الأنفي)',
        labelEn: 'Al-Khayshum (Nasal Cavity)',
        lettersAr: 'الغنة (ن / م)',
        detailAr: 'مخرج الغنة الملازمة للنون والميم في جميع أحوالهما.',
        detailEn: 'Resonance chamber for Ghunnah on Nun and Mim.',
      },
      {
        dotClass: 'bg-amber-500',
        labelAr: 'الجوف (خلاء الحلق والفم)',
        labelEn: 'Al-Jawf (Oral & Throat Cavity)',
        lettersAr: 'ا و ي (المدية)',
        detailAr: 'مخرج مقدّر لحروف المد الثلاثة بانسياب الصوت.',
        detailEn: 'Approximate cavity exit for the 3 elongated vowels.',
      },
      {
        dotClass: 'bg-emerald-700',
        labelAr: 'الحلق (3 مخارج)',
        labelEn: 'Al-Halq (Throat — 3 Exits)',
        lettersAr: 'ء هـ • ع ح • غ خ',
        detailAr: 'يشمل أقصى ووسط وأدنى الحلق.',
        detailEn: 'Spans vocal cords, epiglottis, and uvular region.',
      },
      {
        dotClass: 'bg-rose-400',
        labelAr: 'اللسان (10 مخارج)',
        labelEn: 'Al-Lisan (Tongue — 10 Exits)',
        lettersAr: '18 حرفاً',
        detailAr: 'أكبر منطقة نطقية؛ تشمل أقصى اللسان ووسطه وحافتيه وطرفه.',
        detailEn: 'Most prolific articulator covering 18 Arabic letters.',
      },
      {
        dotClass: 'bg-emerald-500',
        labelAr: 'الشفتان (مخرجان)',
        labelEn: 'Al-Shafatan (Lips — 2 Exits)',
        lettersAr: 'ف • ب م و',
        detailAr: 'تشترك فيها الشفة السفلى مع الثنايا العليا، أو الشفتان معاً.',
        detailEn: 'Lower lip + upper incisors (Fa), and bilabial (Ba, Mim, Waw).',
      },
    ],
  },
  {
    id: 'jawf',
    image: jawfImg,
    titleAr: 'مخرج الجوف (مخرج مقدّر)',
    titleEn: 'Al-Jawf (Oral & Pharyngeal Cavity)',
    shortLabelAr: 'الجوف (1)',
    shortLabelEn: 'Jawf (1)',
    subtitleAr: 'انسياب هواء الصوت من الأوتار الصوتية عبر فراغ الحلق والفم دون انغلاق',
    subtitleEn: 'Unobstructed airflow from the vocal cords through the throat and mouth cavity',
    altAr: 'رسم توضيحي لمخرج الجوف يبين اهتزاز الأوتار الصوتية وانسياب الصوت عبر الفم',
    altEn: 'Diagram of Al-Jawf showing golden vocal fold markers and airflow exiting the open mouth',
    bookNoteAr: 'في الألف يكون الفم مفتوحاً واللسان مستوياً، وفي الواو تنضم الشفتان مع ارتفاع أقصى اللسان، وفي الياء يرتفع وسط اللسان.',
    bookNoteEn: 'Mouth opens flat for Alif; lips round with elevated back tongue for Waw; mid-tongue rises for Ya.',
    legend: [
      {
        dotClass: 'bg-amber-500',
        labelAr: 'منطقة الأوتار الصوتية (الحلقات الذهبية)',
        labelEn: 'Vocal Cords (Golden Rings)',
        lettersAr: 'مصدر الصوت',
        detailAr: 'تهتز الأوتار الصوتية لتوليد الصوت المجهور في حروف المد الثلاثة.',
        detailEn: 'Vocal folds vibrate to generate voiced vowel resonance.',
      },
      {
        dotClass: 'bg-emerald-600',
        labelAr: 'مسار الصوت في خلاء الحلق والفم',
        labelEn: 'Open Oral-Pharyngeal Airflow',
        lettersAr: 'ا و ي (المدية)',
        detailAr: 'يمر الصوت بانسياب تام دون اصطدام بجزء محدد حتى ينتهي بانقطاع الهواء، مع إغلاق الخيشوم.',
        detailEn: 'Air exits smoothly without obstruction while the nasal passage stays closed.',
      },
    ],
  },
  {
    id: 'halq',
    image: halqImg,
    titleAr: 'مخارج الحلق الثلاثة',
    titleEn: 'The 3 Throat Articulation Points (Al-Halq)',
    shortLabelAr: 'الحلق (3)',
    shortLabelEn: 'Halq (3)',
    subtitleAr: 'توزيع تشريحي دقيق من الأسفل (الأوتار الصوتية) إلى الأعلى (جذر اللسان والحنك اللحمي)',
    subtitleEn: 'Exact vertical placement from vocal cords up to the uvular/soft-palate zone',
    altAr: 'رسم تشريحي لمنطقة الحلق والبلعوم يوضح مواضع أقصى ووسط وأدنى الحلق بثلاث دوائر ملونة',
    altEn: 'Sagittal throat diagram with three color-coded dots marking lower, middle, and upper pharynx',
    bookNoteAr: 'يبرز في الرسم مواضع العلامات الثلاث كما اعتمدها د. أيمن سويد للتفريق العملي الدقيق بين (ء هـ) و(ع ح) و(غ خ).',
    bookNoteEn: 'Highlights the exact anatomical markers distinguishing Hamza/Ha, Ayn/Ha, and Ghayn/Kha.',
    legend: [
      {
        dotClass: 'bg-amber-600',
        labelAr: 'أدنى الحلق (الدائرة الذهبية العلوية)',
        labelEn: 'Upper Throat (Top Gold Dot)',
        lettersAr: 'غ خ',
        detailAr: 'تلاقي جذر اللسان مع الحنك اللحمي؛ مع جهر ورخاوة للغين وهمس للخاء.',
        detailEn: 'Tongue root near the soft palate/uvula (Ghayn & Kha).',
      },
      {
        dotClass: 'bg-emerald-600',
        labelAr: 'وسط الحلق (الدائرة الخضراء الوسطى)',
        labelEn: 'Middle Throat (Green Dot)',
        lettersAr: 'ع ح',
        detailAr: 'رجوع لسان المزمار إلى الخلف نحو جدار الحلق الخلفي.',
        detailEn: 'Epiglottis retracts toward the back pharyngeal wall (Ayn & Ha).',
      },
      {
        dotClass: 'bg-orange-600',
        labelAr: 'أقصى الحلق (الدائرة السفلية)',
        labelEn: 'Deepest Throat (Lower Coral Dot)',
        lettersAr: 'ء هـ',
        detailAr: 'منطقة الأوتار الصوتية: انغلاق تام للهمزة الساكنة، وانفتاح جزئي للهاء.',
        detailEn: 'At the vocal cords: closure/release for Hamza, breathy narrowing for Ha.',
      },
    ],
  },
  {
    id: 'lisan',
    image: lisanImg,
    titleAr: 'تقسيم مناطق اللسان (10 مخارج)',
    titleEn: 'Tongue Articulation Zones (10 Exits)',
    shortLabelAr: 'اللسان (10)',
    shortLabelEn: 'Lisan (10)',
    subtitleAr: 'أقسام سطح اللسان بالخطوط المتقطعة من أقصاه عند الحنك اللحمي إلى منتهى طرفه عند الثنايا',
    subtitleEn: 'Dashed surface zones mapping back, middle, side edges, and tip of the tongue',
    altAr: 'رسم تشريحي للفم واللسان والأسنان يوضح تقسيم سطح اللسان إلى مناطق المخارج العشرة',
    altEn: 'Oral cavity diagram dividing the tongue into dashed articulation regions from back to tip',
    bookNoteAr: 'تتدرج المخارج من الخلف إلى الأمام: القاف والكاف في أقصى اللسان، ثم وسطه، ثم حافته (ض، ل)، ثم طرفه مع اللثة وأصول الثنايا وأطرافها.',
    bookNoteEn: 'Ordered back-to-front: Qaf/Kaf, mid-tongue (Jim/Shin/Ya), lateral edges (Dad/Lam), and tip.',
    legend: [
      {
        dotClass: 'bg-emerald-800',
        labelAr: 'أقصى اللسان (مخرجَان)',
        labelEn: 'Back of Tongue (2 Exits)',
        lettersAr: 'ق • ك',
        detailAr: 'القاف مع الحنك اللحمي، والكاف أمامها قليلاً عند التقاء اللحمي بالعظمي.',
        detailEn: 'Qaf on soft palate; Kaf slightly forward at soft/hard palate junction.',
      },
      {
        dotClass: 'bg-amber-500',
        labelAr: 'وسط اللسان وحافته',
        labelEn: 'Middle & Lateral Edges',
        lettersAr: 'ج ش ي • ض • ل',
        detailAr: 'الوسط مع الحنك الأعلى، وإحدى الحافتين مع الأضراس العليا للضاد، وأدناهما للام.',
        detailEn: 'Mid-tongue for Jim/Shin/Ya; molar edges for Dad; front edge for Lam.',
      },
      {
        dotClass: 'bg-teal-600',
        labelAr: 'طرف اللسان واللثة (النطعية والذلقية)',
        labelEn: 'Tip & Alveolar Ridge',
        lettersAr: 'ن • ر • ط د ت',
        detailAr: 'مع لثة الثنايا العليا للنون والراء (مع ترك فجوة لطيفة للراء)، وأصولها للطاء والدال والتاء.',
        detailEn: 'Upper gum ridge for Nun/Ra; roots of upper incisors for Ta/Dal/Ta.',
      },
      {
        dotClass: 'bg-emerald-400',
        labelAr: 'منتهى طرف اللسان (الصفير واللثوية)',
        labelEn: 'Tip with Teeth (Sibilants & Interdentals)',
        lettersAr: 'ص ز س • ظ ذ ث',
        detailAr: 'محاذي للصفحة الداخلية للثنايا السفلى للصفير، ومع أطراف الثنايا العليا للثوية.',
        detailEn: 'Lower incisors for Sad/Zay/Sin; upper tooth edges for Dha/Dhal/Tha.',
      },
    ],
  },
  {
    id: 'shafatan',
    image: shafatanImg,
    titleAr: 'مخرجا الشفتين',
    titleEn: 'The 2 Lip Articulation Points (Al-Shafatan)',
    shortLabelAr: 'الشفتان (2)',
    shortLabelEn: 'Shafatan (2)',
    subtitleAr: 'المقارنة البصرية بين الفاء (يميناً/يساراً) والباء والميم بانطباق الشفتين والواو باستدارتهما',
    subtitleEn: 'Side-by-side comparison of labiodental Fa, closed bilabial Ba/Mim, and rounded Waw',
    altAr: 'رسم توضيحي من لوحتين يبين مخرج الفاء من باطن الشفة السفلى ومخرج الباء والميم بانطباق الشفتين والواو باستدارتهما',
    altEn: 'Dual-panel lip diagram showing Fa articulation and closed/rounded bilabial articulations',
    bookNoteAr: 'يُنبّه د. أيمن سويد على عدم ضم الشفتين عند تفخيم الصاد ونحوها؛ بل يقتصر الضم على المضموم والواو.',
    bookNoteEn: 'Dr. Suwayd reminds learners that lip rounding belongs only to Dammah and Waw—not heavy letters.',
    legend: [
      {
        dotClass: 'bg-amber-500',
        labelAr: 'اللوحة اليسرى: باطن الشفة السفلى مع أطراف الثنايا العليا',
        labelEn: 'Left Panel: Inner Lower Lip + Upper Incisors',
        lettersAr: 'ف',
        detailAr: 'تلامس خفيف يسمح بجريان النفس (همس ورخاوة) كما يشير السهم الذهبي.',
        detailEn: 'Light friction allowing breath flow (amber arrow).',
      },
      {
        dotClass: 'bg-emerald-500',
        labelAr: 'اللوحة اليمنى: انطباق الشفتين معاً',
        labelEn: 'Right Panel: Both Lips Closed Together',
        lettersAr: 'ب • م',
        detailAr: 'انطباق تام للباء والميم، وتُصاحب الميم غنة تخرج من الخيشوم.',
        detailEn: 'Full lip closure for Ba (plosive) and Mim (nasalized).',
      },
      {
        dotClass: 'bg-rose-400',
        labelAr: 'الدائرة الجانبية: استدارة الشفتين إلى الأمام',
        labelEn: 'Side Inset: Forward Lip Rounding',
        lettersAr: 'و (غير المدية)',
        detailAr: 'انضمام الشفتين مع بقاء فرجة يمر منها الصوت وارتفاع أقصى اللسان قليلاً.',
        detailEn: 'Lips round with a small central opening for consonant Waw.',
      },
    ],
  },
  {
    id: 'khayshum',
    image: khayshumImg,
    titleAr: 'مخرج الخيشوم (الغنة)',
    titleEn: 'Al-Khayshum (Nasal Cavity — Ghunnah)',
    shortLabelAr: 'الخيشوم (1)',
    shortLabelEn: 'Khayshum (1)',
    subtitleAr: 'انخفاض الحنك اللحمي ليتجه الرنين الصوتي إلى التجويف الأنفي عند النطق بالنون والميم',
    subtitleEn: 'Soft palate lowers so nasal resonance flows upward through the nasal passage',
    altAr: 'رسم تشريحي للتجويف الأنفي يبين خروج صوت الغنة من الخيشوم عند إغلاق الفم',
    altEn: 'Diagram of the nasal passage showing Ghunnah resonance exiting through the nostril',
    bookNoteAr: 'الغنة صوت لذيذ مركب في جسم النون والميم لا ينفك عنهما، وتُضبط أزمنتها على 4 مراتب: أكمل ما تكون، كاملة، ناقصة، أنقص ما تكون.',
    bookNoteEn: 'Inherent nasal resonance in Nun and Mim measured in 4 durations: most complete, complete, incomplete, least.',
    legend: [
      {
        dotClass: 'bg-amber-500',
        labelAr: 'موجة الغنة الخيشومية',
        labelEn: 'Nasal Resonance Flow (Ghunnah)',
        lettersAr: 'ن • م',
        detailAr: 'يمر الرنين الأنفي عبر الخيشوم إلى خارج الأنف عند انفتاح الممر خلف الحنك اللحمي.',
        detailEn: 'Resonance travels through the nasopharyngeal port out the nostril.',
      },
      {
        dotClass: 'bg-emerald-600',
        labelAr: 'الجزء الفموي المكمّل',
        labelEn: 'Oral Companion Exit',
        lettersAr: 'انغلاق الفم',
        detailAr: 'يُغلق المخرج الفموي (بطرف اللسان في النون أو الشفتين في الميم) فينحصر جزء الرنين في الخيشوم.',
        detailEn: 'Mouth closes at tongue tip (Nun) or lips (Mim), directing resonance nasally.',
      },
    ],
  },
];

interface MakharijVisualAtlasProps {
  areaFilter: AtlasAreaId;
  onSelectArea: (area: AtlasAreaId) => void;
  isArabic: boolean;
  darkMode: boolean;
}

export function MakharijVisualAtlas({
  areaFilter,
  onSelectArea,
  isArabic,
  darkMode,
}: MakharijVisualAtlasProps) {
  const [zoomed, setZoomed] = useState(false);

  const activeDiagram =
    MAKHARIJ_DIAGRAMS.find((d) => d.id === areaFilter) || MAKHARIJ_DIAGRAMS[0];

  useEffect(() => {
    if (!zoomed) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomed]);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  return (
    <div className="space-y-4" data-testid="makharij-visual-atlas">
      {/* Main Interactive Diagram Card */}
      <div className={`rounded-2xl p-4 sm:p-5 shadow-md ${cardBg} space-y-4`}>
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-emerald-500/20 pb-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-500">
              <Eye className="w-4 h-4 shrink-0" />
              <span>
                {isArabic
                  ? 'الأطلس التشريحي المصوّر لمخارج الحروف'
                  : 'Illustrated Anatomical Makharij Atlas'}
              </span>
            </div>
            <h3 className={`text-base sm:text-lg font-extrabold ${headingText}`}>
              {isArabic ? activeDiagram.titleAr : activeDiagram.titleEn}
            </h3>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              {isArabic ? activeDiagram.subtitleAr : activeDiagram.subtitleEn}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setZoomed(true)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition shrink-0 ${
              darkMode
                ? 'bg-emerald-950 border border-amber-500/40 text-amber-300 hover:border-amber-400'
                : 'bg-amber-50 border border-amber-300 text-amber-900 hover:bg-amber-100'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{isArabic ? 'تكبير الصورة' : 'Zoom Diagram'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Diagram Image */}
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className={`group relative block w-full overflow-hidden rounded-2xl border-2 transition focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                darkMode
                  ? 'bg-[#fdfbf7] border-amber-500/40 hover:border-amber-400'
                  : 'bg-[#fdfbf7] border-emerald-200 hover:border-amber-400'
              }`}
              aria-label={isArabic ? 'اضغط لتكبير الرسم التشريحي' : 'Click to enlarge diagram'}
            >
              <img
                src={activeDiagram.image}
                alt={isArabic ? activeDiagram.altAr : activeDiagram.altEn}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain aspect-[4/3] block"
              />
              <span className="absolute bottom-2.5 end-2.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/80 text-amber-200 text-[11px] font-bold flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition">
                <Maximize2 className="w-3 h-3" />
                <span>{isArabic ? 'اضغط للتكبير' : 'Tap to zoom'}</span>
              </span>
            </button>
          </div>

          {/* Color-coded Legend & Book Note */}
          <div className="lg:col-span-5 space-y-3">
            <div className="space-y-2.5">
              {activeDiagram.legend.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border ${
                    darkMode
                      ? 'bg-emerald-950/70 border-emerald-800/80'
                      : 'bg-emerald-50/60 border-emerald-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-3 h-3 rounded-full shrink-0 ring-2 ring-white/50 ${item.dotClass}`}
                        aria-hidden="true"
                      />
                      <span className={`text-xs sm:text-sm font-bold leading-snug ${headingText}`}>
                        {isArabic ? item.labelAr : item.labelEn}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-lg font-arabic text-xs sm:text-sm font-bold shrink-0 ${
                        darkMode
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                      dir="rtl"
                    >
                      {item.lettersAr}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    {isArabic ? item.detailAr : item.detailEn}
                  </p>
                </div>
              ))}
            </div>

            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                darkMode
                  ? 'bg-amber-950/35 border-amber-500/35 text-amber-100'
                  : 'bg-amber-50 border-amber-300/80 text-amber-950'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p>
                {isArabic ? activeDiagram.bookNoteAr : activeDiagram.bookNoteEn}
              </p>
            </div>
          </div>
        </div>

        {/* Educational Honesty Attribution */}
        <p
          className={`text-[11px] leading-relaxed pt-2 border-t border-emerald-500/15 ${mutedText}`}
        >
          {isArabic
            ? 'تنويه علمي: هذه رسوم تشريحية توضيحية أُعدّت لتيسير الفهم على طلبة العلم وفق المنهج التعليمي لكتاب «التجويد المصوّر» لفضيلة الدكتور أيمن رشدي سويد (حفظه الله)، وليست نسخاً مصورة من صفحات الكتاب الأصلية.'
            : 'Scholarly note: These are original educational illustrations designed to help students follow Dr. Ayman Rushdi Suwayd’s Al-Tajwid Al-Musawwar methodology—not scanned pages from the original book.'}
        </p>
      </div>

      {/* Quick Visual Thumbnail Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {MAKHARIJ_DIAGRAMS.map((d) => {
          const isSelected = d.id === activeDiagram.id;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => onSelectArea(d.id)}
              className={`rounded-xl overflow-hidden border-2 text-start transition flex flex-col ${
                isSelected
                  ? 'border-amber-500 ring-2 ring-amber-500/30 shadow-md'
                  : darkMode
                  ? 'border-emerald-800 hover:border-amber-500/60 bg-emerald-950/60'
                  : 'border-emerald-200 hover:border-amber-400 bg-white'
              }`}
            >
              <div className="bg-[#fdfbf7] w-full aspect-[4/3] overflow-hidden">
                <img
                  src={d.image}
                  alt={isArabic ? d.shortLabelAr : d.shortLabelEn}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className={`px-2 py-1.5 text-[11px] font-bold text-center truncate w-full ${
                  isSelected
                    ? 'bg-amber-500 text-emerald-950'
                    : darkMode
                    ? 'text-amber-100'
                    : 'text-emerald-950'
                }`}
              >
                {isArabic ? d.shortLabelAr : d.shortLabelEn}
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Zoom Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={isArabic ? activeDiagram.titleAr : activeDiagram.titleEn}
          onClick={() => setZoomed(false)}
        >
          <div
            className={`relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl p-4 sm:p-6 space-y-4 ${
              darkMode
                ? 'bg-emerald-950 border border-amber-500/40 text-amber-50'
                : 'bg-white border border-emerald-200 text-emerald-950'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-base sm:text-xl font-extrabold">
                  {isArabic ? activeDiagram.titleAr : activeDiagram.titleEn}
                </h4>
                <p className={`text-xs sm:text-sm ${mutedText}`}>
                  {isArabic ? activeDiagram.subtitleAr : activeDiagram.subtitleEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label={isArabic ? 'إغلاق الصورة' : 'Close zoom'}
                className="p-2 rounded-xl bg-amber-500 text-emerald-950 hover:bg-amber-400 transition shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden bg-[#fdfbf7] border border-emerald-200">
              <img
                src={activeDiagram.image}
                alt={isArabic ? activeDiagram.altAr : activeDiagram.altEn}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[60vh] object-contain mx-auto block"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {activeDiagram.legend.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border text-xs ${
                    darkMode
                      ? 'bg-emerald-900/60 border-emerald-800'
                      : 'bg-emerald-50/70 border-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-bold mb-0.5">
                    <span className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} />
                      {isArabic ? item.labelAr : item.labelEn}
                    </span>
                    <span className="font-arabic text-amber-500" dir="rtl">
                      {item.lettersAr}
                    </span>
                  </div>
                  <p className={mutedText}>{isArabic ? item.detailAr : item.detailEn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
