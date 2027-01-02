export type FamilyChapterId =
  | 'engagement'
  | 'marriage_contract'
  | 'spousal_rights'
  | 'pregnancy_birth'
  | 'nursing'
  | 'parenting'
  | 'reconciliation'
  | 'divorce'
  | 'iddah'
  | 'custody'
  | 'maintenance'
  | 'wills_kinship';

export type FiveSchoolId = 'hanafi' | 'maliki' | 'shafii' | 'hanbali' | 'dhahiri';

export interface FiveSchoolOpinion {
  schoolId: FiveSchoolId;
  schoolNameAr: string;
  schoolNameEn: string;
  rulingAr: string;
  rulingEn: string;
  sourceBookAr: string;
  sourceBookEn: string;
}

export interface FamilyTopic {
  id: string;
  chapter: FamilyChapterId;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  evidenceQuranHadithAr: string;
  evidenceQuranHadithEn: string;
  agreementAr: string;
  disagreementAr: string;
  opinions: Record<FiveSchoolId, FiveSchoolOpinion>;
  relatedScholarIds: string[];
}

export const FAMILY_CHAPTERS: Array<{
  id: FamilyChapterId | 'all';
  labelAr: string;
  labelEn: string;
}> = [
  { id: 'all', labelAr: 'جميع أبواب الأسرة', labelEn: 'All Family Chapters' },
  { id: 'engagement', labelAr: '1. الخِطبة', labelEn: '1. Engagement' },
  { id: 'marriage_contract', labelAr: '2. عقد الزواج وأركانه', labelEn: '2. Marriage Contract' },
  { id: 'spousal_rights', labelAr: '3. حقوق الزوجين', labelEn: '3. Spousal Rights' },
  { id: 'pregnancy_birth', labelAr: '4. الحمل والولادة', labelEn: '4. Pregnancy & Birth' },
  { id: 'nursing', labelAr: '5. الرضاعة وأحكامها', labelEn: '5. Nursing (Rida’ah)' },
  { id: 'parenting', labelAr: '6. تربية الأبناء', labelEn: '6. Raising Children' },
  { id: 'reconciliation', labelAr: '7. الشقاق والإصلاح', labelEn: '7. Reconciliation' },
  { id: 'divorce', labelAr: '8. الطلاق والخلع', labelEn: '8. Divorce & Khul’' },
  { id: 'iddah', labelAr: '9. العدة والإحداد', labelEn: '9. Iddah (Waiting)' },
  { id: 'custody', labelAr: '10. الحضانة', labelEn: '10. Custody (Hadanah)' },
  { id: 'maintenance', labelAr: '11. النفقة', labelEn: '11. Maintenance' },
  { id: 'wills_kinship', labelAr: '12. الوصية وصلة الرحم', labelEn: '12. Wills & Kinship' },
];

export const FIVE_SCHOOL_META: Array<{ id: FiveSchoolId; nameAr: string; nameEn: string }> = [
  { id: 'hanafi', nameAr: 'المذهب الحنفي', nameEn: 'Hanafi' },
  { id: 'maliki', nameAr: 'المذهب المالكي', nameEn: 'Maliki' },
  { id: 'shafii', nameAr: 'المذهب الشافعي', nameEn: 'Shafi’i' },
  { id: 'hanbali', nameAr: 'المذهب الحنبلي', nameEn: 'Hanbali' },
  { id: 'dhahiri', nameAr: 'المذهب الظاهري (الفقهي الخامس)', nameEn: 'Dhahiri (5th School)' },
];

