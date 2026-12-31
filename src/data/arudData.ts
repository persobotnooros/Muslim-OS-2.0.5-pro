export type ArudDomain = 'intro' | 'buhur' | 'zihaf_illah' | 'qawafi';

export interface ArudFootRule {
  nameAr: string;
  nameEn: string;
  tafeelahAr: string;
  tafeelahEn: string;
  waznAr: string;
  waznEn: string;
}

export interface ArudBahr {
  id: string;
  order: number;
  nameAr: string;
  nameEn: string;
  circleAr: string; // الدائرة العروضية
  circleEn: string;
  keyVerseSadrAr: string;
  keyVerseAjuzAr: string;
  keyVersePoetAr: string;
  tafilatAr: string[];
  tafilatEn: string[];
  summaryAr: string;
  summaryEn: string;
  notesAr: string;
  notesEn: string;
}

export interface ArudZihafIllahItem {
  id: string;
  type: 'zihaf' | 'illah';
  nameAr: string;
  nameEn: string;
  definitionAr: string;
  definitionEn: string;
  exampleAr: string;
  exampleEn: string;
}

export interface QafiyahRuleItem {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  exampleAr: string;
  exampleEn: string;
}

export interface ArudChapter {
  id: string;
  domain: ArudDomain;
  order: number;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  pointsAr: string[];
  pointsEn: string[];
  sourceNoteAr: string;
  sourceNoteEn: string;
}

export interface ArudReferenceBook {
  id: string;
  titleAr: string;
  titleEn: string;
  authorAr: string;
  authorEn: string;
  roleAr: string;
  roleEn: string;
}

