// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useState } from 'react';
import { AlertTriangle, FileText, Info, Scale, ShieldCheck, X } from 'lucide-react';

interface AboutSystemTabProps {
  isArabic: boolean;
  darkMode: boolean;
  aboutBody: string;
  fiqhDisclaimer: string;
}

export default function AboutSystemTab({
  isArabic,
  darkMode,
  aboutBody,
  fiqhDisclaimer,
}: AboutSystemTabProps) {
  const [showLicenseModal, setShowLicenseModal] = useState(false);

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const amberText = darkMode ? 'text-amber-300' : 'text-amber-800';

  return (
    <div className="space-y-6 max-w-3xl mx-auto" data-testid="about-system-tab">
      <div className={`p-6 rounded-2xl ${cardBg} shadow-md space-y-6`}>
        <h2 className="text-2xl font-bold border-b pb-3 border-emerald-500/20 flex items-center gap-2.5">
          <Info className={`w-6 h-6 shrink-0 ${amberText}`} />
          <span>{isArabic ? 'التعريف بالنظام' : 'About System'}</span>
        </h2>

        {/* About & Sadaqah Jariyah Card (moved from Settings) */}
        <div className="p-5 rounded-2xl bg-emerald-950 border border-amber-500/40 space-y-3 text-sm">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/icons/icon-192.png"
                alt={isArabic ? 'شعار نظام المسلم' : 'MUSLIM OS logo'}
                className="w-10 h-10 rounded-xl border border-amber-400/50 shrink-0"
              />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-amber-400 text-lg">
                  {isArabic ? 'نظام المسلم' : 'MUSLIM OS'}
                </span>
                <span
                  className="text-amber-200/90 text-xs font-bold px-2 py-0.5 rounded bg-emerald-900 border border-emerald-700"
                  dir={isArabic ? 'ltr' : 'rtl'}
                >
                  {isArabic ? 'MUSLIM OS' : 'نظام المسلم'}
                </span>
              </div>
            </div>
            <span
              className="text-xs px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium"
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
          <p className="text-gray-200 leading-relaxed text-xs sm:text-sm">{aboutBody}</p>
          <div className="pt-2 border-t border-emerald-800 flex flex-col gap-1 text-xs text-amber-300">
            <span className="font-semibold text-center w-full block">
              <span dir="ltr">Dev by Elayba Nizar - Chebba-Tunisia</span>{' '}
              <span dir="rtl">(الشابة - الجمهورية التونسية)</span>
            </span>
            <span>
              <strong>{isArabic ? 'الترخيص:' : 'License:'}</strong>{' '}
              {isArabic
                ? 'مفتوح المصدر • صدقة جارية مجانية لوجه الله على روح أبي وجميع موتى وشهداء المسلمين، وعن من لا يستطيع التصدق'
                : 'Open Source • Free Sadaqah Jariyah for the sake of Allah, dedicated to the soul of my father, all deceased Muslims and martyrs, and on behalf of those unable to give charity'}
            </span>
            <span>
              <strong>{isArabic ? 'تاريخ النشأة:' : 'Origin Timeline:'}</strong>{' '}
              {isArabic
                ? 'بدأ العمل على مخطط النظام (النسخة الورقية)، ثم برمجة هذا التطبيق من 22 أوت 2026'
                : 'Work began on the system blueprint (paper draft), followed by programming this application from 22 August 2026'}
            </span>
          </div>
          <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-xs text-amber-100 leading-relaxed flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>{fiqhDisclaimer}</span>
          </div>
        </div>

        {/* Apache License 2.0, Attribution & Brand Identity Card */}
        <div
          className={`p-5 rounded-2xl border space-y-3 ${
            darkMode
              ? 'bg-emerald-950/75 border-emerald-700/80 text-emerald-50'
              : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
          }`}
          data-testid="about-license-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-500">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold">
                  {isArabic
                    ? 'الترخيص المفتوح والملكية الفكرية (Apache License 2.0)'
                    : 'Open-Source License & Attribution (Apache License 2.0)'}
                </h3>
                <p className={`text-[11px] font-mono ${darkMode ? 'text-emerald-300/80' : 'text-emerald-800/80'}`} dir="ltr">
                  SPDX: Apache-2.0 • com.elaybanizar.muslimos
                </p>
              </div>
            </div>

            <button
              type="button"
              data-testid="open-license-dialog-btn"
              onClick={() => setShowLicenseModal(true)}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>{isArabic ? 'عرض نص LICENSE و NOTICE' : 'View License & NOTICE'}</span>
            </button>
          </div>

          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs ${darkMode ? 'text-emerald-100/90' : 'text-emerald-900'}`}>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-white border-emerald-100'}`}>
              <span className="font-bold text-amber-500 block mb-0.5">
                {isArabic ? 'المطوِّر الأصلي وحقوق النشر' : 'Original Creator & Copyright'}
              </span>
              <span dir="ltr" className="font-mono font-semibold">
                © 2026-2027 Elayba Nizar - Chebba-Tunisia
              </span>
              <span className="block text-[11px] opacity-80" dir="rtl">
                (الشابة - الجمهورية التونسية)
              </span>
            </div>
            <div className={`p-3 rounded-xl border ${darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-white border-emerald-100'}`}>
              <span className="font-bold text-amber-500 block mb-0.5">
                {isArabic ? 'المستودع الرسمي / المصدر' : 'Official Repository / Source'}
              </span>
              <a
                href="https://github.com/nizartech/Muslim-OS-2.0.5-pro"
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-mono text-amber-500 hover:underline break-all"
              >
                github.com/nizartech/Muslim-OS-2.0.5-pro
              </a>
              <span dir="ltr" className="font-mono opacity-75"> • v2.5.0 Pro</span>
            </div>
          </div>

          <p className={`text-xs leading-relaxed ${darkMode ? 'text-emerald-100/90' : 'text-emerald-900'}`}>
            {isArabic
              ? 'هذا التطبيق مفتوح المصدر بموجب رخصة Apache License 2.0، مما يتيح لأي شخص استخدام الكود وتعديله بحرية للخير، بشرط الإبقاء على إشعارات حقوق النشر ونسبة الفضل للمطوِّر الأصلي (Elayba Nizar - Chebba-Tunisia / الشابة - الجمهورية التونسية) وملفَي LICENSE وNOTICE في كل نسخة ويب أو APK، والتصريح الواضح بأي تعديل دون استخدام اسم التطبيق أو شعاره للإيحاء بأنه نسخة رسمية.'
              : 'This project is open source under the Apache License 2.0. Anyone may freely use, modify, and redistribute it, provided all copyright, patent, trademark, and attribution notices crediting Elayba Nizar - Chebba-Tunisia (الشابة - الجمهورية التونسية) plus LICENSE and NOTICE remain intact in every web and Android APK build. Forks must clearly state they are modified versions and must not use the official name, logo, or package ID to imply endorsement.'}
          </p>
        </div>

        {/* Prominent Original Developer Attribution & Quranic Warning Notice (moved from Settings) */}
        <div
          className={`p-5 sm:p-6 rounded-2xl border-2 shadow-lg space-y-4 ${
            darkMode
              ? 'bg-red-950/45 border-amber-400/90 text-amber-50'
              : 'bg-amber-50 border-red-500/70 text-emerald-950'
          }`}
          data-testid="developer-attribution-warning"
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                darkMode ? 'bg-red-600/30 text-amber-300' : 'bg-red-100 text-red-700'
              }`}
              aria-hidden="true"
            >
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3
                className={`text-base sm:text-lg font-extrabold leading-snug ${
                  darkMode ? 'text-amber-300' : 'text-red-800'
                }`}
              >
                {isArabic
                  ? 'تنبيه شرعي وأمانة علمية • حفظ اسم ومعلومات المطور الأصلي'
                  : 'Integrity & Attribution Notice • Preserve Original Developer Credit'}
              </h3>
              <p className="text-sm sm:text-base font-bold leading-relaxed">
                {isArabic
                  ? 'أي مطوّر آخر يريد إضافة جزء للتطبيق أو تعديله أو البناء عليه، يجب عليه المحافظة على اسم ومعلومات المطور الأصلي كاملةً (Dev by Elayba Nizar - Chebba-Tunisia / الشابة - الجمهورية التونسية • واتساب: 0021653991109). وإلا فإن ذلك يُعدّ سرقةً وتعدّياً على حق غيره، وإثمها كبير، لأن هذا التطبيق أُنشئ خالصاً لوجه الله تعالى وصدقةً جاريةً للمسلمين.'
                  : 'Any other developer who wishes to add a section to or build upon this app must preserve the original developer’s name and contact details (Dev by Elayba Nizar - Chebba-Tunisia (الشابة - الجمهورية التونسية) • WhatsApp: 0021653991109). Removing or hiding them is considered theft and a grave sin, as this app was created purely for the sake of Allah as a free Sadaqah Jariyah.'}
              </p>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border text-center space-y-4 ${
              darkMode
                ? 'bg-emerald-950/85 border-amber-400/50 text-amber-200'
                : 'bg-white border-amber-400 text-emerald-950'
            }`}
            dir="rtl"
          >
            <div className="space-y-1.5">
              <p className="font-arabic text-lg sm:text-xl font-bold leading-loose">
                ﴿لَا تَحْسَبَنَّ الَّذِينَ يَفْرَحُونَ بِمَا أَتَوا وَّيُحِبُّونَ أَن يُحْمَدُوا بِمَا لَمْ يَفْعَلُوا فَلَا تَحْسَبَنَّهُم بِمَفَازَةٍ مِّنَ الْعَذَابِ ۖ وَلَهُمْ عَذَابٌ أَلِيمٌ﴾
              </p>
              <p
                className={`text-xs font-bold ${
                  darkMode ? 'text-amber-300/90' : 'text-red-800'
                }`}
              >
                [سورة آل عمران: الآية ١٨٨ — في وعيد من ينسب لنفسه عمل غيره]
              </p>
            </div>

            <div
              className={`pt-3 border-t space-y-1.5 ${
                darkMode ? 'border-amber-400/25' : 'border-amber-300'
              }`}
            >
              <p className="font-arabic text-lg sm:text-xl font-bold leading-loose">
                ﴿وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا جَزَاءً بِمَا كَسَبَا نَكَالًا مِّنَ اللَّهِ ۗ وَاللَّهُ عَزِيزٌ حَكِيمٌ﴾
              </p>
              <p
                className={`text-xs font-bold ${
                  darkMode ? 'text-amber-300/90' : 'text-red-800'
                }`}
              >
                [سورة المائدة: الآية ٣٨ — في عظم جرم السرقة]
              </p>
            </div>
          </div>

          <div
            className={`pt-2 border-t flex flex-wrap items-center justify-between gap-2 text-xs font-bold ${
              darkMode
                ? 'border-amber-400/30 text-amber-200'
                : 'border-red-300 text-emerald-900'
            }`}
          >
            <span className="text-center">
              <span dir="ltr">Dev by Elayba Nizar - Chebba-Tunisia</span>{' '}
              <span dir="rtl">(الشابة - الجمهورية التونسية)</span>
            </span>
            <span dir="ltr" className="font-mono">
              WhatsApp: 0021653991109
            </span>
          </div>
        </div>
      </div>

      {/* License & NOTICE Dialog */}
      {showLicenseModal && (
        <div
          className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          data-testid="license-notice-modal"
          onClick={() => setShowLicenseModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border shadow-2xl p-6 space-y-5 ${
              darkMode
                ? 'bg-[#04231c] border-emerald-700 text-amber-50'
                : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-start justify-between gap-3 border-b border-emerald-500/20 pb-3">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-amber-500 shrink-0" />
                <h3 className="text-lg font-extrabold">
                  {isArabic ? 'إشعار Apache License 2.0 و NOTICE الرسمي' : 'Apache License 2.0 & Official NOTICE'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowLicenseModal(false)}
                aria-label={isArabic ? 'إغلاق' : 'Close'}
                className="p-1.5 rounded-xl hover:bg-emerald-500/15 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
              <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-emerald-950/75 border-emerald-800' : 'bg-white border-emerald-200'}`} dir="ltr">
                <p className="font-bold text-amber-500">Apache License — Version 2.0 (SPDX: Apache-2.0)</p>
                <p className="font-mono text-xs">
                  Copyright 2026-2027 Elayba Nizar - Chebba-Tunisia (الشابة - الجمهورية التونسية)
                  <br />
                  Official App: MUSLIM OS (نظام المسلم) • Package ID: com.elaybanizar.muslimos
                  <br />
                  WhatsApp: 0021653991109 • Repository:{' '}
                  <a
                    href="https://github.com/nizartech/Muslim-OS-2.0.5-pro"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-500 hover:underline break-all"
                  >
                    https://github.com/nizartech/Muslim-OS-2.0.5-pro
                  </a>
                </p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>Licensed under the Apache License, Version 2.0 (see root <code>LICENSE</code> and <code>NOTICE</code> files).</li>
                  <li>Modified versions and forks are permitted, provided all original copyright, patent, trademark, and attribution notices remain intact.</li>
                  <li>Modified files must prominently state that they were changed.</li>
                  <li>Forks must not claim original authorship or use the official name, logo, or package ID to imply official endorsement.</li>
                </ul>
              </div>

              <div className={`p-4 rounded-2xl border space-y-2 ${darkMode ? 'bg-emerald-950/75 border-emerald-800' : 'bg-white border-emerald-200'}`} dir="rtl">
                <p className="font-bold text-amber-500">إشعار النِّسبة الرسمية وحماية الهوية (العربية)</p>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li>هذا العمل الأصلي هو تطبيق <strong>MUSLIM OS (نظام المسلم)</strong> للمطوِّر <strong>Elayba Nizar - Chebba-Tunisia (الشابة - الجمهورية التونسية)</strong>، صدقة جارية مجانية لوجه الله تعالى.</li>
                  <li>يُسمح باستخدام الكود وتعديله وتوزيعه وفق رخصة <strong>Apache License 2.0</strong> مع إلزامية الإبقاء على ملفَي <code>LICENSE</code> و<code>NOTICE</code> وجميع إشعارات الحقوق في نسخ الويب وAPK.</li>
                  <li>يجب التصريح بوضوح بأي تعديلات تُجرى على الملفات أو النسخ المشتقة (Forks).</li>
                  <li>يُمنع ادّعاء ملكية العمل الأصلي أو استخدام الاسم أو الشعار أو معرّف الحزمة الرسمي للإيحاء بأن النسخة المعدَّلة رسمية أو معتمدة.</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setShowLicenseModal(false)}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold text-xs transition"
              >
                {isArabic ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
