import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  CheckCircle2,
  Loader2,
  LogIn,
  LogOut,
  MessageSquareHeart,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { auth, logoutUser, signInWithGoogle } from '../utils/firebaseSync';
import {
  deleteSectionComment,
  FEEDBACK_CATEGORIES,
  FeedbackCategory,
  FeedbackSectionId,
  isDeveloperModeratorUser,
  SECTION_FEEDBACK_MAX_AUTHOR,
  SECTION_FEEDBACK_MAX_MESSAGE,
  SECTION_FEEDBACK_MIN_MESSAGE,
  SectionComment,
  submitSectionComment,
  subscribeSectionComments,
} from '../utils/sectionFeedbackService';

interface SectionFeedbackPanelProps {
  sectionId: FeedbackSectionId;
  sectionLabel: string;
  isArabic: boolean;
  darkMode: boolean;
}

export const SectionFeedbackPanel: React.FC<SectionFeedbackPanelProps> = ({
  sectionId,
  sectionLabel,
  isArabic,
  darkMode,
}) => {
  const [comments, setComments] = useState<SectionComment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [category, setCategory] = useState<FeedbackCategory>('benefit');
  const [authorName, setAuthorName] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [activeFilter, setActiveFilter] = useState<FeedbackCategory | 'all'>('all');
  const [currentUser, setCurrentUser] = useState<User | null>(() => auth.currentUser);
  const [authBusy, setAuthBusy] = useState<boolean>(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isDeveloper = isDeveloperModeratorUser(currentUser);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setCurrentUser(u);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    setLoading(true);
    setLoadError(null);
    setActiveFilter('all');
    setConfirmDeleteId(null);

    const unsubscribe = subscribeSectionComments(
      sectionId,
      (nextComments) => {
        setComments(nextComments);
        setLoading(false);
        setLoadError(null);
      },
      () => {
        setLoading(false);
        setLoadError(
          isArabic
            ? 'تعذر تحميل التعليقات حالياً. يرجى المحاولة بعد قليل.'
            : 'Unable to load comments right now. Please try again shortly.'
        );
      }
    );

    return () => unsubscribe();
  }, [sectionId, isArabic]);

  const filteredComments = useMemo(() => {
    if (activeFilter === 'all') return comments;
    return comments.filter((c) => c.category === activeFilter);
  }, [comments, activeFilter]);

  const categoryMap = useMemo(() => {
    const map = new Map<FeedbackCategory, { labelAr: string; labelEn: string }>();
    for (const item of FEEDBACK_CATEGORIES) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitFeedback(null);

    const trimmed = message.trim();
    if (trimmed.length < SECTION_FEEDBACK_MIN_MESSAGE) {
      setSubmitFeedback({
        type: 'error',
        text: isArabic
          ? `يرجى كتابة تعليق لا يقل عن ${SECTION_FEEDBACK_MIN_MESSAGE} أحرف.`
          : `Please enter a comment with at least ${SECTION_FEEDBACK_MIN_MESSAGE} characters.`,
      });
      return;
    }

    if (trimmed.length > SECTION_FEEDBACK_MAX_MESSAGE) {
      setSubmitFeedback({
        type: 'error',
        text: isArabic
          ? `الحد الأقصى للتعليق هو ${SECTION_FEEDBACK_MAX_MESSAGE} حرفاً.`
          : `Comment must not exceed ${SECTION_FEEDBACK_MAX_MESSAGE} characters.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      await submitSectionComment({
        sectionId,
        category,
        authorName,
        message: trimmed,
      });
      setMessage('');
      setSubmitFeedback({
        type: 'success',
        text: isArabic
          ? 'جزاك الله خيراً! تم نشر تعليقك ومشاركته مع بقية المستخدمين.'
          : 'JazakAllahu Khayran! Your comment has been shared with all users.',
      });
      setTimeout(() => setSubmitFeedback(null), 5000);
    } catch {
      setSubmitFeedback({
        type: 'error',
        text: isArabic
          ? 'لم نتمكن من نشر التعليق حالياً. تحقق من الاتصال بالإنترنت ثم أعد المحاولة.'
          : 'Could not publish your comment right now. Please check your connection and retry.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!isDeveloper) return;
    setDeletingId(commentId);
    try {
      await deleteSectionComment(sectionId, commentId);
      setConfirmDeleteId(null);
    } catch {
      setSubmitFeedback({
        type: 'error',
        text: isArabic
          ? 'تعذر فسخ التعليق. تأكد من صلاحية حساب المطور.'
          : 'Failed to delete comment. Please verify developer account permissions.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeveloperSignIn = async () => {
    setAuthBusy(true);
    try {
      await signInWithGoogle();
    } catch {
      // Popup closed or blocked
    } finally {
      setAuthBusy(false);
    }
  };

  const formatTimestamp = (ms: number) => {
    try {
      return new Intl.DateTimeFormat(isArabic ? 'ar-TN' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(ms));
    } catch {
      return new Date(ms).toLocaleDateString();
    }
  };

  return (
    <section
      aria-labelledby={`section-feedback-heading-${sectionId}`}
      data-testid="section-feedback-panel"
      className={`mt-8 p-5 sm:p-6 rounded-2xl border ${
        darkMode
          ? 'bg-emerald-900/45 border-emerald-800/90 text-emerald-50'
          : 'bg-white border-emerald-200/80 text-emerald-950 shadow-sm'
      }`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-emerald-500/15">
        <div className="flex items-start gap-3">
          <div
            className={`p-2.5 rounded-xl shrink-0 ${
              darkMode
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            <MessageSquareHeart className="w-5 h-5" />
          </div>
          <div>
            <h3
              id={`section-feedback-heading-${sectionId}`}
              className={`text-lg sm:text-xl font-bold leading-snug ${
                darkMode ? 'text-amber-200' : 'text-emerald-950'
              }`}
            >
              {isArabic
                ? 'إن حصلت لك استفادة اترك لي تعليق'
                : 'If you found benefit here, leave a comment'}
            </h3>
            <p
              className={`text-xs mt-1 ${
                darkMode ? 'text-emerald-200/75' : 'text-slate-600'
              }`}
            >
              {isArabic
                ? `شارك رأيك أو استفادتك أو دعاءك أو شكرك في قسم «${sectionLabel}» لتبقى محفوظة ومشتركة مع جميع المستخدمين.`
                : `Share your opinion, benefit, dua, or thanks for "${sectionLabel}" — preserved and visible to all users.`}
            </p>
          </div>
        </div>

        <div className="text-xs font-semibold tabular-nums shrink-0 opacity-80">
          {isArabic ? `${comments.length} تعليق` : `${comments.length} comments`}
        </div>
      </div>

      {/* Submission Form */}
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="space-y-2">
          <span
            className={`block text-xs font-semibold ${
              darkMode ? 'text-emerald-200/90' : 'text-emerald-900'
            }`}
          >
            {isArabic ? 'نوع المشاركة' : 'Comment Type'}
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label={isArabic ? 'نوع التعليق' : 'Comment category'}>
            {FEEDBACK_CATEGORIES.map((cat) => {
              const selected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition border whitespace-nowrap shrink-0 min-h-[38px] ${
                    selected
                      ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow-sm'
                      : darkMode
                      ? 'bg-emerald-950/60 text-emerald-100 border-emerald-800 hover:border-amber-500/50'
                      : 'bg-slate-50 text-emerald-900 border-emerald-200 hover:bg-emerald-50'
                  }`}
                >
                  {isArabic ? cat.labelAr : cat.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-1">
            <label
              htmlFor={`feedback-author-${sectionId}`}
              className={`block text-xs font-semibold mb-1.5 ${
                darkMode ? 'text-emerald-200/90' : 'text-emerald-900'
              }`}
            >
              {isArabic ? 'الاسم (اختياري)' : 'Name (Optional)'}
            </label>
            <input
              id={`feedback-author-${sectionId}`}
              type="text"
              maxLength={SECTION_FEEDBACK_MAX_AUTHOR}
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder={isArabic ? 'مثال: زائر كريم / طالب علم' : 'e.g. Student of Knowledge'}
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm border transition focus:outline-none focus:border-amber-500 ${
                darkMode
                  ? 'bg-emerald-950/75 border-emerald-800 text-amber-50 placeholder:text-emerald-200/40'
                  : 'bg-slate-50 border-emerald-200 text-emerald-950 placeholder:text-slate-400'
              }`}
            />
          </div>

          <div className="sm:col-span-2">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor={`feedback-message-${sectionId}`}
                className={`block text-xs font-semibold ${
                  darkMode ? 'text-emerald-200/90' : 'text-emerald-900'
                }`}
              >
                {isArabic ? 'التعليق أو الدعاء أو الاستفادة' : 'Your comment, benefit, dua, or thanks'}
              </label>
              <span className="text-[11px] tabular-nums opacity-70">
                {message.trim().length} / {SECTION_FEEDBACK_MAX_MESSAGE}
              </span>
            </div>
            <textarea
              id={`feedback-message-${sectionId}`}
              rows={2}
              maxLength={SECTION_FEEDBACK_MAX_MESSAGE}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isArabic
                  ? 'اكتب هنا ما استفدته أو رأيك أو دعاءً صالحاً للمسلمين والمطور...'
                  : 'Write what you benefited from, a suggestion, a dua, or thanks...'
              }
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm border transition focus:outline-none focus:border-amber-500 resize-y min-h-[76px] ${
                darkMode
                  ? 'bg-emerald-950/75 border-emerald-800 text-amber-50 placeholder:text-emerald-200/40'
                  : 'bg-slate-50 border-emerald-200 text-emerald-950 placeholder:text-slate-400'
              }`}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className={`text-[11px] ${darkMode ? 'text-emerald-200/65' : 'text-slate-500'}`}>
            {isArabic
              ? 'التعليقات عامة ومشتركة مع جميع المستخدمين، ويحتفظ المطور بصلاحية فسخ أي تعليق غير مناسب.'
              : 'Comments are shared publicly with all users; only the developer can remove entries.'}
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-emerald-950 font-bold text-xs sm:text-sm transition shadow-sm whitespace-nowrap shrink-0 min-h-[42px]"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{isArabic ? 'إرسال التعليق' : 'Post Comment'}</span>
          </button>
        </div>

        {submitFeedback && (
          <div
            role="status"
            className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
              submitFeedback.type === 'success'
                ? darkMode
                  ? 'bg-emerald-950/80 border-emerald-600/60 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : darkMode
                ? 'bg-red-950/70 border-red-600/60 text-red-300'
                : 'bg-red-50 border-red-300 text-red-800'
            }`}
          >
            {submitFeedback.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{submitFeedback.text}</span>
          </div>
        )}
      </form>

      {/* Comments List & Category Filter */}
      <div className="mt-6 pt-5 border-t border-emerald-500/15 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                activeFilter === 'all'
                  ? darkMode
                    ? 'bg-emerald-800 text-amber-300'
                    : 'bg-emerald-900 text-amber-200'
                  : darkMode
                  ? 'text-emerald-200/75 hover:bg-emerald-950/60'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {isArabic ? `الكل (${comments.length})` : `All (${comments.length})`}
            </button>
            {FEEDBACK_CATEGORIES.map((cat) => {
              const count = comments.filter((c) => c.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap tabular-nums ${
                    activeFilter === cat.id
                      ? darkMode
                        ? 'bg-emerald-800 text-amber-300'
                        : 'bg-emerald-900 text-amber-200'
                      : darkMode
                      ? 'text-emerald-200/75 hover:bg-emerald-950/60'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {isArabic ? `${cat.labelAr} (${count})` : `${cat.labelEn} (${count})`}
                </button>
              );
            })}
          </div>

          {isDeveloper && (
            <div
              className={`inline-flex items-center gap-2 text-xs font-semibold ${
                darkMode ? 'text-amber-300' : 'text-emerald-800'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{isArabic ? 'وضع إشراف المطور مفعّل' : 'Developer Moderation Active'}</span>
            </div>
          )}
        </div>

        {loading ? (
          <div className="py-6 flex items-center justify-center gap-2 text-xs opacity-75">
            <Loader2 className="w-4 h-4 animate-spin text-amber-500" />
            <span>{isArabic ? 'جاري تحميل تعليقات المستخدمين...' : 'Loading comments...'}</span>
          </div>
        ) : loadError ? (
          <p className="py-4 text-xs text-red-500 font-medium">{loadError}</p>
        ) : filteredComments.length === 0 ? (
          <p className={`py-4 text-xs ${darkMode ? 'text-emerald-200/70' : 'text-slate-500'}`}>
            {isArabic
              ? 'لا توجد تعليقات في هذا القسم بعد. كن أول من يشارك استفادته أو دعاءه الطيب.'
              : 'No comments in this section yet. Be the first to share a benefit, opinion, or dua.'}
          </p>
        ) : (
          <div className="divide-y divide-emerald-500/15">
            {filteredComments.map((item) => {
              const catMeta = categoryMap.get(item.category);
              const displayAuthor =
                item.authorName.trim() || (isArabic ? 'زائر كريم' : 'Kind Visitor');
              const catLabel = catMeta
                ? isArabic
                  ? catMeta.labelAr
                  : catMeta.labelEn
                : item.category;

              return (
                <article key={item.id} className="py-3.5 first:pt-1 last:pb-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex flex-wrap items-center gap-1.5 text-xs ${
                        darkMode ? 'text-emerald-200/80' : 'text-slate-600'
                      }`}
                    >
                      <span
                        className={`font-bold ${
                          darkMode ? 'text-amber-300' : 'text-emerald-900'
                        }`}
                      >
                        {displayAuthor}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        {catLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time className="tabular-nums opacity-80">
                        {formatTimestamp(item.createdAtMs)}
                      </time>
                    </div>

                    {isDeveloper && (
                      <div className="shrink-0 flex items-center gap-1.5">
                        {confirmDeleteId === item.id ? (
                          <>
                            <button
                              type="button"
                              disabled={deletingId === item.id}
                              onClick={() => handleDelete(item.id)}
                              className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold transition disabled:opacity-50"
                            >
                              {deletingId === item.id
                                ? '...'
                                : isArabic
                                ? 'تأكيد الفسخ'
                                : 'Confirm'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className={`px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                                darkMode
                                  ? 'bg-emerald-950 text-emerald-200 hover:bg-emerald-800'
                                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                            >
                              {isArabic ? 'إلغاء' : 'Cancel'}
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(item.id)}
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold transition ${
                              darkMode
                                ? 'text-red-300 hover:bg-red-950/60'
                                : 'text-red-700 hover:bg-red-50'
                            }`}
                            aria-label={isArabic ? 'فسخ التعليق' : 'Delete comment'}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>{isArabic ? 'فسخ' : 'Delete'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  <p
                    className={`text-sm leading-relaxed whitespace-pre-wrap break-words ${
                      darkMode ? 'text-emerald-50' : 'text-slate-800'
                    }`}
                  >
                    {item.message}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {/* Discreet Developer Moderation Sign-In Footer */}
        <div className="pt-3 border-t border-emerald-500/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          {isDeveloper ? (
            <>
              <span className={darkMode ? 'text-emerald-300/80' : 'text-emerald-800/80'}>
                {isArabic
                  ? `مسجّل كـ المطور (${currentUser?.email})`
                  : `Signed in as developer (${currentUser?.email})`}
              </span>
              <button
                type="button"
                onClick={() => logoutUser()}
                className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-300 hover:underline"
              >
                <LogOut className="w-3 h-3" />
                <span>{isArabic ? 'خروج من وضع المطور' : 'Sign out'}</span>
              </button>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={authBusy}
                onClick={handleDeveloperSignIn}
                className={`inline-flex items-center gap-1 font-medium hover:underline ${
                  darkMode ? 'text-emerald-300/70' : 'text-slate-500'
                }`}
              >
                <LogIn className="w-3 h-3" />
                <span>
                  {authBusy
                    ? '...'
                    : isArabic
                    ? 'دخول المطور (لإدارة وفسخ التعليقات)'
                    : 'Developer Sign-In (Moderate Comments)'}
                </span>
              </button>
              {currentUser && !isDeveloper && (
                <span className="text-amber-600 dark:text-amber-400">
                  {isArabic
                    ? '· الحساب الحالي غير مخوّل بفسخ التعليقات'
                    : '· Current account is not authorized to delete comments'}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