export interface ArudQuizQuestion {
  id: string;
  domain: ArudDomain;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export const ARUD_DOMAIN_META: Array<{ id: ArudDomain; titleAr: string; titleEn: string }> = [
  { id: 'intro', titleAr: 'مبادئ علم العروض والكتابة العروضية', titleEn: 'Foundations & Arud Transcription' },
  { id: 'buhur', titleAr: 'بحور الشعر العربي الستة عشر', titleEn: 'The 16 Poetic Meters (Buhur)' },
  { id: 'zihaf_illah', titleAr: 'الزحافات والعلل (تغييرات التفاعيل)', titleEn: 'Zihaf & Illah (Metrical Alterations)' },
  { id: 'qawafi', titleAr: 'علم القوافي (حروفها الحركات والعيوب)', titleEn: 'Rhyme Science (Qawafi)' },
];

// ============================================================================
// 1. الأصول والكتابة العروضية والتفاعيل العشر الأساسية
// ============================================================================
export const ARUD_TAFEELAT: ArudFootRule[] = [
  { nameAr: 'فعولن', nameEn: 'Fa’ulun', tafeelahAr: 'فعولن', tafeelahEn: '//0/0', waznAr: 'بحت / متحرك ساكن متحرك ساكن متحرك', waznEn: 'Short-Short-Long-Short-Long' },
  { nameAr: 'فاعلن', nameEn: 'Fa’ilun', tafeelahAr: 'فاعلن', tafeelahEn: '/0/0/0', waznAr: 'متحرك ساكن متحرك ساكن متحرك', waznEn: 'Long-Short-Long-Short-Long' },
  { nameAr: 'مفاعيلن', nameEn: 'Mafa’ilun', tafeelahAr: 'مفاعيلن', tafeelahEn: '//0/0/0/0', waznAr: 'متحركان ساكن متحرك ساكن متحرك ساكن', waznEn: 'Short-Short-Long-Short-Long-Short-Long' },
  { nameAr: 'مستفعلن', nameEn: 'Mustaf’ilun', tafeelahAr: 'مستفعلن', tafeelahEn: '/0/0/0/0/0', waznAr: 'متحركان ساكنان متحرك ساكن متحرك', waznEn: 'Long-Long-Short-Long-Short-Long' },
  { nameAr: 'فاعلاتن', nameEn: 'Fa’ilatun', tafeelahAr: 'فاعلاتن', tafeelahEn: '/0/0/0/0/0', waznAr: 'متحرك ساكن متحرك ساكن متحرك ساكن', waznEn: 'Long-Short-Long-Short-Long-Long' },
  { nameAr: 'مفاعلتن', nameEn: 'Mufa’alatun', tafeelahAr: 'مفاعلتن', tafeelahEn: '//0///0/0', waznAr: 'متحركان ساكن وثلاثة متحركات وساكن', waznEn: 'Short-Short-Long-Short-Short-Short-Long' },
  { nameAr: 'متفاعلن', nameEn: 'Mutafa’ilun', tafeelahAr: 'متفاعلن', tafeelahEn: '///0/0/0', waznAr: 'ثلاثة متحركات ساكن متحرك ساكن متحرك', waznEn: 'Short-Short-Short-Long-Short-Long' },
  { nameAr: 'مفعولاتُ', nameEn: 'Mafu’latu', tafeelahAr: 'مفعولاتُ', tafeelahEn: '/0/0/0//0', waznAr: 'متحركان ساكن متحرك ساكن متحركان', waznEn: 'Long-Long-Long-Short-Short' },
  { nameAr: 'مستفعِلُنْ (باختلاف الموضع)', nameEn: 'Mustaf’ilun (Variant)', tafeelahAr: 'مستفعلن', tafeelahEn: '/0/0//0/0', waznAr: 'متحركان ساكن متحركان ساكن', waznEn: 'Long-Long-Short-Short-Long-Long' },
  { nameAr: 'فَاعِلَاتُنْ (السباعية)', nameEn: 'Fa’ilatun Variant', tafeelahAr: 'فاعلاتن', tafeelahEn: '/0/0/0/0/0', waznAr: 'متحرك ساكن متحرك ساكن متحرك ساكن', waznEn: 'Long-Short-Long-Short-Long-Long' },
];

// ============================================================================
// 2. بحور الشعر العربي الستة عشر (كاملة مع مفاتيحها وتفاصيلها)
// ============================================================================
export const ARUD_BUHUR: ArudBahr[] = [
  {
    id: 'bahr-طويل',
    order: 1,
    nameAr: 'البحر الطويل',
    nameEn: 'Al-Tawil',
    circleAr: 'دائرة المختلف',
    circleEn: 'Circle of Al-Mukhtalif',
    keyVerseSadrAr: 'طويلٌ يمدُّ البحتَ بالودِّ والصفا',
    keyVerseAjuzAr: 'فعولن مفاعيلن فعولن مفاعلُنْ',
    keyVersePoetAr: 'صفية الحلي والخليل بن أحمد',
    tafilatAr: ['فعولن', 'مفاعيلن', 'فعولن', 'مفاعيلن (أو مفاعيلُ)', 'فعولن', 'مفاعيلن', 'فعولن', 'فعولن (أو مفاعيلن)'],
    tafilatEn: ['Fa’ulun', 'Mafa’ilun', 'Fa’ulun', 'Mafa’ilun', 'Fa’ulun', 'Mafa’ilun', 'Fa’ulun', 'Fa’ulun'],
    summaryAr: 'أعظم البحور العربية وأكثرها فخامة وشيوعاً في الشعر العربي القديم والحديث (يمثل نحو ثلث الشعر العربي).',
    summaryEn: 'The most majestic and widely used meter in classical Arabic poetry.',
    notesAr: 'مفتاح البحر: «طويلٌ له دون البحورِ فضائلُ * فعولن مفاعيلن فعولن مفاعلُنْ»',
    notesEn: 'Key verse: Tawil has virtues over all meters...',
  },
  {
    id: 'bahr-مديد',
    order: 2,
    nameAr: 'البحر المديد',
    nameEn: 'Al-Madid',
    circleAr: 'دائرة المختلف',
    circleEn: 'Circle of Al-Mukhtalif',
    keyVerseSadrAr: 'لمديدِ الشعرِ عندي ميسرةْ',
    keyVerseAjuzAr: 'فاعلاتن فاعلن فاعلاتن',
    keyVersePoetAr: 'الخليل بن أحمد الفراهيدي',
    tafilatAr: ['فاعلاتن', 'فاعلن', 'فاعلاتن', 'فاعلاتن', 'فاعلن', 'فاعلاتن'],
    tafilatEn: ['Fa’ilatun', 'Fa’ilun', 'Fa’ilatun', 'Fa’ilatun', 'Fa’ilun', 'Fa’ilatun'],
    summaryAr: 'بحر رقيق مجلوب من تداوب فاعلاتن وفاعلن، قليل الاستعمال مقارنة بالطويل والبسيط.',
    summaryEn: 'A delicate meter combining Fa’ilatun and Fa’ilun feet.',
    notesAr: 'مفتاح البحر: «لمديدِ الشعرِ عندي صفاتُ * فاعلاتن فاعلن فاعلاتن»',
    notesEn: 'Key verse: For the madiq of poetry I have attributes...',
  },
  {
    id: 'bahr-بسيط',
    order: 3,
    nameAr: 'البحر البسيط',
    nameEn: 'Al-Basit',
    circleAr: 'دائرة المختلف',
    circleEn: 'Circle of Al-Mukhtalif',
    keyVerseSadrAr: 'إن البسيطَ لديهِ بسطةٌ أملتْ',
    keyVerseAjuzAr: 'مستفعلن فاعلن مستفعلن فعلن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مستفعلن', 'فاعلن', 'مستفعلن', 'فاعلن', 'مستفعلن', 'فاعلن', 'مستفعلن', 'فعِلن (أو فاعلن)'],
    tafilatEn: ['Mustaf’ilun', 'Fa’ilun', 'Mustaf’ilun', 'Fa’ilun', 'Mustaf’ilun', 'Fa’ilun', 'Mustaf’ilun', 'Fa’ilun'],
    summaryAr: 'ثاني البحور شهرة وجمالاً، يتميز باتساع إيقاعه وقدرته على استيعاب المعاني الطويلة والحماسية.',
    summaryEn: 'Second most famous meter, renowned for epic breadth and narrative drive.',
    notesAr: 'مفتاح البحر: «إن البسيطَ لديهِ بسطةٌ أملتْ * مستفعلن فاعلن مستفعلن فعلن»',
    notesEn: 'Key verse: Basit has expansive length...',
  },
  {
    id: 'bahr-وافر',
    order: 4,
    nameAr: 'البحر الوافر',
    nameEn: 'Al-Wafir',
    circleAr: 'دائرة المؤتلف',
    circleEn: 'Circle of Al-Mu’talif',
    keyVerseSadrAr: 'بحورُ الشعرِ وافرُها جميلُ',
    keyVerseAjuzAr: 'مفاعلتن مفاعلتن فعولن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مفاعلتن', 'مفاعلتن', 'فعولن', 'مفاعلتن', 'مفاعلتن', 'فعولن'],
    tafilatEn: ['Mufa’alatun', 'Mufa’alatun', 'Fa’ulun', 'Mufa’alatun', 'Mufa’alatun', 'Fa’ulun'],
    summaryAr: 'بحر عذب الإيقاع كثير الدوران في الغزل والفخر والمدح.',
    summaryEn: 'A melodious meter frequently used in romance, praise, and elegy.',
    notesAr: 'مفتاح البحر: «بحورُ الشعرِ وافرُها جميلُ * مفاعلتن مفاعلتن فعولن»',
    notesEn: 'Key verse: The oceans of poetry, their Wafir is beautiful...',
  },
  {
    id: 'bahr-كامل',
    order: 5,
    nameAr: 'البحر الكامل',
    nameEn: 'Al-Kamil',
    circleAr: 'دائرة المؤتلف',
    circleEn: 'Circle of Al-Mu’talif',
    keyVerseSadrAr: 'كملتْ به ديوانُ أشعارِ الورى',
    keyVerseAjuzAr: 'متفاعلن متفاعلن متفاعلن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['متفاعلن', 'متفاعلن', 'متفاعلن', 'متفاعلن', 'متفاعلن', 'متفاعلن'],
    tafilatEn: ['Mutafa’ilun', 'Mutafa’ilun', 'Mutafa’ilun', 'Mutafa’ilun', 'Mutafa’ilun', 'Mutafa’ilun'],
    summaryAr: 'أكثر البحور طرّاً وأعذبها غناءً وتدفقاً، حاز القسم الأكبر من دواوين العرب.',
    summaryEn: 'The most popular and musical meter in classical Arabic literature.',
    notesAr: 'مفتاح البحر: «كَمُلَ الجمالُ من البحورِ الكاملُ * متفاعلن متفاعلن متفاعلن»',
    notesEn: 'Key verse: Beauty is perfected by Al-Kamil...',
  },
  {
    id: 'bahr-هزج',
    order: 6,
    nameAr: 'البحر الهزج',
    nameEn: 'Al-Hazaj',
    circleAr: 'دائرة المؤتلف',
    circleEn: 'Circle of Al-Mu’talif',
    keyVerseSadrAr: 'على الأهزاجِ نغني بالأماني',
    keyVerseAjuzAr: 'مفاعيلن مفاعيلن مفاعيلن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مفاعيلن', 'مفاعيلن', 'مفاعيلن', 'مفاعيلن'],
    tafilatEn: ['Mafa’ilun', 'Mafa’ilun', 'Mafa’ilun', 'Mafa’ilun'],
    summaryAr: 'بحر خفيف الإيقاع صالح للترنم والغناء.',
    summaryEn: 'A light, lyrical meter well-suited to musical chanting.',
    notesAr: 'مفتاح البحر: «تُهزُّ العيسُ بالهزجِ الطروبِ * مفاعيلن مفاعيلن فعولن»',
    notesEn: 'Key verse: Camels are stirred by joyful hazaj...',
  },
  {
    id: 'bahr-رجز',
    order: 7,
    nameAr: 'البحر الرجز',
    nameEn: 'Al-Rajaz',
    circleAr: 'دائرة المجتلب',
    circleEn: 'Circle of Al-Mujtalab',
    keyVerseSadrAr: 'في أبحرِ الأرجازِ بحرٌ يسهلُ',
    keyVerseAjuzAr: 'مستفعلن مستفعلن مستفعلن',
    keyVersePoetAr: 'العرب قديماً',
    tafilatAr: ['مستفعلن', 'مستفعلن', 'مستفعلن', 'مستفعلن', 'مستفعلن', 'مستفعلن'],
    tafilatEn: ['Mustaf’ilun', 'Mustaf’ilun', 'Mustaf’ilun', 'Mustaf’ilun', 'Mustaf’ilun', 'Mustaf’ilun'],
    summaryAr: 'حمار الشعر (يسهل نظم الأرجوزات التعليمية عليه)، وهو بحر مزدوج الأجزاء.',
    summaryEn: 'The workhorse meter for didactic epics (mutun) and lively recitation.',
    notesAr: 'مفتاح البحر: «في أبحرِ الأرجازِ بحرٌ يسهلُ * مستفعلن مستفعلن مستفعلن»',
    notesEn: 'Key verse: Among rajaz seas, a smooth meter...',
  },
  {
    id: 'bahr-رمل',
    order: 8,
    nameAr: 'البحر الرمل',
    nameEn: 'Al-Ramal',
    circleAr: 'دائرة المجتلب',
    circleEn: 'Circle of Al-Mujtalab',
    keyVerseSadrAr: 'رملُ البحورِ يروقُ كلَّ سميعِ',
    keyVerseAjuzAr: 'فاعلاتن فاعلاتن فاعلاتن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['فاعلاتن', 'فاعلاتن', 'فاعلاتن', 'فاعلاتن', 'فاعلاتن', 'فاعلاتن'],
    tafilatEn: ['Fa’ilatun', 'Fa’ilatun', 'Fa’ilatun', 'Fa’ilatun', 'Fa’ilatun', 'Fa’ilatun'],
    summaryAr: 'بحر رقيق متزن يتميز بانسسيابه العذب.',
    summaryEn: 'A smooth, flowing meter with graceful cadence.',
    notesAr: 'مفتاح البحر: «رملُ البحورِ يروقُ ثقلَ العادلِ * فاعلاتن فاعلاتن فاعلاتن»',
    notesEn: 'Key verse: Ramal captivates every listener...',
  },
  {
    id: 'bahr-سريع',
    order: 9,
    nameAr: 'البحر السريع',
    nameEn: 'Al-Sari’',
    circleAr: 'دائرة السريع',
    circleEn: 'Circle of Al-Sari’',
    keyVerseSadrAr: 'بحرٌ سريعٌ مالَهُ من ثانِ',
    keyVerseAjuzAr: 'مستفعلن مستفعلن مفعولاتُ',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مستفعلن', 'مستفعلن', 'مفعولاتُ', 'مستفعلن', 'مستفعلن', 'مفعولاتُ'],
    tafilatEn: ['Mustaf’ilun', 'Mustaf’ilun', 'Mafu’latu', 'Mustaf’ilun', 'Mustaf’ilun', 'Mafu’latu'],
    summaryAr: 'بحر سريع الإيقاع يتدفق بحيوية وحماسة.',
    summaryEn: 'A fast-paced, energetic meter.',
    notesAr: 'مفتاح البحر: «بحرٌ سريعٌ ما لهُ ساحلُ * مستفعلن مستفعلن فاعلن»',
    notesEn: 'Key verse: A swift sea without a shore...',
  },
  {
    id: 'bahr-منسرح',
    order: 10,
    nameAr: 'البحر المنسرح',
    nameEn: 'Al-Munsarih',
    circleAr: 'دائرة السريع',
    circleEn: 'Circle of Al-Sari’',
    keyVerseSadrAr: 'منسرحٌ في الشعرِ يحلو للسامعْ',
    keyVerseAjuzAr: 'مستفعلن مفعولاتُ مستفعلن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مستفعلن', 'مفعولاتُ', 'مستفعلن', 'مستفعلن', 'مفعولاتُ', 'مستفعلن'],
    tafilatEn: ['Mustaf’ilun', 'Mafu’latu', 'Mustaf’ilun', 'Mustaf’ilun', 'Mafu’latu', 'Mustaf’ilun'],
    summaryAr: 'بحر منساق بسهولة مع التفعيلات المزدوجة.',
    summaryEn: 'A flowing meter with dynamic alternating feet.',
    notesAr: 'مفتاح البحر: «منسرحٌ يمنحُ طرْفاً طامعاً * مستفعلن مفعولاتُ مستفعلن»',
    notesEn: 'Key verse: Munsarih grants a hopeful glance...',
  },
  {
    id: 'bahr-خفيف',
    order: 11,
    nameAr: 'البحر الخفيف',
    nameEn: 'Al-Khafif',
    circleAr: 'دائرة المشتبه',
    circleEn: 'Circle of Al-Mushtabah',
    keyVerseSadrAr: 'يا خفيفاً رقتْ به الأوزانُ',
    keyVerseAjuzAr: 'فاعلاتن مستفعلن فاعلاتن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['فاعلاتن', 'مستفعلن', 'فاعلاتن', 'فاعلاتن', 'مستفعلن', 'فاعلاتن'],
    tafilatEn: ['Fa’ilatun', 'Mustaf’ilun', 'Fa’ilatun', 'Fa’ilatun', 'Mustaf’ilun', 'Fa’ilatun'],
    summaryAr: 'بحر خفيف الرشيق يكثر في الشعر الأندلسي والموشحات والشعر المعاصر.',
    summaryEn: 'A light, agile meter widely loved in Andalusian muwashshahat and modern poetry.',
    notesAr: 'مفتاح البحر: «يا خفيفاً خفت به الحركاتُ * فاعلاتن مستفعلن فاعلاتن»',
    notesEn: 'Key verse: O light meter whose movements dance...',
  },
  {
    id: 'bahr-مضارع',
    order: 12,
    nameAr: 'البحر المضارع',
    nameEn: 'Al-Mudari’',
    circleAr: 'دائرة المشتبه',
    circleEn: 'Circle of Al-Mushtabah',
    keyVerseSadrAr: 'تضارعُ الأبحارَ في الطروبِ',
    keyVerseAjuzAr: 'مفاعيلن فاعلاتن مفاعيلن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مفاعيلن', 'فاعلاتن', 'مفاعيلن', 'مفاعيلن', 'فاعلاتن', 'مفاعيلن'],
    tafilatEn: ['Mafa’ilun', 'Fa’ilatun', 'Mafa’ilun', 'Mafa’ilun', 'Fa’ilatun', 'Mafa’ilun'],
    summaryAr: 'بحر سمي مضارعاً لتضارعه مع المقتضب.',
    summaryEn: 'Named Mudari’ due to its likeness with al-Muqtadab.',
    notesAr: 'مفتاح البحر: «عَدُّوا المضارعَ من بحورِنا * مفاعيلن فاعلاتن مفاعيلن»',
    notesEn: 'Key verse: They count the Mudari’ among our meters...',
  },
  {
    id: 'bahr-مقتضب',
    order: 13,
    nameAr: 'البحر المقتضب',
    nameEn: 'Al-Muqtadab',
    circleAr: 'دائرة المشتبه',
    circleEn: 'Circle of Al-Mushtabah',
    keyVerseSadrAr: 'اقتضبنا من البحورِ طريفاً',
    keyVerseAjuzAr: 'مفعولاتُ مستفعلن مستفعلن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مفعولاتُ', 'مستفعلن', 'مستفعلن', 'مفعولاتُ', 'مستفعلن', 'مستفعلن'],
    tafilatEn: ['Mafu’latu', 'Mustaf’ilun', 'Mustaf’ilun', 'Mafu’latu', 'Mustaf’ilun', 'Mustaf’ilun'],
    summaryAr: 'بحر مقتضب الأجزاء.',
    summaryEn: 'A concise extracted meter.',
    notesAr: 'مفتاح البحر: «قُطبتْ بحورُ الشعرِ قطباً * مفعولاتُ مستفعلن مستفعلن»',
    notesEn: 'Key verse: The poetic meters are pivoted...',
  },
  {
    id: 'bahr-مجتث',
    order: 14,
    nameAr: 'البحر المجتث',
    nameEn: 'Al-Mujtatath',
    circleAr: 'دائرة المشتبه',
    circleEn: 'Circle of Al-Mushtabah',
    keyVerseSadrAr: 'اجتثثتُ الشعرَ من بحرِ الجميلْ',
    keyVerseAjuzAr: 'مستفعلن فاعلاتن فاعلاتن',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['مستفعلن', 'فاعلاتن', 'فاعلاتن', 'مستفعلن', 'فاعلاتن', 'فاعلاتن'],
    tafilatEn: ['Mustaf’ilun', 'Fa’ilatun', 'Fa’ilatun', 'Mustaf’ilun', 'Fa’ilatun', 'Fa’ilatun'],
    summaryAr: 'بحر مجتث الأجزاء يتميز برقة إيقاعه.',
    summaryEn: 'An extracted tender meter.',
    notesAr: 'مفتاح البحر: «إنْ جُتثّتِ الأبحارُ تروقُ * مستفعلن فاعلاتن فاعلاتن»',
    notesEn: 'Key verse: When meters are extracted, they charm...',
  },
  {
    id: 'bahr-تقارب',
    order: 15,
    nameAr: 'البحر التقارب',
    nameEn: 'Al-Mutaqarib',
    circleAr: 'دائرة المتفق',
    circleEn: 'Circle of Al-Mutafiq',
    keyVerseSadrAr: 'تقاربَ بحرُ الشجونِ العذابْ',
    keyVerseAjuzAr: 'فعولن فعولن فعولن فعولْ',
    keyVersePoetAr: 'الخليل بن أحمد',
    tafilatAr: ['فعولن', 'فعولن', 'فعولن', 'فعولن', 'فعولن', 'فعولن', 'فعولن', 'فعولن'],
    tafilatEn: ['Fa’ulun', 'Fa’ulun', 'Fa’ulun', 'Fa’ulun', 'Fa’ulun', 'Fa’ulun', 'Fa’ulun', 'Fa’ulun'],
    summaryAr: 'بحر مشهور سريع الإيقاع يشبه ضربات القلب (عليه نظم الحصري والعديد من المتون العلمية).',
    summaryEn: 'A quick, heartbeat-like meter used in many classical didactic poems.',
    notesAr: 'مفتاح البحر: «عن التقاربِ قال الخليلُ * فعولن فعولن فعولن فعولْ»',
    notesEn: 'Key verse: About al-Mutaqarib Al-Khalil said...',
  },
  {
    id: 'bahr-متدارك',
    order: 16,
    nameAr: 'البحر المتدارك (المحدث)',
    nameEn: 'Al-Mutadarik (Al-Muhdath)',
    circleAr: 'دائرة المتفق',
    circleEn: 'Circle of Al-Mutafiq',
    keyVerseSadrAr: 'تداركْتُ ما فاتَ من أبحري',
    keyVerseAjuzAr: 'فاعلن فاعلن فاعلن فاعلُنْ',
    keyVersePoetAr: 'الأخفش الأوسط',
    tafilatAr: ['فاعلن', 'فاعلن', 'فاعلن', 'فاعلن', 'فاعلن', 'فاعلن', 'فاعلن', 'فاعلن'],
    tafilatEn: ['Fa’ilun', 'Fa’ilun', 'Fa’ilun', 'Fa’ilun', 'Fa’ilun', 'Fa’ilun', 'Fa’ilun', 'Fa’ilun'],
    summaryAr: 'استدركه الأخفش على الخليل بن أحمد، ويسمى المحدث أو الخبب.',
    summaryEn: 'Discovered by al-Akhfash as the sixteenth meter (Al-Khabab).',
    notesAr: 'مفتاح البحر: «حركاتُ المحدثِ تنتقلُ * فاعلن فاعلن فاعلن فاعلُنْ»',
    notesEn: 'Key verse: Movements of the modern meter transition...',
  },
];

