import React from 'react';
import {
  ShieldCheck,
  Lock,
  Ban,
  Landmark,
  HardDrive,
  Globe,
  Scale,
  UserCheck,
  Baby,
  EyeOff,
  FileCheck2,
} from 'lucide-react';

interface UserProtectionTabProps {
  isArabic: boolean;
  darkMode: boolean;
  onOpenSettings?: () => void;
  onOpenSync?: () => void;
}

interface PolicyCard {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  titleAr: string;
  titleEn: string;
  pointsAr: string[];
  pointsEn: string[];
}

const POLICY_SECTIONS: PolicyCard[] = [
  {
    id: 'zero-collection',
    icon: EyeOff,
    titleAr: '1. عدم جمع المعلومات عن المستخدم أو الجهاز أو الشبكة',
    titleEn: '1. No Collection of User, Device, or Network Data',
    pointsAr: [
      'لا يقوم التطبيق بجمع أي بيانات شخصية تعرّف بهويتك (مثل الاسم أو الهاتف أو العنوان أو الهوية الوطنية أو البريد الإلكتروني) إلا إذا اخترت أنت طوعاً استخدام ميزة تسجيل الدخول الاختياري.',
      'لا يجمع التطبيق أي بصمة رقمية للجهاز (Device Fingerprinting) ولا مواصفات العتاد أو قائمة التطبيقات المثبتة أو جهات الاتصال أو الرسائل أو الصور.',
      'لا يراقب التطبيق نشاط شبكتك ولا يسجّل سجل التصفح ولا ينشئ ملفاً سلوكياً (Profiling) عنك ولا يستخدم ملفات تعريف ارتباط للتتبع (Tracking Cookies) أو أدوات تحليلات إعلانية.',
      'الأذونات الحساسة إن وُجدت (مثل الموقع الجغرافي لحساب مواقيت الصلاة أو الميكروفون لتسجيل التلاوة) معطّلة افتراضياً ولا تُطلب إلا عند ضغطك الصريح على الميزة، وتبقى المعالجة محلية على جهازك.',
    ],
    pointsEn: [
      'The app does not collect personally identifiable information (name, phone, address, national ID, or email) unless you voluntarily enable optional sign-in.',
      'It does not perform device fingerprinting or collect hardware identifiers, installed app lists, contacts, messages, or photos.',
      'It does not monitor your network activity, log browsing history, build behavioral profiles, or use tracking cookies or ad analytics SDKs.',
      'Sensitive permissions (such as GPS for prayer times or microphone for recitation practice) remain off by default, are requested only upon your explicit action, and are processed locally on your device.',
    ],
  },
  {
    id: 'no-sale',
    icon: Ban,
    titleAr: '2. حظر تام لبيع البيانات أو مشاركتها أو الإعلانات',
    titleEn: '2. Strict Prohibition on Selling Data or Ads',
    pointsAr: [
      'لا يبيع التطبيق أو يؤجّر أو يقايض أو يشارك أي بيانات أو تفضيلات مع سماسرة البيانات (Data Brokers) أو شبكات الإعلانات أو أي طرف ثالث تجاري.',
      'التطبيق خالٍ تماماً من الإعلانات (Ad-Free)، ولا يحتوي على نوافذ منبثقة تجارية أو اشتراكات مخفية أو برمجيات تتبع تسويقي (SDKs/Pixels).',
      'لا يقبل التطبيق أي مقابل مادي أو عمولات مقابل توجيه المستخدم إلى أي خدمة أو محتوى.',
    ],
    pointsEn: [
      'The app never sells, rents, trades, or shares any data or preferences with data brokers, ad networks, or commercial third parties.',
      'It is completely ad-free, with no commercial pop-ups, hidden subscriptions, or marketing tracking SDKs/pixels.',
      'The app accepts no financial commissions or compensation for directing users to any service or content.',
    ],
  },
  {
    id: 'independence',
    icon: Landmark,
    titleAr: '3. الاستقلالية التامة وعدم التمويل من أي جهة',
    titleEn: '3. Full Independence & Zero External Funding',
    pointsAr: [
      'هذا التطبيق مشروع فردي مستقل تماماً ومجاني بالكامل، أُنشئ صدقةً جاريةً لوجه الله تعالى.',
      'لا تموّله ولا ترعاه ولا توجّهه ولا تملكه أي جهة رسمية أو غير رسمية، ولا أي جمعية أو منظمة أو حزب أو شركة أو شخص أو دولة.',
      'لا يخدم التطبيق أي أجندة سياسية أو تجارية أو دعائية، ولا يخضع محتواه لتأثير مموّلين أو معلنين.',
      'يبقى القرار للمستخدم وحده في استخدام التطبيق أو التوقف عنه أو حذف جميع بياناته المحلية في أي لحظة.',
    ],
    pointsEn: [
      'This application is a fully independent, 100% free personal project created as a Sadaqah Jariyah for the sake of Allah.',
      'It is not funded, sponsored, directed, or owned by any agency, association, organization, party, company, individual, or government/state.',
      'It serves no political, commercial, or promotional agenda and its content is free from sponsor or advertiser influence.',
      'Users retain full autonomy to use the app, stop using it, or erase all local data at any time.',
    ],
  },
  {
    id: 'local-first',
    icon: HardDrive,
    titleAr: '4. الحفظ المحلي أولاً وتحكمك الكامل في ملفاتك',
    titleEn: '4. Local-First Storage & Full User Control',
    pointsAr: [
      'تُحفظ إعداداتك وإنجازاتك (الختمة، التسبيح، الملاحظات، تقدم التجويد والمتون والأربعين النووية، والمذهب المختار) افتراضياً داخل الذاكرة المحلية لجهازك فقط (localStorage).',
      'يمكنك اختيار حفظ جميع تغييراتك وإنجازاتك في ملف مستقل (.json) على جهازك واسترجاعه وقتما تشاء دون الحاجة إلى أي حساب سحابي.',
      'عند حذف بيانات المتصفح أو إزالة التطبيق أو مسح الملف المستقل، تُحذف جميع هذه البيانات نهائياً دون بقاء نسخة إجبارية.',
    ],
    pointsEn: [
      'Your settings and progress (Khatma, Tasbih, notes, Tajweed/Mutun/Arbaeen progress, and madhhab preference) are stored by default strictly inside your device local storage (localStorage).',
      'You may choose to save and restore all changes and progress in a standalone (.json) file on your own device without needing any cloud account.',
      'Clearing browser/app data or deleting your standalone file permanently removes all data with no mandatory copy kept.',
    ],
  },
  {
    id: 'optional-services',
    icon: Globe,
    titleAr: '5. الشفافية حول الميزات الاختيارية والاتصالات التقنية',
    titleEn: '5. Transparency on Optional Features & Technical Requests',
    pointsAr: [
      'المزامنة عبر حساب قوقل (اختيارية بالكامل): لا تعمل إلا إذا ضغطت زر «مزامنة قوقل» وسجّلت دخولك بنفسك لحفظ نسخة احتياطية خاصة بحسابك فقط؛ ويمكنك تعطيلها والاعتماد على الملف المستقل على جهازك.',
      'جلب المصحف والتفاسير والتلاوات الصوتية والروابط الخارجية: عند تشغيل الصوت أو تحميل نص سورة أو تفسير أو فتح روابط البحث والخرائط (مثل Google Search أو Maps أو OpenStreetMap)، يتصل متصفحك مباشرة بالمصادر العلمية العامة المفتوحة وفق سياسات خصوصيتها الخاصة.',
      'تحديد لغة الواجهة تلقائياً (عند أول زيارة فقط وقبل اختيارك اليدوي): قد يرسل المتصفح طلباً تقنياً سريعاً لاستنتاج رمز البلد بغرض ضبط اللغة فقط دون حفظ عنوان IP أو إنشاء سجل تتبع.',
      'العدادات الإحصائية العامة (التحميلات والزيارات): تحفظ أرقاماً إجمالية مجهولة تماماً دون ربطها بأي مستخدم أو جهاز أو شبكة أو معرف شخصي.',
      'تنبيهات الصيام المحلية (اختيارية): تُدار داخل متصفحك وجهازك فقط عند موافقتك الصريحة على الإشعارات.',
    ],
    pointsEn: [
      'Optional Google Sync: Inactive unless you explicitly tap Google Sync and sign in to back up progress to your own private account. You can keep it off and rely solely on your local standalone file.',
      'Quran/Tafsir/Audio & External Links: Loading audio recitations, surah text/tafsir, or opening external search/map links (e.g., Google Search, Maps, OpenStreetMap) connects directly to those public services under their own privacy policies.',
      'Initial Language Selection: Before manual selection, the browser may perform a one-time country-code lookup solely to choose the UI language, without storing your IP address or creating a tracking record.',
      'Global Aggregate Counters: Downloads and visits only increment anonymous totals without linking to any user, device, network, or personal identifier.',
      'Local Fasting Reminders (optional): Handled strictly inside your browser/device after you explicitly grant notification permission.',
    ],
  },
  {
    id: 'international-laws',
    icon: Scale,
    titleAr: '6. التوافق مع القوانين الدولية لحماية المعطيات الشخصية',
    titleEn: '6. Alignment with International Data Protection Laws',
    pointsAr: [
      'اللائحة الأوروبية العامة لحماية البيانات (GDPR): يلتزم التطبيق بمبادئ تقليل البيانات (Data Minimization)، تحديد الغرض (Purpose Limitation)، الشفافية، التخزين المحلي، وعدم المعالجة دون موافقة صريحة.',
      'قوانين الخصوصية الأمريكية (CCPA/CPRA وCalOPPA): لا بيع ولا مشاركة للبيانات الشخصية، مع إفصاح واضح عن أي طلب تقني اختياري وحق كامل في عدم التتبع (Do Not Track) وحذف البيانات.',
      'القانون الأساسي التونسي عدد 63 لسنة 2004 المتعلق بحماية المعطيات الشخصية: احترام حرمة الحياة الخاصة، وعدم جمع أو معالجة أي معطيات شخصية دون رضا صاحبها، وإتاحة الحذف والتصحيح الفوري.',
      'سياسات أمان البيانات للمتاجر العالمية (Google Play Data Safety / App Store Privacy Nutrition Labels): ممارسات التطبيق مصممة وفق مبدأ الخصوصية بالتصميم (Privacy by Design & by Default).',
    ],
    pointsEn: [
      'EU GDPR: Built on data minimization, purpose limitation, transparency, local-first storage, and explicit consent prior to any optional feature.',
      'US Privacy Laws (CCPA/CPRA & CalOPPA): Zero sale or sharing of personal information, clear disclosures, respect for Do Not Track principles, and full deletion control.',
      'Tunisian Organic Law No. 2004-63 on Personal Data Protection: Upholds privacy of personal life, prohibits unauthorized processing, and enables immediate deletion and correction.',
      'App Store & Google Play Privacy Standards: Engineered with Privacy by Design and Privacy by Default principles.',
    ],
  },
  {
    id: 'user-rights',
    icon: UserCheck,
    titleAr: '7. حقوقك الكاملة كمستخدم',
    titleEn: '7. Your Complete User Rights',
    pointsAr: [
      'الحق في الاطلاع والشفافية: معرفة كل البيانات المحلية المحفوظة داخل التطبيق واستعراض ملخصها من نافذة المزامنة والملف المستقل.',
      'الحق في التصحيح والتعديل: تعديل جميع ملاحظاتك وإعداداتك وتفضيلاتك مباشرة في أي وقت.',
      'الحق في قابلية النقل (Data Portability): تصدير كامل بياناتك وإنجازاتك في ملف .json قياسي مستقل يمكنك الاحتفاظ به أو نقله إلى جهاز آخر.',
      'الحق في المحو والنسيان (Right to Erasure): مسح كافة البيانات المحلية بنقرة واحدة من قسم الإعدادات أو عبر مسح بيانات المتصفح، وحذف أي ملف مستقل من جهازك.',
      'الحق في الاعتراض وسحب الموافقة: إيقاف أذونات الموقع أو الميكروفون أو الإشعارات أو مزامنة قوقل فوراً دون التأثير على استخدامك للمحتوى الإسلامي الأساسي.',
    ],
    pointsEn: [
      'Right of Access & Transparency: Inspect your locally stored items directly from the Sync / Local File window.',
      'Right to Rectification: Edit your notes, preferences, and settings at any time.',
      'Right to Data Portability: Export all your progress into a standard standalone .json file to keep or transfer to another device.',
      'Right to Erasure: Wipe all local data in one click from Settings (or browser storage), and delete any standalone file from your device.',
      'Right to Object & Withdraw Consent: Disable location, microphone, notifications, or Google Sync immediately without losing access to core Islamic content.',
    ],
  },
  {
    id: 'children-safety',
    icon: Baby,
    titleAr: '8. حماية الأطفال والقصّر (COPPA وسلامة العائلة)',
    titleEn: '8. Children’s Privacy & Family Safety (COPPA)',
    pointsAr: [
      'التطبيق مناسب لجميع أفراد الأسرة ولطلاب العلم من مختلف الأعمار، وخالٍ من الإعلانات أو المحتوى غير اللائق أو الدردشات المفتوحة مع الغرباء.',
      'لا يجمع التطبيق عمداً بيانات شخصية من الأطفال دون سن 13 عاماً (أو سن الرشد الرقمي المعمول به في بلدك).',
      'إذا قام ولي الأمر باستخدام ميزة اختيارية تتعلق بحساب سحابي، يظل وحده صاحب القرار والتحكم الكامل في إدارتها أو حذفها.',
    ],
    pointsEn: [
      'The app is safe for families and learners of all ages, free of ads, inappropriate content, or open chat with strangers.',
      'It does not knowingly collect personal data from children under 13 (or the applicable digital age of consent in your jurisdiction).',
      'Parents and guardians retain complete control over any optional cloud account usage or removal.',
    ],
  },
  {
    id: 'security-updates',
    icon: Lock,
    titleAr: '9. أمن المعلومات وتحديث سياسة الخصوصية',
    titleEn: '9. Security & Policy Updates',
    pointsAr: [
      'تتم جميع الاتصالات الشبكية للخدمات الاختيارية أو المصادر المفتوحة عبر بروتوكول التشفير HTTPS الآمن.',
      'لا يتضمن التطبيق أي باب خلفي (Backdoor) ولا آلية لتعديل ملفات جهازك خارج الإجراء الذي تختاره أنت بنفسك.',
      'في حال تحديث هذه السياسة مستقبلاً لإضافة ميزة جديدة، سيُحدَّث تاريخ «آخر تحديث» بوضوح في هذه الصفحة.',
    ],
    pointsEn: [
      'All network connections for optional features or open Islamic APIs use encrypted HTTPS.',
      'The app contains no backdoors and never modifies device files outside actions you explicitly initiate.',
      'If this policy is updated in the future, the Last Update date at the top of this page will reflect the change.',
    ],
  },
];

