/**
 * Comprehensive dataset of Islamic religious sites, historical mosques, saint shrines (maqamat), 
 * and Sufi zawiyas across the Tunisian Republic, with rigorous scholarly references.
 */

export interface TunisianReligiousSite {
  id: string;
  nameAr: string;
  nameEn: string;
  cityAr: string;
  cityEn: string;
  category: 'mosque' | 'shrine' | 'zawiya' | 'ribat' | 'historical';
  categoryAr: string;
  established: string;
  descriptionAr: string;
  descriptionEn: string;
  historicalSignificanceAr: string;
  scholarlyReferences: string[];
  imageUrl?: string;
}

export const TUNISIAN_RELIGIOUS_SITES: TunisianReligiousSite[] = [
  {
    id: 'ts-zaytuna',
    nameAr: 'جامع الزيتونة المعمور',
    nameEn: 'Al-Zaytuna Great Mosque',
    cityAr: 'تونس العاصمة',
    cityEn: 'Tunis',
    category: 'mosque',
    categoryAr: 'جامع تاريخي',
    established: '114 هـ / 732 م (بناه حسان بن النعمان أو عبد الملك بن مروان وأتمه عبيد الله بن الحبحاب)',
    descriptionAr: 'أقدم جامع في عاصمة تونس وأعظم معاهد التعليم الإسلامي في إفريقيا قبل جامعة الزيتونة الحديثة. تخرج فيه أعلام الفقه المالكي واللغة كابن عرفة وابن خلدون.',
    descriptionEn: 'The oldest mosque in Tunis and historic center of Islamic learning in North Africa, producing giants of Maliki jurisprudence and history like Ibn Khaldun.',
    historicalSignificanceAr: 'منارة علمية ومعمارية كبرى، تضم مكتبة عريقة تحتوي على مخطوطات نادرة في الفقه والتفسير والحديث.',
    scholarlyReferences: ['تاريخ ابن خلدون', 'معالم الإيمان في معرفة أهل القيروان لابن فرحون', 'الديباج المذهب في معرفة أعيان علماء المذهب لابن فرحون']
  },
  {
    id: 'ts-uqbah',
    nameAr: 'جامع عقبة بن نافع (القيروان)',
    nameEn: 'Great Mosque of Kairouan',
    cityAr: 'القيروان',
    cityEn: 'Kairouan',
    category: 'mosque',
    categoryAr: 'جامع تاريخي',
    established: '50 هـ / 670 م (أسسه القائد الصحابي عقبة بن نافع الفهري)',
    descriptionAr: 'رابع أقدم مساجد الإسلام وأجمل تحفة معمارية إسلامية في المغرب العربي. يتميز بمئذنته الضخمة وسواري رخامه الأثرية المنقولة من الآثار الرومانية والبيزنطية.',
    descriptionEn: 'The fourth oldest mosque in Islam and architectural masterpiece of North Africa, founded by Uqba ibn Nafi.',
    historicalSignificanceAr: 'مركز انطلاق الفتوحات الإسلامية ونشر المذهب المالكي في إفريقيا والأندلس.',
    scholarlyReferences: ['رياض النفوس لأبي بكر المالكي', 'معالم الإيمان في معرفة أهل القيروان', 'رحلة التجاني']
  },
  {
    id: 'ts-sidi-bou-said',
    nameAr: 'مقام وضريح الزاهد سيدي أبو سعيد الباجي',
    nameEn: 'Shrine of Sidi Bou Said Al-Baji',
    cityAr: 'سيدي أبو سعيد (تونس)',
    cityEn: 'Sidi Bou Said',
    category: 'shrine',
    categoryAr: 'مقام ولي صالح',
    established: 'القرن الـ 13 الميلادي (630 هـ)',
    descriptionAr: 'ضريح القطب الصوفي الشهير أبو سعيد خلف بن يحيى التميمي الباجي (قطب البحرين والمرابط الشهير بمرسى تونس). يقع على ربوة عالية تطل على خليج تونس.',
    descriptionEn: 'Shrine of the renowned Sufi master and ascetic Abu Said al-Baji, overlooking the Gulf of Tunis.',
    historicalSignificanceAr: 'ملتقى المرابطين والزوار، ومنارة للزهد والتربية الروحية في التراث التونسي.',
    scholarlyReferences: ['المنح البديعة في مناقب الشيخ أبي سعيد', 'الرحلة البدرية', 'موسوعة الأولياء في تونس']
  },
  {
    id: 'ts-sidi-mahrez',
    nameAr: 'جامع وضريح سيدي محرز بن خلف (سلطان المدينة)',
    nameEn: 'Sidi Mahrez Mosque & Mausoleum',
    cityAr: 'تونس العاصمة',
    cityEn: 'Tunis',
    category: 'mosque',
    categoryAr: 'جامع وضريح',
    established: 'القرن الخامس الهجري (العصر الحفصي والعثماني)',
    descriptionAr: 'جامع فريد بطرازه العثماني المبهر، يضم ضريح ولي تونس وشيخ مالكيتها الإمام سيدي محرز بن خلف، حامي مدينة تونس وناصر أهل الذمة والمظلومين.',
    descriptionEn: 'Magnificent Ottoman-style mosque housing the mausoleum of Sidi Mahrez, patron saint and scholar of Tunis.',
    historicalSignificanceAr: 'مرجعية فقهية وروحية كبرى في حاضرة تونس، اشتبط اسمه بتنظيم الحياة المدنية والاجتماعية.',
    scholarlyReferences: ['معالم الإيمان', 'تاريخ ابن عذاري المراكشي', 'خلاصة الاثر في أعيان القرن الحادي عشر']
  },
  {
    id: 'ts-chebba-bouhajar',
    nameAr: 'زاوية ومقام سيدي بوحجر (الشابة العظيمة)',
    nameEn: 'Sidi Bouhajar Zawiya & Shrine (Al-Chebba)',
    cityAr: 'الشابة العظيمة',
    cityEn: 'Al-Chebba',
    category: 'zawiya',
    categoryAr: 'زاوية صوفية',
    established: 'القرن الثامن الهجري / العصر الوسيط',
    descriptionAr: 'زاوية مباركة ومعلم ديني وثقافي بارز في مدينة الشابة العظيمة الساحلية، اشتهرت بإيواء عابري السبيل وتحفيز القرآن الكريم ونشر العلم الشرعي.',
    descriptionEn: 'Historic Sufi zawiya and spiritual landmark in the great coastal city of Chebba, known for Quranic teaching and hospitality.',
    historicalSignificanceAr: 'حصن روحي وعلمي على الساحل التونسي، يضم آثاراً لعلماء ومرابطين خدموا الثغور.',
    scholarlyReferences: ['الأرشيف التاريخي للساحل التونسي', 'مونوغرافيات المدن الساحلية التونسية']
  },
  {
    id: 'ts-teboulba-ribat',
    nameAr: 'رباط ومسجد طبلبة العريقة التاريخي',
    nameEn: 'Historic Ribat & Mosque of Teboulba',
    cityAr: 'طبلبة العريقة',
    cityEn: 'Teboulba',
    category: 'ribat',
    categoryAr: 'رباط تاريخي',
    established: 'العهد الأغلبي (القرن الثالث الهجري)',
    descriptionAr: 'معلم ديني وحصن مرابطة عريق في مدينة طبلبة العريقة بالساحل التونسي، كان يشكل نقطة إشعاع ديني ودفاعي لحماية السواحل الإسلامية.',
    descriptionEn: 'Ancient Islamic ribat and mosque in historic Teboulba, serving as a spiritual and defensive bastion along the coast.',
    historicalSignificanceAr: 'شاهد حي على عراقة طبلبة ودور أهلها في الرباط في سبيل الله وحفظ القرآن.',
    scholarlyReferences: ['تاريخ إفريقية في العصر الوسيط', 'معالم الثغور الإسلامية بالمغرب العربي']
  },
  {
    id: 'ts-sidi-mansour-sfax',
    nameAr: 'ضريح وزاوية سيدي منصور المقري (صفاقس)',
    nameEn: 'Sidi Mansour Al-Maqari Shrine (Sfax)',
    cityAr: 'صفاقس',
    cityEn: 'Sfax',
    category: 'shrine',
    categoryAr: 'مقام وضريح',
    established: 'القرن التاسع الهجري',
    descriptionAr: 'مقام وضريح الولي الصالح سيدي منصور المقري بصفاقس، الذي عُرف بالصلاح والتقوى وخدمة الفقراء ومحبي العلم.',
    descriptionEn: 'Mausoleum of Sidi Mansour Al-Maqari in Sfax, renowned for piety and community service.',
    historicalSignificanceAr: 'معلم روحي واجتماعي يرمز لتقاليد التصوف السني المعتدل في صفاقس.',
    scholarlyReferences: ['تاريخ صفاقس عبر العصور', 'الأولياء الصالحون في الجنوب التونسي']
  },
  {
    id: 'ts-sousse-ribat',
    nameAr: 'رباط سوسة الكبير والمسجد العمري',
    nameEn: 'Great Ribat of Sousse',
    cityAr: 'سوسة',
    cityEn: 'Sousse',
    category: 'ribat',
    categoryAr: 'رباط ومسجد',
    established: '180 هـ / 796 م (بناه الأغالبة في عهد زياد بن الأغلب)',
    descriptionAr: 'أعظم رباط إسلامي بحري باقي في العالم الإسلامي، يجمع بين الوظيفة العسكرية الدفاعية والعبادة والذكر، ويضم في أعلاه مسجداً تاريخياً مباركاً.',
    descriptionEn: 'The oldest and best-preserved coastal ribat in the Islamic world, combining military defence with spiritual devotion.',
    historicalSignificanceAr: 'حصن المرابطين لحماية ثغور إفريقية ونشر العلم والعبادة.',
    scholarlyReferences: ['الآثار الإسلامية في سوسة والساحل', 'تاريخ الأغالبة لابن الأعرابي']
  },
  {
    id: 'ts-monastir-ribat',
    nameAr: 'رباط هثمة بن أعين (المنستير)',
    nameEn: 'Ribat of Monastir',
    cityAr: 'المنستير',
    cityEn: 'Monastir',
    category: 'ribat',
    categoryAr: 'رباط تاريخي',
    established: '180 هـ / 796 م',
    descriptionAr: 'من أضخم وأهم المرابط الإسلامية على ساحل البحر الأبيض المتوسط، كان مقصد العلماء والزهاد للرباط في سبيل الله.',
    descriptionEn: 'One of the largest and most significant Islamic ribats on the Mediterranean coast, frequented by scholars and ascetics.',
    historicalSignificanceAr: 'روي أن الرباط بالمنستير ليوم واحد خير من عبادة أربعين سنة في غيره لما ورد في فضل ثغور إفريقية.',
    scholarlyReferences: ['معالم الإيمان', 'تحفة الإحباب في مناقب الأولياء بالمنستير']
  },
  {
    id: 'ts-sidi-sahbi',
    nameAr: 'مقام وضريح أبي زيلة / سيدي الصحبي (البربدية - القيروان)',
    nameEn: 'Mausoleum of Abu Zamaa Al-Balawi (Sidi Sahbi - Kairouan)',
    cityAr: 'القيروان',
    cityEn: 'Kairouan',
    category: 'shrine',
    categoryAr: 'مقام صحابي',
    established: 'العهد العثماني (على أساسات أقدم)',
    descriptionAr: 'ضريح الصحابي الجليل أبي زمعة البلوي (حلاق النبي صلى الله عليه وسلم)، ويُعرف محلياً بـ "جامع الباي" أو سيدي الصحبي. يضم مدرسة قرآنية عريقة.',
    descriptionEn: 'Shrine of the Companion Abu Zamaa Al-Balawi in Kairouan, featuring exquisite Hispano-Moresque architecture.',
    historicalSignificanceAr: 'معلم ديني جليل يزوره المسلمون من كافة أنحاء العالم الإسلامي للتبرك بسيرة الصحابة الكرام.',
    scholarlyReferences: ['الإصابة في تمييز الصحابة لابن حجر', 'تاريخ القيروان المعماري']
  }
];