// ============================================================================
// 3. الزحافات والعلل
// ============================================================================
export const ARUD_ZIHAF_ILLAH: ArudZihafIllahItem[] = [
  {
    id: 'z-khab',
    type: 'zihaf',
    nameAr: 'الخَبْن',
    nameEn: 'Al-Khabn',
    definitionAr: 'حذف الحرف الثاني الساكن من التفعيلة (مثل تحول مستفعلن إلى متفعلن، وفاعلاتن إلى فاعلاتُنْ / فعلاتن).',
    definitionEn: 'Dropping the 2nd quiescent letter of a foot.',
    exampleAr: 'مستفعلن -> متفعلن',
    exampleEn: 'Mustaf’ilun -> Mutaf’ilun',
  },
  {
    id: 'z-idmar',
    type: 'zihaf',
    nameAr: 'الإِضْمَار',
    nameEn: 'Al-Idmar',
    definitionAr: 'تسكين الحرف الثاني المتحرك من التفعيلة (مثل تحول متفاعلن إلى متفاعلن بسكون التاء).',
    definitionEn: 'Sukun on the 2nd moving letter.',
    exampleAr: 'متفاعلن -> متْفاعلن',
    exampleEn: 'Mutafa’ilun -> Mut’fa’ilun',
  },
  {
    id: 'z-tay',
    type: 'zihaf',
    nameAr: 'الطَّيّ',
    nameEn: 'Al-Tayy',
    definitionAr: 'حذف الحرف الرابع الساكن (مثل تحول مستفعلن إلى مستفلن).',
    definitionEn: 'Dropping the 4th quiescent letter.',
    exampleAr: 'مستفعلن -> مستفلن',
    exampleEn: 'Mustaf’ilun -> Mustaflun',
  },
  {
    id: 'i-qasr',
    type: 'illah',
    nameAr: 'القَصْر',
    nameEn: 'Al-Qasr',
    definitionAr: 'حذف ساكن السبب الخفيف وتسْكين ما قبله (مثل تحول فعولن إلى فعولْ، ومفاعيلن إلى مفاعيلْ).',
    definitionEn: 'Dropping the quiescent letter of light sabab and silencing preceding moving letter.',
    exampleAr: 'فعولن -> فعولْ',
    exampleEn: 'Fa’ulun -> Fa’ul',
  },
  {
    id: 'i-hazf',
    type: 'illah',
    nameAr: 'الحَذْف',
    nameEn: 'Al-Hazf',
    definitionAr: 'حذف السبب الخفيف بآخره (مثل تحول فعولن إلى فعو / فعُل، ومفاعيلن إلى مفاعي).',
    definitionEn: 'Dropping the final light sabab entirely.',
    exampleAr: 'فعولن -> فعو',
    exampleEn: 'Fa’ulun -> Fa’u',
  },
  {
    id: 'i-hadz',
    type: 'illah',
    nameAr: 'الحَذْذ',
    nameEn: 'Al-Hadhdh',
    definitionAr: 'حذف الوتد المجموع بآخره (مثل تحول متفاعلن إلى متفا -> مِفْعَل).',
    definitionEn: 'Dropping the final wated majmu’ completely.',
    exampleAr: 'متفاعلن -> مفعل',
    exampleEn: 'Mutafa’ilun -> Mif’al',
  },
];

