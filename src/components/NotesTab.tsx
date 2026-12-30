import React, { useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCircle2,
  Circle,
  Edit3,
  Link2,
  Plus,
  Sparkles,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import {
  AppSectionId,
  NoteRecord,
  SECTION_META_MAP,
  SYNCABLE_SECTIONS,
  analyzeNoteText,
  formatLocalDate,
  getReminderBadgeLabel,
  getReminderStatus,
  sortNotesForDisplay,
} from '../utils/smartNotes';

import { TranslationSet } from '../i18n/translations';

interface NotesTabProps {
  notes: NoteRecord[];
  isArabic: boolean;
  darkMode: boolean;
  ui?: TranslationSet['notesUi'];
  onAddNote: (content: string, linkedSections: AppSectionId[], reminderDate?: string) => NoteRecord;
  onToggleComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onUpdateNote: (
    id: string,
    updates: { content: string; linkedSections: AppSectionId[]; reminderDate?: string }
  ) => void;
  onNavigateSection: (section: AppSectionId) => void;
}

type FilterKey = 'all' | 'reminders' | 'completed' | Exclude<AppSectionId, 'dashboard'>;

export function NotesTab({
  notes,
  isArabic,
  darkMode,
  ui,
  onAddNote,
  onToggleComplete,
  onDeleteNote,
  onUpdateNote,
  onNavigateSection,
}: NotesTabProps) {
  const [draftText, setDraftText] = useState('');
  const [manualSections, setManualSections] = useState<AppSectionId[] | null>(null);
  const [manualDate, setManualDate] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [lastSaved, setLastSaved] = useState<NoteRecord | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [editDate, setEditDate] = useState('');
  const [alertNotice, setAlertNotice] = useState<string>('');

  const todayStr = formatLocalDate(new Date());

  const liveAnalysis = useMemo(() => analyzeNoteText(draftText), [draftText]);
  const activeSections = manualSections ?? liveAnalysis.linkedSections;
  const activeDate = manualDate !== null ? manualDate : liveAnalysis.reminderDate || '';

  const toggleSectionChip = (sectionId: AppSectionId) => {
    const current = [...activeSections];
    const exists = current.includes(sectionId);
    const next = exists ? current.filter((s) => s !== sectionId) : [...current, sectionId];
    setManualSections(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftText.trim()) return;
    const created = onAddNote(draftText, activeSections, activeDate || undefined);
    setLastSaved(created);
    setDraftText('');
    setManualSections(null);
    setManualDate(null);
  };

  const startEditing = (note: NoteRecord) => {
    setEditingId(note.id);
    setEditContent(note.content);
    setEditDate(note.reminderDate || '');
  };

  const saveEdit = (note: NoteRecord) => {
    if (!editContent.trim()) return;
    const analyzed = analyzeNoteText(editContent);
    const mergedSections =
      analyzed.linkedSections.length > 0 ? analyzed.linkedSections : note.linkedSections;
    onUpdateNote(note.id, {
      content: editContent.trim(),
      linkedSections: mergedSections,
      reminderDate: editDate || undefined,
    });
    setEditingId(null);
  };

  const requestNotificationPermission = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setAlertNotice(
        isArabic
          ? 'التنبيهات مفعّلة داخل التطبيق (عرض التذكيرات في الرئيسية وكل قسم مرتبط).'
          : 'In-app reminders are active on the Dashboard and inside each linked section.'
      );
      return;
    }
    try {
      const result = await Notification.requestPermission();
      if (result === 'granted') {
        setAlertNotice(
          isArabic
            ? 'تم تفعيل إشعارات التذكير بنجاح.'
            : 'Device reminder notifications enabled.'
        );
      } else {
        setAlertNotice(
          isArabic
            ? 'ستظهر التذكيرات داخل التطبيق في الرئيسية والأقسام المرتبطة.'
            : 'Reminders will remain visible inside the Dashboard and linked sections.'
        );
      }
    } catch {
      setAlertNotice(
        isArabic
          ? 'التذكيرات مفعّلة داخل تطبيق نظام المسلم.'
          : 'In-app reminders remain active inside MUSLIM OS (نظام المسلم).'
      );
    }
  };

  const filteredNotes = useMemo(() => {
    const sorted = sortNotesForDisplay(notes);
    return sorted.filter((n) => {
      if (filter === 'all') return true;
      if (filter === 'reminders') return !n.completed && Boolean(n.reminderDate);
      if (filter === 'completed') return n.completed;
      return n.linkedSections.includes(filter);
    });
  }, [notes, filter]);

  const activeReminderCount = notes.filter((n) => !n.completed && Boolean(n.reminderDate)).length;
  const dueTodayOrOverdue = notes.filter((n) => {
    if (n.completed || !n.reminderDate) return false;
    const st = getReminderStatus(n.reminderDate, todayStr);
    return st === 'today' || st === 'overdue';
  }).length;

  const suggestions = isArabic
    ? [
        'أريد صيام الخميس القادم',
        'قراءة سورة الكهف يوم الجمعة',
        'تذكير بصلاة الفجر وأذكار الصباح غداً',
        'حساب وإخراج الزكاة بعد 3 أيام',
      ]
    : [
        'I want to fast next Thursday',
        'Read Surah Al-Kahf on Friday',
        'Fajr prayer and morning adhkar tomorrow',
        'Calculate Zakat in 3 days',
      ];

  const cardSurface = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-200/80';
  const headingText = darkMode ? 'text-amber-100' : 'text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/75' : 'text-emerald-800/75';
  const inputSurface = darkMode
    ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
    : 'bg-emerald-50/60 border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45';

  const statusBadgeClass = (status: ReturnType<typeof getReminderStatus>) => {
    if (status === 'overdue') {
      return darkMode
        ? 'bg-red-500/20 text-red-300 border-red-500/40'
        : 'bg-red-50 text-red-700 border-red-200';
    }
    if (status === 'today') {
      return darkMode
        ? 'bg-amber-500/25 text-amber-200 border-amber-400/50'
        : 'bg-amber-100 text-amber-900 border-amber-300';
    }
    if (status === 'tomorrow') {
      return darkMode
        ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/40'
        : 'bg-emerald-100 text-emerald-900 border-emerald-300';
    }
    return darkMode
      ? 'bg-emerald-950/70 text-amber-300 border-emerald-700'
      : 'bg-emerald-50 text-emerald-800 border-emerald-200';
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Smart Composer Card */}
      <section className={`p-5 sm:p-6 rounded-2xl ${cardSurface} shadow-md space-y-4`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4 border-emerald-500/15">
          <div>
            <h2 className={`text-xl sm:text-2xl font-bold flex items-center gap-2 ${headingText}`}>
              <StickyNote className="w-6 h-6 text-amber-500" />
              <span>{ui?.title ?? (isArabic ? 'الملاحظات والتذكيرات الذكية' : 'Smart Notes & Reminders')}</span>
            </h2>
            <p className={`text-xs mt-1 ${mutedText}`}>
              {ui?.subtitle ??
                (isArabic
                  ? 'اكتب أي ملاحظة أو نية عبادة (مثل: صيام الخميس القادم) وسيتم ربطها تلقائياً بالقسم المناسب مع تذكير.'
                  : 'Write any note or worship intention (e.g., fast next Thursday) and it syncs automatically to the matching section with a reminder.')}
            </p>
          </div>
          <button
            type="button"
            onClick={requestNotificationPermission}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition self-start ${
              darkMode
                ? 'bg-emerald-950 border-emerald-700 text-amber-300 hover:bg-emerald-800'
                : 'bg-emerald-900 border-emerald-900 text-amber-200 hover:bg-emerald-800'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>{ui?.enableAlerts ?? (isArabic ? 'تفعيل التنبيهات' : 'Enable Alerts')}</span>
          </button>
        </div>

        {alertNotice && (
          <div
            className={`px-4 py-2.5 rounded-xl text-xs font-medium border flex items-center justify-between gap-2 ${
              darkMode
                ? 'bg-emerald-950/80 border-emerald-700 text-emerald-200'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            <span>{alertNotice}</span>
            <button
              type="button"
              onClick={() => setAlertNotice('')}
              aria-label={isArabic ? 'إغلاق التنبيه' : 'Dismiss alert message'}
              className="opacity-70 hover:opacity-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3">
          <div
            className={`p-3 rounded-xl border text-center ${
              darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/70 border-emerald-100'
            }`}
          >
            <p className="text-lg font-bold text-amber-500">{notes.length}</p>
            <p className={`text-[11px] font-medium ${mutedText}`}>
              {ui?.totalNotes ?? (isArabic ? 'إجمالي الملاحظات' : 'Total Notes')}
            </p>
          </div>
          <div
            className={`p-3 rounded-xl border text-center ${
              darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/70 border-emerald-100'
            }`}
          >
            <p className="text-lg font-bold text-emerald-500">{activeReminderCount}</p>
            <p className={`text-[11px] font-medium ${mutedText}`}>
              {ui?.activeReminders ?? (isArabic ? 'تذكيرات نشطة' : 'Active Reminders')}
            </p>
          </div>
          <div
            className={`p-3 rounded-xl border text-center ${
              darkMode ? 'bg-emerald-950/60 border-emerald-800' : 'bg-emerald-50/70 border-emerald-100'
            }`}
          >
            <p className={`text-lg font-bold ${dueTodayOrOverdue > 0 ? 'text-amber-500' : mutedText}`}>
              {dueTodayOrOverdue}
            </p>
            <p className={`text-[11px] font-medium ${mutedText}`}>
              {ui?.dueToday ?? (isArabic ? 'مستحقة اليوم' : 'Due Today')}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="smart-note-input" className={`block text-xs font-semibold ${headingText}`}>
            {ui?.writeLabel ?? (isArabic ? 'أضف ملاحظة جديدة' : 'Write a new note')}
          </label>
          <textarea
            id="smart-note-input"
            rows={3}
            value={draftText}
            onChange={(e) => {
              setDraftText(e.target.value);
              if (lastSaved) setLastSaved(null);
            }}
            placeholder={
              ui?.placeholder ??
              (isArabic
                ? 'مثال: أريد صيام الخميس القادم...'
                : 'Example: I want to fast next Thursday...')
            }
            className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 resize-none ${inputSurface}`}
          />

          {/* Starter suggestions */}
          <div className="flex flex-wrap gap-1.5">
            {suggestions.map((text) => (
              <button
                key={text}
                type="button"
                onClick={() => {
                  setDraftText(text);
                  setManualSections(null);
                  setManualDate(null);
                  setLastSaved(null);
                }}
                className={`text-[11px] px-2.5 py-1 rounded-full border transition ${
                  darkMode
                    ? 'bg-emerald-950/60 border-emerald-800 text-amber-200/90 hover:border-amber-500/60'
                    : 'bg-amber-50 border-amber-200 text-emerald-900 hover:bg-amber-100'
                }`}
              >
                + {text}
              </button>
            ))}
          </div>

          {/* Live Smart Sync Preview */}
          <div
            className={`p-3.5 rounded-xl border space-y-3 ${
              darkMode
                ? 'bg-emerald-950/70 border-emerald-800'
                : 'bg-emerald-50/60 border-emerald-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className={`text-xs font-semibold flex items-center gap-1.5 ${headingText}`}>
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>
                  {isArabic ? 'المزامنة التلقائية مع أقسام التطبيق:' : 'Auto-sync with app sections:'}
                </span>
              </div>
              {activeSections.length > 0 && (
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  {isArabic
                    ? `${activeSections.length} قسم مرتبط`
                    : `${activeSections.length} section${activeSections.length > 1 ? 's' : ''} linked`}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SYNCABLE_SECTIONS.map((sec) => {
                const selected = activeSections.includes(sec.id);
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => toggleSectionChip(sec.id)}
                    aria-pressed={selected}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition flex items-center gap-1 ${
                      selected
                        ? 'bg-amber-500 text-emerald-950 border-amber-500 font-bold shadow-sm'
                        : darkMode
                        ? 'bg-emerald-900/40 border-emerald-800 text-emerald-200/80 hover:border-amber-500/40'
                        : 'bg-white border-emerald-200 text-emerald-800 hover:border-amber-400'
                    }`}
                  >
                    <Link2 className="w-3 h-3" />
                    <span>{isArabic ? sec.shortAr : sec.shortEn}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-1">
              <label
                htmlFor="smart-note-date"
                className={`text-xs font-semibold flex items-center gap-1.5 shrink-0 ${headingText}`}
              >
                <Calendar className="w-3.5 h-3.5 text-amber-500" />
                <span>{isArabic ? 'تاريخ التذكير:' : 'Reminder date:'}</span>
              </label>
              <div className="flex items-center gap-2 flex-1">
                <input
                  id="smart-note-date"
                  type="date"
                  value={activeDate}
                  onChange={(e) => setManualDate(e.target.value)}
                  className={`px-3 py-1.5 rounded-lg border text-xs focus:outline-none focus:border-amber-500 ${inputSurface}`}
                />
                {activeDate && (
                  <button
                    type="button"
                    onClick={() => setManualDate('')}
                    className={`text-[11px] px-2 py-1 rounded border ${
                      darkMode
                        ? 'border-emerald-700 text-emerald-200 hover:bg-emerald-800'
                        : 'border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    {isArabic ? 'مسح التاريخ' : 'Clear'}
                  </button>
                )}
              </div>
              {activeDate && (
                <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                  {getReminderBadgeLabel(activeDate, isArabic, todayStr)}
                </span>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={!draftText.trim()}
            className="w-full py-3 rounded-xl bg-amber-500 text-emerald-950 font-bold text-sm hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition shadow flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>
              {ui?.saveButton ?? (isArabic ? 'حفظ ومزامنة الملاحظة' : 'Save & Sync Note')}
            </span>
          </button>
        </form>

        {/* Save confirmation with jump links */}
        {lastSaved && (
          <div
            className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
              darkMode
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-100'
                : 'bg-emerald-50 border-emerald-300 text-emerald-950'
            }`}
          >
            <div className="text-xs space-y-0.5">
              <p className="font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>
                  {lastSaved.linkedSections.length > 0
                    ? isArabic
                      ? `تم الحفظ والمزامنة مع: ${lastSaved.linkedSections
                          .map((s) => SECTION_META_MAP[s].shortAr)
                          .join('، ')}`
                      : `Saved & synced with: ${lastSaved.linkedSections
                          .map((s) => SECTION_META_MAP[s].shortEn)
                          .join(', ')}`
                    : isArabic
                    ? 'تم حفظ الملاحظة بنجاح.'
                    : 'Note saved successfully.'}
                </span>
              </p>
              {lastSaved.reminderDate && (
                <p className={mutedText}>
                  {isArabic ? 'تم ضبط التذكير ليوم: ' : 'Reminder scheduled for: '}
                  {getReminderBadgeLabel(lastSaved.reminderDate, isArabic, todayStr)}
                </p>
              )}
            </div>
            {lastSaved.linkedSections[0] && (
              <button
                type="button"
                onClick={() => onNavigateSection(lastSaved.linkedSections[0])}
                className="px-3 py-1.5 rounded-lg bg-emerald-900 text-amber-200 text-xs font-semibold hover:bg-emerald-800 transition shrink-0"
              >
                {isArabic
                  ? `عرض في ${SECTION_META_MAP[lastSaved.linkedSections[0]].shortAr}`
                  : `View in ${SECTION_META_MAP[lastSaved.linkedSections[0]].shortEn}`}
              </button>
            )}
          </div>
        )}
      </section>

      {/* Filter & Notes List */}
      <section className={`p-5 sm:p-6 rounded-2xl ${cardSurface} shadow-md space-y-4`}>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { id: 'all', label: ui?.allFilter ?? (isArabic ? 'الكل' : 'All') },
              { id: 'reminders', label: ui?.remindersFilter ?? (isArabic ? 'تذكيرات' : 'Reminders') },
              ...SYNCABLE_SECTIONS.map((s) => ({
                id: s.id,
                label: isArabic ? s.shortAr : s.shortEn,
              })),
              { id: 'completed', label: ui?.completedFilter ?? (isArabic ? 'مكتملة' : 'Completed') },
            ] as Array<{ id: FilterKey; label: string }>
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition border ${
                filter === f.id
                  ? 'bg-emerald-900 text-amber-300 border-emerald-900'
                  : darkMode
                  ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200 hover:border-amber-500/40'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {filteredNotes.length === 0 ? (
          <div
            className={`p-8 rounded-xl border border-dashed text-center space-y-2 ${
              darkMode
                ? 'border-emerald-800 text-emerald-200/70'
                : 'border-emerald-200 text-emerald-800/70'
            }`}
          >
            <StickyNote className="w-8 h-8 mx-auto opacity-50" />
            <p className="text-sm font-medium">
              {ui?.emptyTitle ?? (isArabic ? 'لا توجد ملاحظات في هذا التصنيف بعد.' : 'No notes in this view yet.')}
            </p>
            <p className="text-xs opacity-80">
              {isArabic
                ? 'جرّب كتابة: أريد صيام الخميس القادم'
                : 'Try writing: I want to fast next Thursday'}
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {filteredNotes.map((note) => {
              const status = note.completed ? 'none' : getReminderStatus(note.reminderDate, todayStr);
              const isEditing = editingId === note.id;

              return (
                <li
                  key={note.id}
                  className={`p-4 rounded-xl border transition space-y-2.5 ${
                    darkMode
                      ? 'bg-emerald-950/55 border-emerald-800'
                      : 'bg-emerald-50/40 border-emerald-200'
                  } ${note.completed ? 'opacity-70' : ''}`}
                >
                  {isEditing ? (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        aria-label={isArabic ? 'تعديل الملاحظة' : 'Edit note content'}
                        className={`w-full px-3 py-2 rounded-lg border text-sm ${inputSurface}`}
                      />
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="date"
                          value={editDate}
                          onChange={(e) => setEditDate(e.target.value)}
                          aria-label={isArabic ? 'تعديل تاريخ التذكير' : 'Edit reminder date'}
                          className={`px-2.5 py-1.5 rounded-lg border text-xs ${inputSurface}`}
                        />
                        <button
                          type="button"
                          onClick={() => saveEdit(note)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 text-emerald-950 text-xs font-bold hover:bg-amber-400"
                        >
                          {isArabic ? 'حفظ' : 'Save'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                            darkMode
                              ? 'border-emerald-700 text-emerald-200'
                              : 'border-emerald-300 text-emerald-900'
                          }`}
                        >
                          {isArabic ? 'إلغاء' : 'Cancel'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(note.id)}
                          aria-label={
                            note.completed
                              ? isArabic
                                ? `إعادة فتح "${note.content}"`
                                : `Mark "${note.content}" incomplete`
                              : isArabic
                              ? `إكمال "${note.content}"`
                              : `Mark "${note.content}" completed`
                          }
                          className="mt-0.5 shrink-0 text-amber-500 hover:text-amber-400"
                        >
                          {note.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-medium leading-relaxed break-words ${
                              note.completed
                                ? 'line-through text-gray-400'
                                : headingText
                            }`}
                          >
                            {note.content}
                          </p>
                          <div className="flex flex-wrap items-center gap-1.5 mt-2">
                            {note.reminderDate && !note.completed && (
                              <span
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border flex items-center gap-1 ${statusBadgeClass(
                                  status
                                )}`}
                              >
                                <Bell className="w-3 h-3" />
                                {getReminderBadgeLabel(note.reminderDate, isArabic, todayStr)}
                              </span>
                            )}
                            {note.linkedSections.map((secId) => (
                              <button
                                key={secId}
                                type="button"
                                onClick={() => onNavigateSection(secId)}
                                className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border transition flex items-center gap-1 ${
                                  darkMode
                                    ? 'bg-emerald-900 border-emerald-700 text-amber-300 hover:border-amber-400'
                                    : 'bg-white border-emerald-300 text-emerald-900 hover:border-amber-500'
                                }`}
                              >
                                <Link2 className="w-3 h-3" />
                                {isArabic
                                  ? SECTION_META_MAP[secId].shortAr
                                  : SECTION_META_MAP[secId].shortEn}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditing(note)}
                            aria-label={
                              isArabic ? `تعديل "${note.content}"` : `Edit "${note.content}"`
                            }
                            className={`p-1.5 rounded-lg transition ${
                              darkMode
                                ? 'text-emerald-200 hover:bg-emerald-800'
                                : 'text-emerald-800 hover:bg-emerald-100'
                            }`}
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteNote(note.id)}
                            aria-label={
                              isArabic ? `حذف "${note.content}"` : `Delete "${note.content}"`
                            }
                            className={`p-1.5 rounded-lg transition ${
                              darkMode
                                ? 'text-red-300 hover:bg-red-500/20'
                                : 'text-red-600 hover:bg-red-50'
                            }`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
