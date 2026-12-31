import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageSquare,
  RotateCcw,
  Send,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  CONTACT_CATEGORIES,
  CONTACT_MESSAGE_TYPES,
  DEVELOPER_NAME,
  DEVELOPER_WHATSAPP_DISPLAY,
  buildDeveloperWhatsAppUrl,
  formatDeveloperWhatsAppMessage,
  type ContactCategoryId,
  type ContactMessageType,
} from '../utils/developerContact';

interface ContactDeveloperTabProps {
  isArabic: boolean;
  darkMode: boolean;
}

interface SavedSentMessage {
  id: string;
  categoryId: ContactCategoryId;
  messageType: ContactMessageType;
  senderName: string;
  body: string;
  createdAt: string;
}

const STORAGE_CONTACT_HISTORY = 'muslim_os_dev_contact_history_v1';

function WhatsAppBadgeIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.2-1.62a11.94 11.94 0 0 0 5.86 1.5h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.2-1.25-6.2-3.51-8.44ZM12.07 21.86h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.68.96.98-3.58-.24-.37a9.89 9.89 0 0 1-1.52-5.31c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.91 7.01c0 5.47-4.45 9.9-9.96 9.9Zm5.44-7.43c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function ContactDeveloperTab({ isArabic, darkMode }: ContactDeveloperTabProps) {
  const [categoryId, setCategoryId] = useState<ContactCategoryId>('quran');
  const [messageType, setMessageType] = useState<ContactMessageType>('suggestion');
  const [senderName, setSenderName] = useState<string>('');
  const [messageBody, setMessageBody] = useState<string>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [copiedMessage, setCopiedMessage] = useState<boolean>(false);
  const [sentNotice, setSentNotice] = useState<boolean>(false);

  const [history, setHistory] = useState<SavedSentMessage[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CONTACT_HISTORY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const selectedCategory = useMemo(
    () => CONTACT_CATEGORIES.find((c) => c.id === categoryId) || CONTACT_CATEGORIES[0],
    [categoryId]
  );

  const hasValidBody = messageBody.trim().length > 0;

  const formattedMessage = useMemo(
    () =>
      formatDeveloperWhatsAppMessage({
        categoryId,
        messageType,
        senderName,
        body: messageBody.trim() || (isArabic ? '(اكتب رسالتك هنا)' : '(Write your message here)'),
        isArabic,
      }),
    [categoryId, messageType, senderName, messageBody, isArabic]
  );

  const whatsappUrl = useMemo(
    () => buildDeveloperWhatsAppUrl(formattedMessage),
    [formattedMessage]
  );

  const copyText = async (text: string, onDone: (v: boolean) => void) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      onDone(true);
      setTimeout(() => onDone(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const recordPreparedMessage = () => {
    if (!hasValidBody) {
      setValidationError(
        isArabic
          ? 'يرجى كتابة نص الرسالة أولاً قبل الإرسال عبر واتساب.'
          : 'Please enter your message text first before sending on WhatsApp.'
      );
      return false;
    }
    setValidationError(null);
    const entry: SavedSentMessage = {
      id: `${Date.now()}`,
      categoryId,
      messageType,
      senderName: senderName.trim(),
      body: messageBody.trim(),
      createdAt: new Date().toISOString(),
    };
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 15);
      try {
        localStorage.setItem(STORAGE_CONTACT_HISTORY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
    return true;
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_CONTACT_HISTORY);
    } catch {
      // Ignore
    }
  };

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  return (
    <div className="max-w-5xl mx-auto space-y-6" data-testid="contact-developer-tab">
      {/* Developer Header Card */}
      <div
        className={`p-5 sm:p-6 rounded-2xl border-2 shadow-md flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${
          darkMode
            ? 'bg-emerald-950/90 border-[#25D366]/65'
            : 'bg-[#25D366]/10 border-[#25D366]/55'
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-2xl bg-[#25D366] text-white flex items-center justify-center shadow-lg shrink-0"
            aria-hidden="true"
          >
            <WhatsAppBadgeIcon className="w-8 h-8" />
          </div>
          <div className="space-y-0.5 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic ? 'التواصل المباشر مع المطور عبر واتساب' : 'Contact Developer on WhatsApp'}
            </h2>
            <p className={`text-xs sm:text-sm ${mutedText}`}>
              {isArabic
                ? 'اختر باب الرسالة حسب قسم التطبيق، ثم اكتب رسالتك لتصل مرتبةً مباشرةً إلى واتساب المطور.'
                : 'Choose the relevant app section, write your message, and send it formatted directly to the developer’s WhatsApp.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-bold">
              <span className="font-mono text-sm tracking-wider select-all" dir="ltr">
                {DEVELOPER_WHATSAPP_DISPLAY}
              </span>
              <span className={mutedText} dir="ltr">
                {DEVELOPER_NAME}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => copyText(DEVELOPER_WHATSAPP_DISPLAY, setCopiedPhone)}
          className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 shrink-0 ${
            darkMode
              ? 'bg-emerald-900 border-emerald-700 text-amber-200 hover:bg-emerald-800'
              : 'bg-white border-emerald-300 text-emerald-950 hover:bg-emerald-50'
          }`}
        >
          {copiedPhone ? (
            <>
              <Check className="w-4 h-4 text-[#25D366]" />
              <span>{isArabic ? 'تم نسخ الرقم' : 'Copied'}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>{isArabic ? 'نسخ رقم واتساب' : 'Copy Number'}</span>
            </>
          )}
        </button>
      </div>

      {/* Main Composer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={`lg:col-span-7 p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-5`}>
          {/* Step 1: Select App Section Category */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
                {isArabic ? '١. اختر باب الرسالة (قسم التطبيق)' : '1. Choose Message Category (App Section)'}
              </h3>
              <span className="text-[11px] font-bold text-amber-500">
                {isArabic ? selectedCategory.labelAr : selectedCategory.labelEn}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pe-1">
              {CONTACT_CATEGORIES.map((cat) => {
                const selected = cat.id === categoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryId(cat.id)}
                    className={`p-3 rounded-xl border text-start transition space-y-0.5 ${
                      selected
                        ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 text-amber-50 hover:border-amber-500/50'
                        : 'bg-emerald-50/50 border-emerald-200 text-emerald-950 hover:bg-emerald-50'
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-bold leading-snug">
                      {isArabic ? cat.labelAr : cat.labelEn}
                    </p>
                    <p
                      className={`text-[11px] leading-snug ${
                        selected ? 'text-emerald-950/80' : mutedText
                      }`}
                    >
                      {isArabic ? cat.descAr : cat.descEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Message Type */}
          <div className="space-y-2.5 pt-2 border-t border-emerald-500/20">
            <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
              {isArabic ? '٢. نوع الرسالة' : '2. Message Type'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CONTACT_MESSAGE_TYPES.map((tOpt) => {
                const selected = tOpt.id === messageType;
                return (
                  <button
                    key={tOpt.id}
                    type="button"
                    onClick={() => setMessageType(tOpt.id)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition min-h-[42px] ${
                      selected
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                        : darkMode
                        ? 'bg-emerald-950/60 border-emerald-800 text-amber-100 hover:border-amber-500/50'
                        : 'bg-emerald-50/60 border-emerald-200 text-emerald-950 hover:bg-emerald-100'
                    }`}
                  >
                    {isArabic ? tOpt.labelAr : tOpt.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Name & Message */}
          <div className="space-y-3 pt-2 border-t border-emerald-500/20">
            <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
              {isArabic ? '٣. اكتب رسالتك للمطور' : '3. Write Your Message'}
            </h3>

            <div>
              <label
                htmlFor="dev-contact-name"
                className={`block text-xs font-semibold mb-1 ${mutedText}`}
              >
                {isArabic ? 'الاسم (اختياري)' : 'Your Name (optional)'}
              </label>
              <input
                id="dev-contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={isArabic ? 'مثال: أحمد من تونس' : 'e.g. Ahmad from Tunisia'}
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:border-amber-500 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                    : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
                }`}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="dev-contact-body"
                  className={`text-xs font-semibold ${mutedText}`}
                >
                  {isArabic ? 'نص الرسالة *' : 'Message *'}
                </label>
                <span className={`text-[11px] ${mutedText}`}>
                  {messageBody.length} / 2000
                </span>
              </div>
              <textarea
                id="dev-contact-body"
                rows={5}
                maxLength={2000}
                value={messageBody}
                onChange={(e) => {
                  setMessageBody(e.target.value);
                  if (validationError && e.target.value.trim()) setValidationError(null);
                }}
                placeholder={
                  isArabic
                    ? 'اكتب اقتراحك أو وصف الخطأ أو الملاحظة العلمية بالتفصيل ليتم التعامل معها بسرعة...'
                    : 'Describe your suggestion, bug report, or scholarly note in detail...'
                }
                className={`w-full px-4 py-3 rounded-xl border text-sm leading-relaxed focus:outline-none focus:border-amber-500 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                    : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
                }`}
              />
            </div>

            {validationError && (
              <p className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{validationError}</span>
              </p>
            )}

            {sentNotice && (
              <p className="text-xs font-bold text-emerald-500 flex items-center gap-1.5">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  {isArabic
                    ? 'تم تجهيز الرسالة وفتح واتساب المطور. اضغط زر الإرسال داخل واتساب لإتمام الوصول.'
                    : 'Your message is ready in WhatsApp. Press Send inside WhatsApp to deliver it.'}
                </span>
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              {hasValidBody ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => recordPreparedMessage()}
                  className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
                >
                  <WhatsAppBadgeIcon className="w-5 h-5 shrink-0" />
                  <span>
                    {isArabic ? 'إرسال الرسالة عبر واتساب المطور' : 'Send via Developer WhatsApp'}
                  </span>
                  <Send className="w-4 h-4 shrink-0" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => recordPreparedMessage()}
                  className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#25D366]/80 hover:bg-[#25D366] text-white font-bold text-sm shadow transition flex items-center justify-center gap-2"
                >
                  <WhatsAppBadgeIcon className="w-5 h-5 shrink-0" />
                  <span>
                    {isArabic ? 'إرسال الرسالة عبر واتساب المطور' : 'Send via Developer WhatsApp'}
                  </span>
                  <Send className="w-4 h-4 shrink-0" />
                </button>
              )}

              <button
                type="button"
                onClick={() => copyText(formattedMessage, setCopiedMessage)}
                className={`min-h-[48px] px-4 py-3 rounded-xl border font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 shrink-0 ${
                  darkMode
                    ? 'bg-emerald-950 border-emerald-700 text-amber-200 hover:border-amber-400'
                    : 'bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                }`}
              >
                {copiedMessage ? <Check className="w-4 h-4 text-[#25D366]" /> : <Copy className="w-4 h-4" />}
                <span>{copiedMessage ? (isArabic ? 'تم النسخ' : 'Copied') : isArabic ? 'نسخ الرسالة' : 'Copy'}</span>
              </button>

              {hasValidBody && (
                <button
                  type="button"
                  onClick={() => setMessageBody('')}
                  aria-label={isArabic ? 'مسح النص' : 'Clear text'}
                  className={`min-h-[48px] px-3.5 py-3 rounded-xl border text-xs font-bold transition flex items-center justify-center ${
                    darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-200 hover:border-red-400'
                      : 'bg-white border-emerald-200 text-emerald-900 hover:bg-red-50'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Live Formatted Preview + Local Draft History */}
        <div className="lg:col-span-5 space-y-5">
          <div className={`p-5 rounded-2xl ${cardBg} shadow-md space-y-3`}>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#25D366] shrink-0" />
              <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
                {isArabic ? 'معاينة الرسالة التي ستصل للمطور' : 'WhatsApp Message Preview'}
              </h3>
            </div>
            <pre
              className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed whitespace-pre-wrap break-words font-sans ${innerCardBg}`}
              dir="rtl"
            >
              {formattedMessage}
            </pre>
            <p className={`text-[11px] leading-relaxed ${mutedText}`}>
              {isArabic
                ? 'عند الضغط على «إرسال» يُفتح تطبيق واتساب مباشرةً بالرسالة المرتبة والباب المختار موجَّهةً إلى رقم المطور 0021653991109. ما عليك إلا تأكيد الإرسال داخل واتساب.'
                : 'Clicking Send opens WhatsApp directly with your categorized message addressed to 0021653991109. Simply tap send inside WhatsApp to deliver it.'}
            </p>
          </div>

          {history.length > 0 && (
            <div className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-sm font-bold ${headingText}`}>
                  {isArabic ? `سجل رسائلك المحلية (${history.length})` : `Local Sent Drafts (${history.length})`}
                </h3>
                <button
                  type="button"
                  onClick={clearHistory}
                  className="text-xs text-red-400 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'مسح السجل' : 'Clear'}</span>
                </button>
              </div>
              <div className="space-y-2.5 max-h-[280px] overflow-y-auto pe-1">
                {history.map((item) => {
                  const cat = CONTACT_CATEGORIES.find((c) => c.id === item.categoryId);
                  const tp = CONTACT_MESSAGE_TYPES.find((t) => t.id === item.messageType);
                  return (
                    <div key={item.id} className={`p-3 rounded-xl ${innerCardBg} space-y-1`}>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-amber-500">
                        <span>{isArabic ? cat?.labelAr : cat?.labelEn}</span>
                        <span>{isArabic ? tp?.labelAr : tp?.labelEn}</span>
                      </div>
                      <p className="text-xs leading-relaxed line-clamp-3">{item.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