// ============================================================================
// 4. علم القوافي (أحرف القافية وحركاتها والعيوب)
// ============================================================================
export const ARUD_QAWAFI: QafiyahRuleItem[] = [
  {
    id: 'q-huruf',
    titleAr: 'أحرف القافية الستة',
    titleEn: 'The Six Letters of Qafiyah',
    descriptionAr: 'الروي، الوصل، الخروج، الدخيل، الردف، والأساس. وأعلاها شأناً «الروي» وهو الحرف المبني عليه البيت والذي تلتزم به القصيدة.',
    descriptionEn: 'Al-Rawi (core rhyming consonant), Wasl, Khuruj, Dakhil, Radif, and Asas.',
    exampleAr: 'بيت الشعر ينتهي بحرف الروي (مثل لام زيدٍ أو ميمِ هميمٍ).',
    exampleEn: 'The verse concludes with the Rawi consonant.',
  },
  {
    id: 'q-harakat',
    titleAr: 'حركات القافية الست',
    titleEn: 'The Six Vowels of Qafiyah',
    descriptionAr: 'الرَّفّ، الإشباع، التوجيه، المَجْرَى، الـنَّفَاذ، والرس.',
    descriptionEn: 'Majra, Tawjih, Ishba’, etc., defining vowel qualities surrounding Rawi.',
    exampleAr: 'حركات ما قبل الروي وما بعده.',
    exampleEn: 'Vowels preceding and following the Rawi.',
  },
  {
    id: 'q-uyub',
    titleAr: 'عيوب القافية الشهيرة',
    titleEn: 'Classic Rhyme Flaws (Uyub)',
    descriptionAr: 'الإقواء (اختلاف حركة الروي بين الضم والكسر)، الإيطاء (تكرار كلمة الروي بلفظها ومعناها دون تباعد كافٍ)، التضمين (تعليق معنى البيت الأول بالبيت الثاني لعدم تمام الكلام).',
    descriptionEn: 'Iqwa’ (vowel mismatch), Ita’ (rhyme repetition), and Tadmin (enjambment breaking syntactic completion).',
    exampleAr: 'إقواء: رفع بيت وكسر آخر في الروي.',
    exampleEn: 'Iqwa: alternating damma and kasra on rawi.',
  },
];