export default function UserProtectionTab({
  isArabic,
  darkMode,
  onOpenSettings,
  onOpenSync,
}: UserProtectionTabProps) {
  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const subCardBg = darkMode
    ? 'bg-emerald-950/70 border border-emerald-800/80'
    : 'bg-emerald-50/60 border border-emerald-200/80';
  const headingText = darkMode ? 'text-amber-300' : 'text-emerald-950';
  const bodyText = darkMode ? 'text-emerald-100/90' : 'text-emerald-900';
  const mutedText = darkMode ? 'text-emerald-200/75' : 'text-emerald-700';

  return (
    <div className="space-y-6 max-w-4xl mx-auto" data-testid="user-protection-tab">
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-6`}>
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4 border-emerald-500/20">
          <div className="flex items-start gap-3">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                darkMode
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                  : 'bg-emerald-900 text-amber-300'
              }`}
            >
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className={`text-2xl font-bold ${headingText}`}>
                {isArabic ? 'حماية المستخدم وسياسة الخصوصية' : 'User Protection & Privacy Policy'}
              </h2>
              <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                {isArabic
                  ? 'التزام كامل بحرمة خصوصيتك، واستقلالية تامة، ومطابقة لمبادئ القوانين الدولية لحماية البيانات.'
                  : 'Full commitment to your privacy, total independence, and alignment with international data protection principles.'}
              </p>
            </div>
          </div>
          <span
            className="text-xs px-2.5 py-1 rounded bg-emerald-950 text-amber-300 border border-amber-500/40 font-medium whitespace-nowrap"
            dir={isArabic ? 'rtl' : 'ltr'}
          >
            {isArabic ? (
              <>
                آخر تحديث: 1 جانفي 2027 •{' '}
                <span dir="ltr" className="inline-block">
                  2.5.0 Pro
                </span>
              </>
            ) : (
              'Last update: 1 Jan 2027 • v2.5.0 Pro'
            )}
          </span>
        </div>

        {/* Core Promise Highlight Banner */}
        <div className="p-5 rounded-2xl bg-emerald-950 border-2 border-amber-400/70 text-amber-50 space-y-4 shadow-lg">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm sm:text-base">
            <FileCheck2 className="w-5 h-5 shrink-0" />
            <span>
              {isArabic
                ? 'ميثاق الشفافية والخصوصية الأساسي لنظام المسلم'
                : 'MUSLIM OS Core Privacy & Transparency Charter'}
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-emerald-100">
            {isArabic
              ? 'هذا التطبيق لا يجمع معلومات عن المستخدم أو الجهاز أو الشبكة، ولا يبيع أو يشارك بيانات المستخدم مع أي طرف، ولا يحتوي على إعلانات أو أدوات تتبع، ولا تموّله أو توجّهه أي جهة أو جمعية أو منظمة أو شركة أو شخص أو دولة. وهو صدقة جارية مجانية ومستقلة تماماً لوجه الله تعالى.'
              : 'This application does not collect information about you, your device, or your network; does not sell or share user data with any party; contains no ads or trackers; and is not funded or directed by any agency, association, organization, company, individual, or state. It is a completely independent, free Sadaqah Jariyah for the sake of Allah.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            {[
              isArabic ? 'لا جمع لبياناتك أو جهازك' : 'No User or Device Collection',
              isArabic ? 'لا بيع ولا مشاركة للبيانات' : 'No Sale or Data Sharing',
              isArabic ? 'لا تمويل من أي جهة أو دولة' : 'Zero External Funding',
              isArabic ? 'لا إعلانات ولا تتبّع' : 'No Ads or Tracking',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-900/90 border border-amber-400/30 text-amber-200 font-semibold"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Legal & Privacy Sections */}
        <div className="grid grid-cols-1 gap-4">
          {POLICY_SECTIONS.map((section) => {
            const Icon = section.icon;
            const points = isArabic ? section.pointsAr : section.pointsEn;
            return (
              <section key={section.id} className={`p-4 sm:p-5 rounded-2xl ${subCardBg} space-y-3`}>
                <h3 className={`text-base sm:text-lg font-bold flex items-center gap-2.5 ${headingText}`}>
                  <Icon
                    className={`w-5 h-5 shrink-0 ${darkMode ? 'text-amber-400' : 'text-emerald-700'}`}
                  />
                  <span>{isArabic ? section.titleAr : section.titleEn}</span>
                </h3>
                <ul className={`space-y-2 text-xs sm:text-sm leading-relaxed ${bodyText}`}>
                  {points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${
                          darkMode ? 'bg-amber-400' : 'bg-emerald-600'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Practical User Control Actions */}
        {(onOpenSync || onOpenSettings) && (
          <div
            className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
              darkMode
                ? 'bg-emerald-950/60 border-amber-400/30'
                : 'bg-amber-50/70 border-amber-300'
            }`}
          >
            <div className="space-y-0.5">
              <p className={`text-sm font-bold ${headingText}`}>
                {isArabic
                  ? 'مارس حقوقك مباشرة داخل التطبيق'
                  : 'Exercise Your Rights Directly Inside the App'}
              </p>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? 'صدّر بياناتك إلى ملف مستقل على جهازك أو احذف جميع البيانات المحلية متى شئت.'
                  : 'Export your data to a standalone device file or erase all local data anytime.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {onOpenSync && (
                <button
                  type="button"
                  onClick={onOpenSync}
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-emerald-800 hover:bg-emerald-700 text-amber-200 border border-amber-400/40 transition"
                >
                  {isArabic ? 'تصدير / ملف مستقل' : 'Export / Local File'}
                </button>
              )}
              {onOpenSettings && (
                <button
                  type="button"
                  onClick={onOpenSettings}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                    darkMode
                      ? 'bg-red-950/60 hover:bg-red-900/70 text-red-200 border-red-500/40'
                      : 'bg-white hover:bg-red-50 text-red-700 border-red-300'
                  }`}
                >
                  {isArabic ? 'إدارة وحذف البيانات' : 'Manage & Delete Data'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