export const FAMILY_GUIDE_TOPICS: FamilyTopic[] = [
  {
    id: 'khitbah-rules',
    chapter: 'engagement',
    titleAr: 'الخطبة والنظر للمخطوبة وحكم العدول والهدايا',
    titleEn: 'Engagement, Permissible Looking & Returning Gifts on Cancellation',
    summaryAr: 'بيان مشروعية الخطبة، وما يحل نظره، وحكم رد المهر أو الهدايا إذا فسخت الخطبة قبل العقد.',
    summaryEn: 'Rulings on proposing marriage, permissible gaze, and handling gifts or dowry if cancelled before marriage.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿وَلَا جُنَاحَ عَلَيْكُمْ فِيمَا عَرَّضْتُم بِهِ مِنْ خِطْبَةِ النِّسَاءِ﴾ [البقرة: 235]، وحديث جابر: «إذا خطب أحدكم المرأة فإن استطاع أن ينظر إلى ما يدعوه إلى نكاحها فليفعل» (أبو داود).',
    evidenceQuranHadithEn: 'Quran 2:235 and Abu Dawud Hadith encouraging a suitor to view the prospective bride.',
    agreementAr:
      'اتفق العلماء على تحريم الخطبة على خطبة الأخ المسلم إذا ركنت المرأة وأذن وليها، وعلى أن الخطبة وعد بالزواج وليست عقداً يبيح الخلوة.',
    disagreementAr:
      'اختلف الفقهاء في قدر ما يجوز النظر إليه من المخطوبة وفي حكم استرداد هدايا الخطبة عند العدول.',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'يجوز النظر إلى الوجه والكفين (وزاد بعضهم القدمين). والهدايا هبة فيسترد ما بقي قائماً بذاته لا ما هلك أو استُهلك، ويرد المهر المعجل كاملاً.',
        rulingEn: 'Face and hands (and feet per some scholars) may be viewed. Remaining intact gifts may be reclaimed; consumed ones are not.',
        sourceBookAr: 'بدائع الصنائع للكاساني • رد المحتار لابن عابدين',
        sourceBookEn: 'Bada’i al-Sana’i • Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'ينظر إلى الوجه والكفين فقط. وإذا عدل الخاطب فلا يسترد الهدايا عند عدم العرف بردها، وإن عدلت هي استردها، بينما الصداق المقدم يُرد مطلقاً عند عدم العقد.',
        rulingEn: 'Face and hands only. Custom governs gift return unless she cancels without cause; advanced dowry is always returned.',
        sourceBookAr: 'الشرح الكبير للدردير • حاشية الدسوقي',
        sourceBookEn: 'Al-Sharh al-Kabir • Hashiyat al-Dasuqi',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'يقتصر النظر على الوجه والكفين. وما أُعطي بعنوان المهر يُرد، وما أُعطي هديةً بعوض النكاح يرجع فيه إذا لم يتم الزواج، ولا رجوع فيما وُهب مطلقاً بلا شرط.',
        rulingEn: 'Face and hands only. Items given toward dowry or conditional upon marriage are returned; unconditional gifts are not.',
        sourceBookAr: 'مغني المحتاج للخطيب الشربيني • تحفة المحتاج',
        sourceBookEn: 'Mughni al-Muhtaj • Tuhfat al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'ينظر إلى ما يظهر غالباً (الوجه والرقبة واليدان والقدمان). ويرجع في المهر، وفي الهدايا عند الرواية المختارة إن كان العدول من جهتها.',
        rulingEn: 'May view what customarily appears (face, neck, hands, feet). Dowry is reclaimed.',
        sourceBookAr: 'المغني لابن قدامة • كشاف القناع للبهوتي',
        sourceBookEn: 'Al-Mughni • Kashshaf al-Qina’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'أباح ابن حزم النظر إلى ما أمكن بظاهر الحديث دون خلوة محرمة، ولا يجوز الرجوع في الهبة المحضة بعد قبضها إلا للوالد في هبته لولده.',
        rulingEn: 'Broad visual permission per apparent Hadith wording without private seclusion; completed unconditional gifts cannot be revoked.',
        sourceBookAr: 'المحلى بالآثار لابن حزم الأندلسي',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['malik-ibn-anas', 'al-shafii', 'sahnun-qayrawani'],
  },
  {
    id: 'marriage-pillars-wali',
    chapter: 'marriage_contract',
    titleAr: 'أركان عقد النكاح وحكم الولي والشاهدين والمهر',
    titleEn: 'Pillars of Marriage Contract: Guardian (Wali), Witnesses & Dowry',
    summaryAr: 'هل يصح نكاح المرأة الرشيدة بدون إذن وليها؟ ومتى يجب الإشهاد على العقد؟',
    summaryEn: 'Juridical requirements for Guardian consent, witnesses, offer/acceptance, and dowry.',
    evidenceQuranHadithAr:
      'حديث أبي موسى الأشعري: «لا نكاح إلا بولي» (أبو داود والترمذي)، وحديث عائشة: «أيما امرأة نكحت بغير إذن وليها فنكاحها باطل»، وقوله تعالى: ﴿وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً﴾ [النساء: 4].',
    evidenceQuranHadithEn: 'Hadith "No marriage without a guardian" and Quran 4:4 on obligatory dowry.',
    agreementAr:
      'أجمع الفقهاء على وجوب الصداق (المهر) في النكاح، وتحريم نكاح الشغار والموقت (المتعة) والنكاح السري بلا إعلان أو إشهاد.',
    disagreementAr:
      'اشتهر الخلاف بين الحنفية والجمهور في اشتراط الولي لصحة نكاح البالغة العاقلة، وبين المالكية وغيرهم في وقت اشتراط الشاهدين (عند العقد أم عند الدخول).',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'ينعقد نكاح البالغة العاقلة بعبارتها دون اشتراط الولي في أصل الصحة، وللولي حق الاعتراض عند فقدان الكفاءة أو نقصان المهر عن مهر المثل. ويشترط شاهدان عند العقد.',
        rulingEn: 'An adult sane woman’s contract is valid without a Wali’s execution, though the guardian may object for mismatch (Kafa’ah); 2 witnesses required at contract.',
        sourceBookAr: 'الهداية للمرغيناني • المبسوط للسرخسي',
        sourceBookEn: 'Al-Hidayah • Al-Mabsut',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'الولي ركن لا يصح النكاح بدونه إلا للمرأة الدنية في رواية شاذة لا يفتى بها. ويجزئ الإشهاد عند الدخول (الإعلان) وإن ندب عند العقد.',
        rulingEn: 'Guardian (Wali) is a mandatory pillar. Public announcement/witnessing is required at consummation at latest (recommended at contract).',
        sourceBookAr: 'المدونة للإمام مالك وسحنون • رسالة ابن أبي زيد القيرواني',
        sourceBookEn: 'Al-Mudawwanah • Risalah Ibn Abi Zayd',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'لا يصح النكاح مطلقاً إلا بولي ذكر عدل، وشاهدي عدل حاضرين في مجلس العقد، ولا تزوج المرأة نفسها ولا غيرها.',
        rulingEn: 'Strictly requires a qualified male guardian and two upright witnesses present during the contract itself.',
        sourceBookAr: 'الأم للشافعي • منهاج الطالبين للنووي',
        sourceBookEn: 'Al-Umm • Minhaj al-Talibin',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'لا نكاح إلا بولي وشاهدي عدل عند العقد؛ فإن عضلها الولي زوّجها الحاكم أو الولي الأبعد، ويلزم رضا البكر والثيب.',
        rulingEn: 'Requires both a guardian and two upright witnesses at contract time; judge steps in if guardian unjustly refuses.',
        sourceBookAr: 'المغني لابن قدامة • زاد المستقنع للحجاوي',
        sourceBookEn: 'Al-Mughni • Zad al-Mustaqni’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'يفرق ابن حزم بين البكر التي يجب لها الولي مطلقاً، والثيب التي يشترط إذنها الصريح مع الولي في الأظهر عنده، ويجب الإشهاد لحفظ النسب.',
        rulingEn: 'Emphasizes explicit consent of the previously married woman alongside guardian authorization and witnesses.',
        sourceBookAr: 'المحلى بالآثار لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['malik-ibn-anas', 'abu-hanifa', 'ibn-abi-zayd-qayrawani'],
  },
  {
    id: 'spousal-rights-compassion',
    chapter: 'spousal_rights',
    titleAr: 'الحقوق المشتركة والمتبادلة بين الزوجين والمعاشرة بالمعروف',
    titleEn: 'Mutual & Reciprocal Spousal Rights & Kind Treatment',
    summaryAr: 'حقوق الزوجة المادية والمعنوية، وحقوق الزوج في الطاعة بالمعروف، والمودة والرحمة.',
    summaryEn: 'Financial, emotional, and ethical rights of wife and husband under Islamic law.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ﴾ [النساء: 19]، و﴿وَلَهُنَّ مِثْلُ الَّذِي عَلَيْهِنَّ بِالْمَعْرُوفِ﴾ [البقرة: 228]، وحديث: «خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ» (الترمذي).',
    evidenceQuranHadithEn: 'Quran 4:19 ("Live with them in kindness"), Quran 2:228, and Tirmidhi Hadith "The best of you are best to their families."',
    agreementAr:
      'اتفق الفقهاء على وجوب العشرة بالمعروف وحفظ العرض والأمانة وتوفير السكن اللائق والكسوة والنفقة على الزوج، وطاعة الزوجة لزوجها في المعروف وحفظ بيته.',
    disagreementAr:
      'اختلف العلماء في وجوب خدمة الزوجة في شؤون المنزل (هل هو واجب ديانةً أو قضاءً أم تطوع بالمعروف بحسب العرف).',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'الخدمة الباطنة للمنزل تجب ديانة لا قضاءً، وبالمعروف حسب حال الزوجين وعرف البلاد، ولها ملكية تامة لمالها الخاص لا يجوز للزوج أخذه إلا بطيب نفس.',
        rulingEn: 'Domestic management is a moral duty per custom rather than court-enforced; wife retains full independent financial ownership.',
        sourceBookAr: 'بدائع الصنائع • البحر الرائق لابن نجيم',
        sourceBookEn: 'Bada’i al-Sana’i • Al-Bahr al-Ra’iq',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'يجب عليها خدمة البيت في المعروف إن لم تكن من ذوات الأقدار والمخدومات، وإلا أخدمها الزوج بحساب وسعه. ويحرم على الزوج الإضرار بها.',
        rulingEn: 'Customary domestic care applies unless her social status dictates a helper (which the husband provides if able); harming her is forbidden.',
        sourceBookAr: 'مختصر خليل وشروحه • التاج والإكليل للمواق',
        sourceBookEn: 'Mukhtasar Khalil • Al-Taj wa al-Iklil',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'لا يجب على الزوجة خدمة البيت بعقد النكاح لأن العقد للاستمتاع لا للإجارة، لكنه يُندب لها من باب المكارم والعرف الصالح كفعل فاطمة رضي الله عنها.',
        rulingEn: 'Not strictly legally obligatory under the marriage contract, though warmly recommended following Prophetic household example.',
        sourceBookAr: 'المجموع للنووي • مغني المحتاج',
        sourceBookEn: 'Al-Majmu’ • Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'لا يجب على الزوجة خدمة البيت كالخبز والطحن عند الحنابلة قضاءً، والأولى بالمعروف ما جرى عليه عرف أمثالها في البلد.',
        rulingEn: 'Not judicially enforceable as contract labor; fulfilled voluntarily according to prevailing healthy custom.',
        sourceBookAr: 'المغني لابن قدامة • الإنصاف للمرداوي',
        sourceBookEn: 'Al-Mughni • Al-Insaf',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'لا يلزم المرأة خدمة البيت بنص، وإنما يطلب ذلك منها على سبيل المودة والإحسان، وتجب النفقة على الزوج بحسبه.',
        rulingEn: 'No explicit text compels domestic labor; performed out of kindness and mutual compassion.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['al-nawawi', 'ibn-ashur'],
  },
  {
    id: 'pregnancy-birth-aqiqah',
    chapter: 'pregnancy_birth',
    titleAr: 'الحمل والولادة وأحكام المولود والعقيقة والتسمية',
    titleEn: 'Pregnancy, Childbirth, Aqiqah & Newborn Rulings',
    summaryAr: 'ثبوت النسب بالفراش، والعناية بالحامل والنفساء، والعقيقة، والتسمية الحسنة، والختان.',
    summaryEn: 'Establishment of lineage, prenatal/postnatal care, naming, Aqiqah sacrifice, and circumcision.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿وَوَصَّيْنَا الْإِنسَانَ بِوَالِدَيْهِ حَمَلَتْهُ أُمُّهُ وَهْنًا عَلَىٰ وَهْنٍ﴾ [لقمان: 14]، وحديث سمرة: «كل غلام رهينة بعقيقته تذبح عنه يوم سابعه ويحلق ويسمى» (أبو داود والترمذي).',
    evidenceQuranHadithEn: 'Quran 31:14 and Abu Dawud/Tirmidhi Hadith on naming and Aqiqah on the 7th day.',
    agreementAr:
      'اتفق العلماء على ثبوت النسب لصاحب الفراش، وعلى استحباب تسمية المولود بأحسن الأسماء، وإكرام الحامل والرفق بها والتوسعة عليها في النفقة والرعاية الصحية.',
    disagreementAr:
      'اختلف العلماء في حكم العقيقة (سنة مؤكدة عند الجمهور، مباحة/تطوع عند الحنفية، واجبة عند الظاهرية) وفي حكم الختان.',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'العقيقة تطوع ومباحة لا تتأكد تأكد الأضحية، والنسب يثبت لأقل مدة حمل وهي ستة أشهر من العقد مع الإمكان.',
        rulingEn: 'Aqiqah is permissible/charitable; lineage attaches from minimum 6 months gestation.',
        sourceBookAr: 'رد المحتار لابن عابدين • بدائع الصنائع',
        sourceBookEn: 'Radd al-Muhtar • Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'العقيقة سنة مؤكدة (شاة واحدة للغلام أو الجارية في المشهور)، وتذبح نهاراً في اليوم السابع ولا يُكسر عظمها إن تيسر تفاؤلاً بالسلامة.',
        rulingEn: 'Aqiqah is strongly recommended (Emphasized Sunnah): one sheep for boy or girl on day 7 during daylight.',
        sourceBookAr: 'الرسالة لابن أبي زيد القيرواني • شرح الخرشي',
        sourceBookEn: 'Al-Risalah • Sharh al-Kharashi',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'العقيقة سنة مؤكدة يُضحى عن الغلام شاتين وعن الجارية شاة واحدة في اليوم السابع (أو 14 أو 21)، ويسن التحنيك والأذان في أذن المولود عندهم.',
        rulingEn: 'Confirmed Sunnah: two sheep for a boy, one for a girl, ideally on day 7, 14, or 21.',
        sourceBookAr: 'المجموع للنووي • مغني المحتاج',
        sourceBookEn: 'Al-Majmu’ • Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'العقيقة سنة مؤكدة عن الغلام شاتان وعن الجارية شاة في السابع، وتجزئ لو طبخت وفرقت مطبوخة أو نيئة على الفقراء.',
        rulingEn: 'Emphasized Sunnah: 2 sheep for boy, 1 for girl; may be distributed cooked or raw.',
        sourceBookAr: 'المغني لابن قدامة • كشاف القناع',
        sourceBookEn: 'Al-Mughni • Kashshaf al-Qina’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'ذهب ابن حزم إلى وجوب العقيقة يوم السابع؛ شاتان عن الذكر وشاة عن الأنثى أخذاً بظاهر الأمر في الحديث.',
        rulingEn: 'Holds Aqiqah on day 7 as obligatory based on apparent Hadith command.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['ibn-abi-zayd-qayrawani', 'al-nawawi'],
  },
  {
    id: 'nursing-ridaah',
    chapter: 'nursing',
    titleAr: 'أحكام الرضاعة ومدتها ونصاب التحريم بها',
    titleEn: 'Nursing Duration & Number of Feedings Causing Foster Kinship',
    summaryAr: 'حق الرضيع في الرضاعة الطبيعية الحولين، ومتى تثبت الحرمة بالرضاع.',
    summaryEn: 'Quranic right of nursing up to two full years and legal threshold for foster kinship.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿وَالْوَالِدَاتُ يُرْضِعْنَ أَوْلَادَهُنَّ حَوْلَيْنِ كَامِلَيْنِ﴾ [البقرة: 233]، وحديث عائشة: «كان فيما أنزل من القرآن عشر رضعات معلومات يحرمن ثم نسخن بخمس معلومات» (مسلم).',
    evidenceQuranHadithEn: 'Quran 2:233 (2 full years) and Sahih Muslim Hadith on five known feedings.',
    agreementAr:
      'اتفق العلماء على استحباب إتمام الرضاع حولين لمن أراد إتمام الرضاعة وعلى حرمة النكاح ممن ثبت رضاعه الشرعي: «يحرم من الرضاع ما يحرم من النسب».',
    disagreementAr:
      'اختلف العلماء في عدد الرضعات المحرمة: قليل وكثير بمصّة واحدة (الحنفية والمالكية) أم خمس رضعات مشبعات متفرقات في الحولين (الشافعية والحنابلة).',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'يثبت التحريم بقليل الرضاع وكثيره متى وصل اللبن إلى جوف الرضيع في مدة الرضاع (سنتان ونصف في قول أبي حنيفة، وسنتان عند الصاحبين).',
        rulingEn: 'Even a single feeding reaching the stomach within the nursing period establishes foster kinship.',
        sourceBookAr: 'بدائع الصنائع • الهداية',
        sourceBookEn: 'Bada’i al-Sana’i • Al-Hidayah',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'تثبت الحرمة بأدنى مصة تصل الجوف في الحولين (ويزاد عليهما شهران عند التدرج في الفطام)، ولا يشترط خمس رضعات.',
        rulingEn: 'Any genuine feeding reaching the infant stomach during the two years (plus brief weaning grace) prohibits marriage.',
        sourceBookAr: 'المدونة الكبرى • الشرح الكبير للدردير',
        sourceBookEn: 'Al-Mudawwanah • Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'لا تثبت الحرمة إلا بخمس رضعات معلومات متفرقات في العرف خلال الحولين القمريين لحديث عائشة في صحيح مسلم.',
        rulingEn: 'Five distinct, separate feedings within two lunar years are required per Sahih Muslim.',
        sourceBookAr: 'الأم للشافعي • مغني المحتاج',
        sourceBookEn: 'Al-Umm • Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'يشترط خمس رضعات مشبعات معلومات في الحولين قبل الفطام ليقع التحريم.',
        rulingEn: 'Requires five filling feedings within the two nursing years.',
        sourceBookAr: 'المغني لابن قدامة • الروض المربع',
        sourceBookEn: 'Al-Mughni • Al-Rawd al-Murbi’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'لا يحرم أقل من خمس رضعات معلومات لثبوت النسخ في صحيح مسلم، ويكون الرضاع بالامتصاص من الثدي لا بالصب في الأصح عند ابن حزم.',
        rulingEn: 'Five known sucklings required; emphasizes direct nursing over expressed milk.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['muslim-ibn-al-hajjaj', 'al-shafii'],
  },
  {
    id: 'parenting-tarbiyah',
    chapter: 'parenting',
    titleAr: 'تربية الأبناء والعدل بينهم وحقوقهم التربوية والوجدانية',
    titleEn: 'Upbringing Children, Fairness Among Siblings & Moral Tarbiyah',
    summaryAr: 'مسؤولية الوالدين في التربية الإيمانية والخلقية والعلمية، والعدل بين الأولاد في العطية والقبلة.',
    summaryEn: 'Faithful upbringing, educational care, and equal treatment among children.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿قُوا أَنفُسَكُمْ وَأَهْلِيكُمْ نَارًا﴾ [التحريم: 6]، وحديث النعمان بن بشير: «اتقوا الله واعدلوا بين أولادكم» (متفق عليه)، و«كلكم راعٍ وكلكم مسؤول عن رعيته».',
    evidenceQuranHadithEn: 'Quran 66:6 and Bukhari/Muslim Hadiths on justice among children and parental responsibility.',
    agreementAr:
      'اتفق العلماء على وجوب تعليم الأبناء العقيدة والصلاة والآداب وتوفير العيش الكريم، وعلى حرمة الإضرار بهم أو تفضيل الذكر على الأنثى بغير حق.',
    disagreementAr:
      'اختلف العلماء في تفضيل أحد الأبناء في العطية بلا مسوغ (مكروه عند الجمهور مع الصحة، حرام وباطل عند الحنابلة والظاهرية).',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'يجب العدل في العطايا ديانةً، ويكره التفضيل بلا عذر؛ وتكون التسوية بين الذكر والأنثى في الهبة عند أبي يوسف وهو المفتى به.',
        rulingEn: 'Equality among sons and daughters in gifts is strongly encouraged morally (per Abu Yusuf’s relied view).',
        sourceBookAr: 'رد المحتار لابن عابدين',
        sourceBookEn: 'Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'يكره إعطاء البعض دون البعض إذا أضر بهم، وإن وهب الجميع ماله لواحد دون الباقين ردّ، والتسوية بين الذكر والأنثى في العطية مستحبة.',
        rulingEn: 'Disliked to favor one child; gifting everything to one is annulled.',
        sourceBookAr: 'الشرح الكبير للدردير • آداب المعلمين لابن سحنون',
        sourceBookEn: 'Al-Sharh al-Kabir • Adab al-Mu’allimin (Ibn Sahnun)',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'تستحب التسوية بين الأولاد في العطية للذكر مثل حظ الأنثى، وتُكره المفاضلة، وإذا فاضل نُدب له الرد أو الإتمام.',
        rulingEn: 'Equality in gifts is Sunnah; unjust preference is Makruh and should be rectified.',
        sourceBookAr: 'روضة الطالبين • المجموع للنووي',
        sourceBookEn: 'Rawdat al-Talibin • Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'يحرم التفضيل في الهبة بين الأولاد بغير حاجة أو مرض، وتكون القسمة للذكر مثل حظ الأنثيين كالميراث عند الحنابلة أو بالتسوية.',
        rulingEn: 'Strictly forbidden to favor one child in gifts without genuine need.',
        sourceBookAr: 'المغني لابن قدامة • كشاف القناع',
        sourceBookEn: 'Al-Mughni • Kashshaf al-Qina’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'لا يجوز لأحد أن يفضل ولداً على آخر في العطية، ومن فعل رُدّت الهبة لقوله ﷺ: «فأرجعه».',
        rulingEn: 'Unequal gifting is void and must be revoked per the Prophet’s instruction to Nu’man’s father.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['al-bukhari', 'sahnun-qayrawani'],
  },
  {
    id: 'reconciliation-shiqaaq',
    chapter: 'reconciliation',
    titleAr: 'علاج النشوز والشقاق وبعث الحكمين للإصلاح الأسري',
    titleEn: 'Marital Discord, Reconciliation & Appointment of Arbitrators',
    summaryAr: 'التدرج القرآني في علاج الخلاف الأسري وبعث حكم من أهله وحكم من أهلها.',
    summaryEn: 'Quranic step-by-step conflict resolution and family arbitration before separation.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿وَإِنْ خِفْتُمْ شِقَاقَ بَيْنِهِمَا فَابْعَثُوا حَكَمًا مِّنْ أَهْلِهِ وَحَكَمًا مِّنْ أَهْلِهَا إِن يُرِيدَا إِصْلَاحًا يُوَفِّقِ اللَّهُ بَيْنَهُمَا﴾ [النساء: 35].',
    evidenceQuranHadithEn: 'Quran 4:35 prescribing two arbitrators from both families seeking reconciliation.',
    agreementAr:
      'اتفق الفقهاء على تقديم الإصلاح والتدرج بالموعظة الطيبة، وحرمة الضرب المبرح أو الإهانة، ووجوب السعي في الصلح بالعدل عند اشتداد الشقاق.',
    disagreementAr:
      'اختلف العلماء في سلطة الحكمين: هل يملكان التفريق بعوض أو بلا عوض دون توكيل الزوجين (المالكية) أم لا يفرقان إلا بتوكيل (الشافعية والحنفية في رواية)؟',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'الحكمان مصلحان ووكيلان؛ لا ينفذ تفريقهما إلا بتفويض الزوج أو إقرارهما من القاضي وفق الشروط.',
        rulingEn: 'Arbitrators act as mediators/agents; separation requires explicit delegation or judicial ruling upon harm.',
        sourceBookAr: 'بدائع الصنائع • أحكام القرآن للجصاص',
        sourceBookEn: 'Bada’i al-Sana’i • Ahkam al-Qur’an (Al-Jassas)',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'للحكمين سلطة قضاء ونفوذ؛ إن رأيا الجمع أصلحا، وإن رأيا التفريق بعوض أو دونه بحسب الإساءة فرّقا ونفذ حكمهما (وهو أصل القوانين المعاصرة للضرر والشقاق).',
        rulingEn: 'Arbitrators possess binding judicial mandate to reconcile or dissolve the marriage if harm persists (adopted in modern family codes).',
        sourceBookAr: 'تفسير القرطبي • الشرح الكبير للدردير',
        sourceBookEn: 'Tafsir al-Qurtubi • Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'الحكمان وكيلان؛ فإن وكلهما الزوجان بالجمع أو التفريق نفذ، وإلا اقتصر عملهما على الإصلاح ورفع التقرير للقاضي.',
        rulingEn: 'Function as agents of the spouses; separation authority depends on delegation.',
        sourceBookAr: 'الأم للشافعي • مغني المحتاج',
        sourceBookEn: 'Al-Umm • Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'روايتان، والأظهر عند المتأخرين نفوذ تفريق الحكمين إذا تعذرت العشرة ووجد الضرر إن جعلهما الحاكم قاضيين أو وكّلا.',
        rulingEn: 'Two narrations; later authorities favor empowering arbitrators appointed by the judge when coexistence fails.',
        sourceBookAr: 'المغني لابن قدامة • كشاف القناع',
        sourceBookEn: 'Al-Mughni • Kashshaf al-Qina’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'للحكمين الإصلاح والتوفيق دون إيقاع طلاق إلا برضا الزوج أو عند ثبوت الضرر المبيح للفسخ القضائي.',
        rulingEn: 'Mediation priority; dissolution relies on judicial redress if harm occurs.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['al-qurtubi', 'ibn-ashur'],
  },
  {
    id: 'divorce-khul-rules',
    chapter: 'divorce',
    titleAr: 'الطلاق السني والبدعي والطلاق الثلاث والخلع',
    titleEn: 'Sunni vs. Bid’i Divorce, Triple Divorce & Khul’',
    summaryAr: 'ضوابط الطلاق المشروع في طهر غير ممسوس فيه، والفرق بين الطلاق والفسخ والخلع.',
    summaryEn: 'Proper prophetic procedure for divorce, triple pronouncement debate, and wife-initiated Khul’.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿الطَّلَاقُ مَرَّتَانِ ۖ فَإِمْسَاكٌ بِمَعْرُوفٍ أَوْ تَسْرِيحٌ بِإِحْسَانٍ﴾ [البقرة: 229]، وحديث ابن عمر في طلاق الحائض: «مره فليراجعها» (متفق عليه)، وحديث امرأة ثابت بن قيس في الخلع (البخاري).',
    evidenceQuranHadithEn: 'Quran 2:229, Bukhari/Muslim Hadith on Ibn Umar, and Bukhari Hadith on Khul’ of Thabit ibn Qays’s wife.',
    agreementAr:
      'اتفق العلماء على تحريم الطلاق في الحيض أو في طهر جامعها فيه (الطلاق البدعي)، وعلى مشروعية الخلع عند الخوف ألا يقيما حدود الله.',
    disagreementAr:
      'اختلف الفقهاء في وقوع الثلاث بلفظ واحد ثلاثاً (المذاهب الأربعة المتبوعة) أم واحدةً (ابن تيمية وابن القيم وبعض السلف)، وفي الخلع هل هو طلاق أم فسخ.',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'الطلاق البدعي حرام لكنه يقع مع وجوب المراجعة؛ والثلاث بلفظ واحد تقع ثلاثاً، والخلع طلاق بائن بلفظ الخلع والعوض.',
        rulingEn: 'Unlawful divorce still takes effect with duty to reconcile; triple pronouncement counts as 3; Khul’ is an irrevocable divorce.',
        sourceBookAr: 'الهداية • بدائع الصنائع',
        sourceBookEn: 'Al-Hidayah • Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'يجبر المطلق في الحيض على الرجعة، وتقع الثلاث ثلاثاً عند الجمهور، والخلع طلاق بائن ولا تصح فيه إلا صيغة واضحة بلا إضرار من الزوج لتفتدي به.',
        rulingEn: 'Husband forced to take back a wife divorced during menses; triple counts as 3; Khul’ is irrevocable and voids coerced compensation.',
        sourceBookAr: 'المدونة • الشرح الكبير للدردير',
        sourceBookEn: 'Al-Mudawwanah • Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'تقع الثلاث ثلاثاً، والخلع إذا كان على عوضٍ وبلفظ المخالعة أو المفاداة دون صريح الطلاق، هل هو فسخ أم طلاق؟ الجديد عند الشافعي أنه طلاق بائن.',
        rulingEn: 'Triple counts as 3; Shafi’i’s new position views Khul’ as irrevocable divorce (one pronouncement).',
        sourceBookAr: 'الأم للشافعي • مغني المحتاج',
        sourceBookEn: 'Al-Umm • Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'المعتمد عند متأخري الحنابلة وقوع الثلاث ثلاثاً (واختار ابن تيمية وابن القيم أنها واحدة)، والخلع فسخ لا ينقص عدد الطلقات وعدته حيضة واحدة في قول.',
        rulingEn: 'Majority later Hanbalis count triple as 3 (Ibn Taymiyyah counts 1); Khul’ is viewed as annulment (Faskh) rather than counting against the 3 divorces.',
        sourceBookAr: 'المغني لابن قدامة • الإنصاف • زاد المعاد لابن القيم',
        sourceBookEn: 'Al-Mughni • Al-Insaf • Zad al-Ma’ad',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'الطلاق البدعي (في الحيض أو طهر المسيس) لا يقع عند ابن حزم لقوله ﷺ: «من عمل عملاً ليس عليه أمرنا فهو رد»، والثلاث في طهر واحد تقع واحدة أو ثلاثاً عنده وفق النصوص.',
        rulingEn: 'Bid’i divorce is void/ineffective per Hadith "Whoever innovates an act outside our command, it is rejected."',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['al-shafii', 'malik-ibn-anas'],
  },
  {
    id: 'iddah-types-rulings',
    chapter: 'iddah',
    titleAr: 'العدة وأنواعها وأحكام المعتدة والإحداد',
    titleEn: 'Iddah (Waiting Period) Types & Mourning Rules',
    summaryAr: 'عدة الطلاق للحيض، واليائسة والصغيرة، والحامل، والمتوفى عنها زوجها، وحكمة العدة.',
    summaryEn: 'Quranic waiting periods for divorcees, pregnant women, and widows, plus mourning guidelines.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿وَالْمُطَلَّقَاتُ يَتَرَبَّصْنَ بِأَنفُسِهِنَّ ثَلَاثَةَ قُرُوءٍ﴾ [البقرة: 228]، و﴿وَالَّذِينَ يُتَوَفَّوْنَ مِنكُمْ وَيَذَرُونَ أَزْوَاجًا يَتَرَبَّصْنَ بِأَنفُسِهِنَّ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا﴾ [البقرة: 234].',
    evidenceQuranHadithEn: 'Quran 2:228 (3 Quru’) and Quran 2:234 (4 months and 10 days for widows).',
    agreementAr:
      'اتفق العلماء على أن عدة الحامل تنقضي بوضع الحمل كله، وعدة المتوفى عنها غير الحامل أربعة أشهر وعشر ليال، ولا عدة على المطلقة قبل الدخول والخلوة الصحيحة.',
    disagreementAr:
      'اختلف الفقهاء في المراد بـ «القرء» في القرآن (الحيض أم الطهر)، وفي وجوب سكنى ونفقة البائن والوفاة.',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'القرء هو الحيض؛ وللمعتدة من طلاق رجعي وبائن السكنى والنفقة في بيت الزوجية.',
        rulingEn: 'Quru’ means menstruation. Both revocably and irrevocably divorced wives receive housing and maintenance during Iddah.',
        sourceBookAr: 'بدائع الصنائع • رد المحتار',
        sourceBookEn: 'Bada’i al-Sana’i • Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'القرء هو الطهر بين الحيضتين؛ وتلزم المعتدة من الوفاة بيتها وتترك الزينة والطيب، وللبائن السكنى دون النفقة إلا أن تكون حاملاً.',
        rulingEn: 'Quru’ means state of purity between menses. Irrevocably divorced receives housing (maintenance if pregnant).',
        sourceBookAr: 'المدونة • الرسالة لابن أبي زيد القيرواني',
        sourceBookEn: 'Al-Mudawwanah • Al-Risalah',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'القرء هو الطهر؛ وتنتهي ببدء الحيضة الثالثة؛ وللبائن غير الحامل السكنى لا النفقة لحديث فاطمة بنت قيس المأول على النفقة.',
        rulingEn: 'Quru’ means purity; ends at onset of 3rd menstruation. Housing provided to irrevocable divorcee.',
        sourceBookAr: 'الأم للشافعي • مغني المحتاج',
        sourceBookEn: 'Al-Umm • Mughni al-Muhtaj',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'القرء هو الحيض في المعتمد من المذهب؛ وليس للبائن الحائل نفقة ولا سكنى لحديث فاطمة بنت قيس، وتجب للحامل.',
        rulingEn: 'Quru’ means menstruation. Non-pregnant irrevocable divorcee gets neither maintenance nor housing per Hadith of Fatimah bint Qays.',
        sourceBookAr: 'المغني لابن قدامة • كشاف القناع',
        sourceBookEn: 'Al-Mughni • Kashshaf al-Qina’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'القرء هو الطهر؛ ولا نفقة ولا سكنى للمبتوتة إلا الحامل بظاهر قوله تعالى: ﴿وَإِن كُنَّ أُولَاتِ حَمْلٍ فَأَنفِقُوا عَلَيْهِنَّ﴾.',
        rulingEn: 'Quru’ means purity; maintenance applies strictly if pregnant.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['al-shafii', 'al-qurtubi'],
  },
  {
    id: 'custody-hadanah',
    chapter: 'custody',
    titleAr: 'الحضانة وشروط الحاضن وترتيب مستحقيها وزواج الأم',
    titleEn: 'Child Custody (Hadanah), Eligibility & Priority Order',
    summaryAr: 'الأم أحق بحضانة طفلها ما لم تتزوج، ومصلحة المحضون هي المعيار الأعلى في الشريعة.',
    summaryEn: 'Priority of mothers in early custody, safety conditions, and precedence of the child’s best interest.',
    evidenceQuranHadithAr:
      'حديث عبد الله بن عمرو أن امرأة قالت: يا رسول الله إن ابني هذا كان بطني له وعاء وثديي له سقاء وحجري له حواء وإن أباه طلقني وأراد أن ينزعه مني، فقال ﷺ: «أنتِ أحق به ما لم تنكحي» (أحمد وأبو داود).',
    evidenceQuranHadithEn: 'Hadith of Abu Dawud/Ahmad: "You have the prior right to him so long as you do not remarry."',
    agreementAr:
      'اتفق العلماء على تقديم الأم في حضانة الطفل الصغير ما لم يكن مانع شرعي يضر بدين الطفل أو صحته أو أخلاقه، وأن مصلحة المحضون مقدمة على حق الحاضن.',
    disagreementAr:
      'اختلف الفقهاء في سن انتهاء الحضانة، وفي انتقال الحضانة عند زواج الأم (هل لأم الأم أولاً أم للأب)، وفي التخيير عند التمييز.',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'الأم أحق بالغلام حتى يستغني عن خدمة النساء (قيل 7 سنوات) وبالجارية حتى تحيض، فإن تزوجت انتقلت للجدة أم الأم ثم أم الأب.',
        rulingEn: 'Mother holds custody until boy reaches independence (~7 yrs) and girl reaches puberty; transfers first to maternal grandmother upon remarriage.',
        sourceBookAr: 'بدائع الصنائع • رد المحتار',
        sourceBookEn: 'Bada’i al-Sana’i • Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'الأم أحق بالذكر حتى يبلغ، وبالأنثى حتى تتزوج ويدخل بها زوجها (أو يقدر مصلحتها القاضي)؛ وإن تزوجت الأم بأجنبي انتقلت للجدة أم الأم ثم الخالة.',
        rulingEn: 'Mother retains custody of son until puberty and daughter until marriage consummation.',
        sourceBookAr: 'الشرح الكبير للدردير • التاج والإكليل',
        sourceBookEn: 'Al-Sharh al-Kabir • Al-Taj wa al-Iklil',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'الأم أحق حتى سن التمييز (نحو سبع أو ثمان)، ثم يُخيّر الولد بين أبويه بشرط أمانتهما وصيانته.',
        rulingEn: 'Mother until age of discernment (~7-8), after which the child chooses between fit parents.',
        sourceBookAr: 'مغني المحتاج • المهذب للشيرازي',
        sourceBookEn: 'Mughni al-Muhtaj • Al-Muhadhdhab',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'الأم أحق بالصبي والجارية حتى السابعة، ثم يخير الغلام بينهما، أما البنت فتكون عند الأب أو الأصلح بعد السابعة لصيانتها في رواية، أو تخير في رواية.',
        rulingEn: 'Mother until age 7; son then chooses, while daughter moves to guardian best protecting her welfare.',
        sourceBookAr: 'المغني لابن قدامة • زاد المستقنع',
        sourceBookEn: 'Al-Mughni • Zad al-Mustaqni’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'الأم أحق بالولد ما لم تتزوج ولا يفرق بينهما في صغره، ويدار الأمر حول الأحفظ للطفل في دينه ودنياه.',
        rulingEn: 'Mother takes precedence before remarriage; child’s moral and physical preservation governs custody.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['malik-ibn-anas', 'al-nawawi'],
  },
  {
    id: 'maintenance-nafaqah',
    chapter: 'maintenance',
    titleAr: 'النفقة الواجبة للزوجة والأبناء والوالدين والأقارب',
    titleEn: 'Mandatory Maintenance for Wife, Children, Parents & Relatives',
    summaryAr: 'معايير تقدير النفقة (الطعام والكسوة والسكن والدواء) وحكم نفقة القريب المعسر.',
    summaryEn: 'Criteria for determining maintenance levels and supporting needy parents or kin.',
    evidenceQuranHadithAr:
      'قوله تعالى: ﴿لِيُنفِقْ ذُو سَعَةٍ مِّن سَعَتِهِ ۖ وَمَن قُدِرَ عَلَيْهِ رِزْقُهُ فَلْيُنفِقْ مِمَّا آتَاهُ اللَّهُ﴾ [الطلاق: 7]، وحديث هند بنت عتبة: «خذي ما يكفيكِ وولدكِ بالمعروف» (متفق عليه).',
    evidenceQuranHadithEn: 'Quran 65:7 and Bukhari/Muslim Hadith to Hind: "Take what suffices you and your child in fairness."',
    agreementAr:
      'اتفق العلماء على وجوب نفقة الزوجة على زوجها (غنية كانت أو فقيرة) بالمعروف، وعلى وجوب نفقة الأولاد الصغار المعسرين والوالدين الفقيرين على الميسور.',
    disagreementAr:
      'اختلف العلماء في نفقة الحواشي كالإخوة والأعمام (واجبة على كل ذي رحم محرم معسر عند الحنفية والحنابلة خلافاً للشافعية والمالكية).',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'تقدر النفقة بحال الزوجين معاً؛ وتجب نفقة ذي الرحم المحرم الفقير العاجز بنسبة الميراث.',
        rulingEn: 'Considers both spouses’ means; obligatory maintenance extends to needy unmarriageable kin proportionally.',
        sourceBookAr: 'الهداية • بدائع الصنائع',
        sourceBookEn: 'Al-Hidayah • Bada’i al-Sana’i',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'تقدر بحال الزوجين وعرف البلد، وتجب نفقة الولد الصغير والبالغة حتى تتزوج، والوالدين الفقيرين فقط دون سائر الأقارب.',
        rulingEn: 'Assessed by both spouses and custom; mandatory for minor sons, unmarried daughters, and needy parents only.',
        sourceBookAr: 'المدونة • الشرح الكبير للدردير',
        sourceBookEn: 'Al-Mudawwanah • Al-Sharh al-Kabir',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'تُقدّر بحال الزوج وحده (موسراً أو متوسطاً أو معسراً) بالأمداد والعرف؛ وتجب على الأصول والفروع دون الحواشي.',
        rulingEn: 'Based solely on husband’s financial tier (affluent, moderate, modest); confined to direct ascendants and descendants.',
        sourceBookAr: 'مغني المحتاج • المهذب',
        sourceBookEn: 'Mughni al-Muhtaj • Al-Muhadhdhab',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'تعتبر حال الزوجين معاً، وتجب نفقة الأقارب الوارثين (أصولاً وفروعاً وحواشي) على الموسرين بقدر إرثهم.',
        rulingEn: 'Considers both spouses; maintenance extends to all needy heirs from a wealthy relative.',
        sourceBookAr: 'المغني لابن قدامة • الروض المربع',
        sourceBookEn: 'Al-Mughni • Al-Rawd al-Murbi’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'تجب نفقة الزوجة والوالدين والأقارب المحتاجين بحق الرحم والتكافل المأمور به في الكتاب والسنة.',
        rulingEn: 'Strongly affirms mandatory support of needy parents and kin by virtue of Quranic kinship injunctions.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['abu-hanifa', 'ahmad-ibn-hanbal'],
  },
  {
    id: 'wills-kinship-silah',
    chapter: 'wills_kinship',
    titleAr: 'الوصية وحدود الثلث وصلة الرحم وبر الوالدين',
    titleEn: 'Wills (Up to One-Third Limit), Upholding Kinship & Filial Piety',
    summaryAr: 'أحكام الوصية الواجبة والمستحبة بما لا يتجاوز الثلث، وفضل صلة الرحم وحرمة قطيعتها.',
    summaryEn: 'Islamic testamentary limits (max 1/3 to non-heirs) and duties toward parents and extended relatives.',
    evidenceQuranHadithAr:
      'حديث سعد بن أبي وقاص: «الثلث والثلث كثير، إنك أن تذر ورثتك أغنياء خير من أن تذرهم عالة» (متفق عليه)، وحديث: «لا وصية لوارث»، وحديث: «لا يدخل الجنة قاطع رحم».',
    evidenceQuranHadithEn: 'Bukhari/Muslim Hadiths on 1/3 cap ("The third, and a third is much"), "No bequest for an heir," and upholding kinship ties.',
    agreementAr:
      'اتفق العلماء على نفاذ الوصية في حدود الثلث لغير الوارث، وعلى وجوب صلة الرحم وبر الوالدين وتحريم العقوق والقطيعة.',
    disagreementAr:
      'اختلف العلماء في الوصية للوارث هل تنفذ إذا أجازها باقي الورثة (الجمهور: نعم؛ الظاهرية وبعض الفقهاء: تبطل مطلقاً)، وفي الوصية بالثلث لمن ترك مالاً قليلاً.',
    opinions: {
      hanafi: {
        schoolId: 'hanafi',
        schoolNameAr: 'المذهب الحنفي',
        schoolNameEn: 'Hanafi',
        rulingAr: 'الوصية لغير الوارث بالثلث فأقل نافذة، وما زاد على الثلث أو كان لوارث يتوقف نفاذه على إجازة الورثة بعد الوفاة.',
        rulingEn: 'Up to 1/3 to non-heirs executes automatically; over 1/3 or to an heir depends on other heirs’ consent after death.',
        sourceBookAr: 'الهداية للمرغيناني • رد المحتار',
        sourceBookEn: 'Al-Hidayah • Radd al-Muhtar',
      },
      maliki: {
        schoolId: 'maliki',
        schoolNameAr: 'المذهب المالكي',
        schoolNameEn: 'Maliki',
        rulingAr: 'لا تجوز الوصية لوارث إلا بإجازة الورثة، وتستحب الوصية في الثلث لأعمال البر أو للأقارب غير الوارثين.',
        rulingEn: 'Cannot bequeath to an heir unless co-heirs approve; recommended up to 1/3 for charity or non-inheriting kin.',
        sourceBookAr: 'الموطأ والمدونة • الرسالة لابن أبي زيد',
        sourceBookEn: 'Al-Muwatta • Al-Risalah',
      },
      shafii: {
        schoolId: 'shafii',
        schoolNameAr: 'المذهب الشافعي',
        schoolNameEn: 'Shafi’i',
        rulingAr: 'تستحب الوصية بأقل من الثلث إن كثر ورثته أو قل ماله، وما زاد على الثلث وللوارث موقوف على إجازة بقية الورثة.',
        rulingEn: 'Preferable below one-third if estate is modest; excess or heir-bequest relies on co-heir approval.',
        sourceBookAr: 'مغني المحتاج • المجموع للنووي',
        sourceBookEn: 'Mughni al-Muhtaj • Al-Majmu’',
      },
      hanbali: {
        schoolId: 'hanbali',
        schoolNameAr: 'المذهب الحنبلي',
        schoolNameEn: 'Hanbali',
        rulingAr: 'تسن الوصية بالخُمس أو الربع، وتجوز بالثلث لغير الوارث، وتنعقد لوارث بإجازة الورثة المكلفين وتعتبر هبة مبتدأة.',
        rulingEn: 'Sunnah to bequeath 1/5 or 1/4, permitted up to 1/3 for non-heirs; heir consent makes excess valid.',
        sourceBookAr: 'المغني لابن قدامة • كشاف القناع',
        sourceBookEn: 'Al-Mughni • Kashshaf al-Qina’',
      },
      dhahiri: {
        schoolId: 'dhahiri',
        schoolNameAr: 'المذهب الظاهري',
        schoolNameEn: 'Dhahiri',
        rulingAr: 'الوصية للأقارب غير الوارثين واجبة لظاهر آية البقرة: ﴿كُتِبَ عَلَيْكُمْ... الْوَصِيَّةُ لِلْوَالِدَيْنِ وَالْأَقْرَبِينَ﴾، والوصية للوارث باطلة.',
        rulingEn: 'Holds leaving a bequest for needy non-inheriting relatives as obligatory.',
        sourceBookAr: 'المحلى لابن حزم',
        sourceBookEn: 'Al-Muhalla by Ibn Hazm',
      },
    },
    relatedScholarIds: ['malik-ibn-anas', 'ibn-ashur'],
  },
];

export function filterFamilyTopics(
  topics: FamilyTopic[],
  chapter: FamilyChapterId | 'all',
  query: string
): FamilyTopic[] {
  const q = query.trim().toLowerCase();
  return topics.filter((t) => {
    if (chapter !== 'all' && t.chapter !== chapter) return false;
    if (!q) return true;
    const blob = [
      t.titleAr,
      t.titleEn,
      t.summaryAr,
      t.evidenceQuranHadithAr,
      t.agreementAr,
      t.disagreementAr,
      ...Object.values(t.opinions).map((o) => `${o.rulingAr} ${o.sourceBookAr}`),
    ]
      .join(' ')
      .toLowerCase();
    return blob.includes(q);
  });
}