// ============================================================================
// 5. أبواب العروض المفصلة والمبوبة
// ============================================================================
export const ARUD_CHAPTERS: ArudChapter[] = [
  {
    id: 'arud-ch1',
    domain: 'intro',
    order: 1,
    titleAr: 'مقدمة علم العروض: تعريفه، واضعه الخليل بن أحمد، وأهميته',
    titleEn: 'Introduction to Arud: Definition, Founder Al-Khalil, & Importance',
    summaryAr: 'نشأة علم العروض على يد الإمام الخليل بن أحمد الفراهيدي (ت ١٧٥ هـ) واستقرائه لأشعار العرب.',
    summaryEn: 'Origins of Arud established by Al-Khalil ibn Ahmad al-Farahidi (d. 175 AH).',
    pointsAr: [
      'العروض لغةً: مكة والمدينة، أو الطريقة، أو الناحية؛ واصطلاحاً: علم تعرف به صحيح أوزان الشعر العربي ومكسورها وما يعتريها من زحاف وعلل.',
      'واضع العلم: الإمام العبقري الخليل بن أحمد الفراهيدي البصري (ت ١٧٥ هـ)، وقد استنبطه برياضته العقلية العميقة واستقرائه لأصوات لغة العرب وأشعارهم.',
      'سمي «عروضاً» لأن الشعر يُعروض عليه (أي يُعرض ويوزن به)، أو لأن العروض جزء من البيت الشعري.',
    ],
    pointsEn: [
      'Arud is the exact metrical science evaluating correctness and flaws in Arabic verse.',
      'Invented by Al-Khalil ibn Ahmad al-Farahidi through brilliant empirical study of Arabic speech.',
      'Named Arud because poetry is weighed against it.',
    ],
    sourceNoteAr: 'العروض للخليل بن أحمد، كتاب العروض لأبي يعقوب الأندلسي، الوافي في العروض والقوافي للتبريزي.',
    sourceNoteEn: 'Al-Arud by Al-Khalil; Al-Wafi fi al-Arud wal-Qawafi by Al-Tabrizi.',
  },
  {
    id: 'arud-ch2',
    domain: 'intro',
    order: 2,
    titleAr: 'قواعد الكتابة العروضية والرموز (المتحرك والساكن)',
    titleEn: 'Rules of Arud Transcription & Syllabic Notation',
    summaryAr: 'القاعدة الذهبية: «كل ما نُطق يُكتب عروضياً، وما لا نُطق لا يُكتب»، وكيفية فك التنوين والشدة والزيادة.',
    summaryEn: 'The golden rule: “Whatever is spoken is transcribed; whatever is silent is omitted.”',
    pointsAr: [
      'قاعدة الكتابة العروضية: «ما نُطق به كُتب ولو لم يُكتب في الإملاء المعتاد، وما لم يُنطق به لم يُكتب ولو كان مرسوماً في المصحف أو الكتاب».',
      'ما يفكك عروضياً: التنوين (يكتب نوناً ساكنة مثل: زيدٌ -> زيدْن)، والشدة (تفك إلى حرفين أولهما ساكن وثانيهما متحرك مثل: رَدَّ -> رَدْدَ)، وإشباع هاء الضمير المضمومة أو المكسورة (لإشباع حركة المد)، وزيادة الواو في مثل (داوود).',
      'ما يُحذف عروضياً: همزة الوصل في درج الكلام، وألف «ال» الشمسية وقمرية (بحسب النطق)، وحروف اللين الواقعة قبل ساكن التقاءً للساكنين.',
      'الرموز العروضية: المتحرك يُرمز له بشرطة مائلة (/)، والساكن يُرمز له بسكون أو دائرة (0).',
    ],
    pointsEn: [
      'Transcription rule: phonetic spelling dictates everything; silent letters are dropped.',
      'Explicit expansions: Nunation becomes a quiescent nun; shaddah splits into two letters; pronoun vowels lengthen into mad.',
      'Omissions: connecting hamzas and suppressed alifs in liaisons.',
      'Notation: moving letters get slash (/), quiescent letters get zero (0).',
    ],
    sourceNoteAr: 'الكتابة العروضية عند الأعراب والعلماء، شرح الشاطبية والعروض، الوافي.',
    sourceNoteEn: 'Classical manuals of Arud transcription.',
  },
  {
    id: 'arud-ch3',
    domain: 'buhur',
    order: 3,
    titleAr: 'دوائر الخليل بن أحمد العروضية وبحور الشعر الستة عشر',
    titleEn: 'Al-Khalil’s Five Circles and the 16 Poetic Meters',
    summaryAr: 'استعراض الدوائر الخمس التي حوت بحور الشعر العربي: دائرة المختلف، المؤتلف، المجتلب، السريع، والمتفق.',
    summaryEn: 'Review of the five structural circles encompassing all 16 classical meters.',
    pointsAr: [
      'رتب الخليل بحور الشعر في خمس دوائر عروضية وهمية تتفرع منها البحور الستة عشر:',
      '١. دائرة المختلف: (الطويل، المديد، البسيط).',
      '٢. دائرة المؤتلف والمجتلب والسريع والمتفق وحفظ أوزانها.',
    ],
    pointsEn: [
      'Al-Khalil organized meters into 5 theoretical circles generating all 16 poetic forms.',
      'Includes Al-Mukhtalif, Al-Mu’talif, Al-Mujtalab, Al-Sari’, and Al-Mutafiq.',
      'Comprehensive organization of prosodic circles.',
    ],
    sourceNoteAr: 'العروض للخليل بن أحمد، عروض الورقة، معجم الأبيات والقوافي.',
    sourceNoteEn: 'Al-Arud by Al-Khalil; classical compendiums.',
  },
  {
    id: 'arud-ch4',
    domain: 'zihaf_illah',
    order: 4,
    titleAr: 'الزحافات والعلل: الفروق الجوهرية وأنواعها المفصلة',
    titleEn: 'Zihaf & Illah: Structural Differences & Detailed Taxonomy',
    summaryAr: 'الفرق بين الزحاف (تغيير يجري في أسباب التفعيلات غير لازم) والعلة (تغيير لازم يثبت في العروض والضرب).',
    summaryEn: 'Distinction between non-binding Zihaf alterations and permanent Illah structural changes.',
    pointsAr: [
      'الزحاف: تغيير يعتري أسباب التفعيلات (الحرف الثاني من السبب غالباً)، وهو طارئ غير لازم (يجوز في البيت ولا يجب التزامه في باقي القصيدة). ومنه: الخبن، الإضمار، الطي، العقص.',
      'العلة: تغيير يلحق الأسباب والأوتاد في عروض البيت (آخر الشطر الأول) أو ضربه (آخر الشطر الثاني)، وهي لازمة (إذا التزمها الشاعر وجب عليه التزامها في كل أبيات القصيدة). ومنه: القصر، الحذف، الحذذ، القطع، التذليل.',
      'ضبط الزحاف والعلة يعين الشاعر على تفعيل الأوزان دون كسر في الإيقاع.',
    ],
    pointsEn: [
      'Zihaf modifies sabab components and is optional/non-binding across the poem.',
      'Illah modifies the final foot of the sadr or ajuz and becomes binding once adopted in a poem.',
    ],
    sourceNoteAr: 'الكتاب لسيبويه، العروض والتبريزي، شروح الأشموني والخضري.',
    sourceNoteEn: 'Kitab Sibawayh; Al-Wafi; classical commentary traditions.',
  },
  {
    id: 'arud-ch5',
    domain: 'qawafi',
    order: 5,
    titleAr: 'علم القوافي: الأحرف والحركات والعيوب والترتيب',
    titleEn: 'Science of Rhyme (Ilm al-Qawafi): Letters, Vowels, and Flaws',
    summaryAr: 'ضبط أواخر الأبيات الشعرية، وحروف القوافي الستة (الروي، الوصل، الخروج، الدخيل، الردف، الأساس)، وحركات القافية.',
    summaryEn: 'Mastering verse endings, the six rhyme letters, vowel qualities, and recognized poetic flaws.',
    pointsAr: [
      'القافية اصطلاحاً: من آخر حرف في البيت إلى أول ساكن يسبقه مع المتحرك الذي قبل الساكن (أو سبعة أحرف بحسب الاعتبار العروضي).',
      'حروف القافية الستة: الروي (العمود الفقري للقصيدة)، الوصل (حرف مد يتبع هاء الضمير أو الروي)، الخروج (واو أو ياء بعد هاء الوصل)، الدخيل (ألف بين ردفين أو ألف وراوي)، الردف (حرف مد يسبق الروي مباشرة)، الأساس.',
      'عيوب القافية: الإقواء، الإيطاء، التضمين، الإسناد، الإكفار، الصرف.',
    ],
    pointsEn: [
      'Qafiyah definition: from the final verse letter back to the nearest quiescent letter plus its preceding vowel.',
      'Six rhyme letters: Rawi, Wasl, Khuruj, Dakhil, Radif, Asas.',
      'Poetic flaws: Iqwa, Ita, Tadmin, etc.',
    ],
    sourceNoteAr: 'القوافي للأخفش، الوافي في العروض والقوافي، ضوابط النظم العربي.',
    sourceNoteEn: 'Al-Qawafi by al-Akhfash; Al-Wafi.',
  },
];

export const ARUD_REFERENCES: ArudReferenceBook[] = [
  {
    id: 'arud-ref-1',
    titleAr: 'كتاب العروض',
    titleEn: 'Kitab al-Arud',
    authorAr: 'الإمام الخليل بن أحمد الفراهيدي (ت ١٧٥ هـ)',
    authorEn: 'Imam Al-Khalil ibn Ahmad (d. 175 AH)',
    roleAr: 'الكتاب الأصل والينبوع الأول الذي استنبط منه علم العروض بمعادلاته الرياضية الصوتية.',
    roleEn: 'The founding primary source establishing classical Arabic prosody.',
  },
  {
    id: 'arud-ref-2',
    titleAr: 'الوافي في العروض والقوافي',
    titleEn: 'Al-Wafi fi al-Arud wal-Qawafi',
    authorAr: 'الإمام الخطيب التبريزي (ت ٥٠٢ هـ)',
    authorEn: 'Al-Khatib al-Tabrizi (d. 502 AH)',
    roleAr: 'أشهر وأكمل كتب العروض تعليماً وتفصيلاً للبحور والزحافات والشواهد.',
    roleEn: 'The most renowned instructional manual on meters and scansion rules.',
  },
  {
    id: 'arud-ref-3',
    titleAr: 'ميزان الذهب في صناعة شعر العرب',
    titleEn: 'Mizan al-Dhahab fi Sina’at Shi’r al-Arab',
    authorAr: 'الشيخ أحمد الهاشمي',
    authorEn: 'Sheikh Ahmad al-Hashimi',
    roleAr: 'أفضل مرجع حديث مبسط لتعليم العروض والقوافي والبحور مع التمارين التطبيقية.',
    roleEn: 'Exceptional modern pedagogical textbook clarifying metrics and scansion.',
  },
];

export const ARUD_QUIZ_QUESTIONS: ArudQuizQuestion[] = [
  {
    id: 'arudq-1',
    domain: 'intro',
    questionAr: 'من هو واضع علم العروض؟',
    questionEn: 'Who is the founder of the science of Arud?',
    optionsAr: [
      'الخليل بن أحمد الفراهيدي',
      'سيبويه البصري',
      'أبو الأسود الدؤلي',
      'الأخفش الأوسط',
    ],
    optionsEn: [
      'Al-Khalil ibn Ahmad al-Farahidi',
      'Sibawayh al-Basri',
      'Abu al-Aswad al-Du’ali',
      'Al-Akhfash al-Awsat',
    ],
    correctIndex: 0,
    explanationAr: 'استنبط الإمام الخليل بن أحمد علم العروض باستقرائه الدقيق لأشعار العرب في بصريّة.',
    explanationEn: 'Al-Khalil derived the science through empirical study of Arabic verse in Basra.',
  },
  {
    id: 'arudq-2',
    domain: 'buhur',
    questionAr: 'ما هو البحر الأكثر شيوعاً وفخامة في الشعر العربي القديم والحديث؟',
    questionEn: 'What is the most majestic and prominent meter in Arabic poetry?',
    optionsAr: [
      'البحر الطويل',
      'البحر الرجز',
      'البحر السريع',
      'البحر المنسرح',
    ],
    optionsEn: [
      'Al-Tawil',
      'Al-Rajaz',
      'Al-Sari’',
      'Al-Munsarih',
    ],
    correctIndex: 0,
    explanationAr: 'يمثل البحر الطويل نحو ثلث الشعر العربي القديم ويتميز بتفعيلاته المرتلة (فعولن مفاعيلن).',
    explanationEn: 'Al-Tawil accounts for roughly one-third of classical Arabic verse.',
  },
  {
    id: 'arudq-3',
    domain: 'zihaf_illah',
    questionAr: 'ما هو الفرق الأساسي بين الزحاف والعلة؟',
    questionEn: 'What is the main difference between Zihaf and Illah?',
    optionsAr: [
      'الزحاف طارئ غير لازم في الحشو، أما العلة فلازمة في العروض والضرب إذا التزمها الشاعر',
      'العلة تحدث في الحشو فقط والزحاف في القافية',
      'لا يوجد أي فرق بينهما',
      'الزحاف خاص بالبحر الطويل وحده',
    ],
    optionsEn: [
      'Zihaf is optional in verse feet; Illah is permanent in the final foot once adopted',
      'Illah occurs in mid-verse and Zihaf in rhyme',
      'There is no difference',
      'Zihaf is exclusive to Tawil',
    ],
    correctIndex: 0,
    explanationAr: 'الزحاف تغيير جائز في الأسباب لا يلزم الشاعر، بينما العلة تغيير يلتزمه الشاعر في عروض البيت وضربه.',
    explanationEn: 'Zihaf is non-binding across the poem, whereas Illah becomes binding upon adoption.',
  },
  {
    id: 'arudq-4',
    domain: 'qawafi',
    questionAr: 'ما هو الحرف الأساسي المبني عليه البيت الشعري والذي تلتزم به القصيدة؟',
    questionEn: 'What is the core rhyming consonant that governs the entire poem?',
    optionsAr: [
      'حرف الروي',
      'حرف الوصل',
      'حرف الخروج',
      'حرف الرذف',
    ],
    optionsEn: [
      'Al-Rawi',
      'Al-Wasl',
      'Al-Khuruj',
      'Al-Radif',
    ],
    correctIndex: 0,
    explanationAr: 'حرف الروي هو العمود الفقري للقافية والذي تُنسب إليه القصيدة (ف يقال لامية العرب، سينية البحتري).',
    explanationEn: 'Al-Rawi is the main rhyming consonant defining poems (e.g., Lamiyyah, Siniyyah).',
  },
];

export function filterArudChapters(chapters: ArudChapter[], domainFilter: 'all' | ArudDomain, query: string): ArudChapter[] {
  const q = query.trim().toLowerCase();
  return chapters.filter((ch) => {
    if (domainFilter !== 'all' && ch.domain !== domainFilter) return false;
    if (!q) return true;
    const hay = [ch.titleAr, ch.titleEn, ch.summaryAr, ch.summaryEn, ...ch.pointsAr, ...ch.pointsEn, ch.sourceNoteAr]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function filterArudBuhur(buhur: ArudBahr[], query: string): ArudBahr[] {
  const q = query.trim().toLowerCase();
  if (!q) return buhur;
  return buhur.filter((b) =>
    [b.nameAr, b.nameEn, b.circleAr, b.keyVerseSadrAr, b.keyVerseAjuzAr, b.summaryAr, b.notesAr]
      .join(' ')
      .toLowerCase()
      .includes(q)
  );
}
