import React, { useState } from 'react';
import { Bell, CheckCircle2, Circle, Plus, StickyNote, Trash2 } from 'lucide-react';
import {
  AppSectionId,
  NoteRecord,
  SECTION_META_MAP,
  formatLocalDate,
  getNotesForSection,
  getReminderBadgeLabel,
  getReminderStatus,
} from '../utils/smartNotes';

interface SyncedSectionNotesProps {
  sectionId: AppSectionId;
  notes: NoteRecord[];
  isArabic: boolean;
  darkMode: boolean;
  allNotesLabel?: string;
  addLabel?: string;
  onToggleComplete: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onQuickAdd: (content: string, contextSection?: Exclude<AppSectionId, 'dashboard'>) => void;
  onOpenNotesTab: () => void;
  onNavigateSection?: (section: AppSectionId) => void;
  allowQuickAdd?: boolean;
}

export function SyncedSectionNotes({
  sectionId,
  notes,
  isArabic,
  darkMode,
  allNotesLabel,
  addLabel,
  onToggleComplete,
  onDeleteNote,
  onQuickAdd,
  onOpenNotesTab,
  onNavigateSection,
  allowQuickAdd = true,
}: SyncedSectionNotesProps) {
  const [quickText, setQuickText] = useState('');
  const sectionNotes = getNotesForSection(notes, sectionId);
  const meta = SECTION_META_MAP[sectionId];
  const todayStr = formatLocalDate(new Date());

  // On Dashboard, hide completely if there are no active reminders yet so it stays uncluttered
  if (sectionId === 'dashboard' && sectionNotes.length === 0) {
    return null;
  }

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickText.trim()) return;
    onQuickAdd(
      quickText.trim(),
      sectionId === 'dashboard' ? undefined : sectionId
    );
    setQuickText('');
  };

  const cardSurface = darkMode
    ? 'bg-emerald-900/60 border border-amber-500/30'
    : 'bg-amber-50/60 border border-amber-300/70';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';
  const mutedText = darkMode ? 'text-emerald-200/75' : 'text-emerald-800/80';

  const statusPill = (status: ReturnType<typeof getReminderStatus>) => {
    if (status === 'overdue') {
      return darkMode
        ? 'bg-red-500/20 text-red-300 border-red-500/40'
        : 'bg-red-100 text-red-800 border-red-200';
    }
    if (status === 'today') {
      return darkMode
        ? 'bg-amber-500/30 text-amber-200 border-amber-400/50'
        : 'bg-amber-200 text-amber-950 border-amber-400';
    }
    return darkMode
      ? 'bg-emerald-950/80 text-amber-300 border-emerald-700'
      : 'bg-white text-emerald-900 border-emerald-300';
  };

  return (
    <section
      data-testid={`synced-notes-${sectionId}`}
      className={`p-4 sm:p-5 rounded-2xl ${cardSurface} shadow-sm space-y-3`}
    >
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <h3 className={`text-sm sm:text-base font-bold flex items-center gap-2 ${headingText}`}>
          <Bell className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{isArabic ? meta.syncTitleAr : meta.syncTitleEn}</span>
          {sectionNotes.length > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500 text-emerald-950 font-bold">
              {sectionNotes.filter((n) => !n.completed).length}
            </span>
          )}
        </h3>
        <button
          type="button"
          onClick={onOpenNotesTab}
          className={`text-xs font-semibold flex items-center gap-1 transition ${
            darkMode ? 'text-amber-300 hover:text-amber-200' : 'text-emerald-900 hover:text-amber-700'
          }`}
        >
          <StickyNote className="w-3.5 h-3.5" />
          <span>{allNotesLabel ?? (isArabic ? 'فتح كل الملاحظات' : 'All Notes')}</span>
        </button>
      </div>

      {sectionNotes.length === 0 ? (
        <p className={`text-xs ${mutedText}`}>
          {sectionId === 'fasting'
            ? isArabic
              ? 'أي ملاحظة عن الصيام (مثل: أريد صيام الخميس القادم) ستظهر هنا تلقائياً مع تذكير.'
              : 'Any note about fasting (e.g., "I want to fast next Thursday") syncs here automatically with a reminder.'
            : isArabic
            ? 'الملاحظات المرتبطة بهذا القسم ستظهر هنا تلقائياً.'
            : 'Notes linked to this section will appear here automatically.'}
        </p>
      ) : (
        <ul className="space-y-2">
          {sectionNotes.map((note) => {
            const status = note.completed ? 'none' : getReminderStatus(note.reminderDate, todayStr);
            return (
              <li
                key={note.id}
                className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                  darkMode
                    ? 'bg-emerald-950/70 border-emerald-800'
                    : 'bg-white border-emerald-200'
                } ${note.completed ? 'opacity-65' : ''}`}
              >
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
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-xs sm:text-sm font-medium break-words ${
                      note.completed ? 'line-through text-gray-400' : headingText
                    }`}
                  >
                    {note.content}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    {note.reminderDate && !note.completed && (
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${statusPill(
                          status
                        )}`}
                      >
                        {getReminderBadgeLabel(note.reminderDate, isArabic, todayStr)}
                      </span>
                    )}
                    {sectionId === 'dashboard' &&
                      onNavigateSection &&
                      note.linkedSections.map((linked) => (
                        <button
                          key={linked}
                          type="button"
                          onClick={() => onNavigateSection(linked)}
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border transition ${
                            darkMode
                              ? 'bg-emerald-900 border-emerald-700 text-amber-300 hover:border-amber-400'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:border-amber-500'
                          }`}
                        >
                          {isArabic
                            ? SECTION_META_MAP[linked].shortAr
                            : SECTION_META_MAP[linked].shortEn}
                        </button>
                      ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  aria-label={isArabic ? `حذف "${note.content}"` : `Delete "${note.content}"`}
                  className={`p-1 rounded-lg shrink-0 transition ${
                    darkMode
                      ? 'text-red-300 hover:bg-red-500/20'
                      : 'text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {allowQuickAdd && sectionId !== 'dashboard' && (
        <form onSubmit={handleQuickSubmit} className="flex gap-2 pt-1">
          <input
            type="text"
            value={quickText}
            onChange={(e) => setQuickText(e.target.value)}
            aria-label={
              isArabic
                ? `إضافة ملاحظة سريعة في ${meta.shortAr}`
                : `Quick add note to ${meta.shortEn}`
            }
            placeholder={
              sectionId === 'fasting'
                ? isArabic
                  ? 'أضف تذكير صيام (مثال: صيام الخميس القادم)...'
                  : 'Add fasting reminder (e.g. Fast next Thursday)...'
                : isArabic
                ? `إضافة ملاحظة في ${meta.shortAr}...`
                : `Quick note for ${meta.shortEn}...`
            }
            className={`flex-1 min-w-0 px-3 py-2 rounded-xl border text-xs focus:outline-none focus:border-amber-500 ${
              darkMode
                ? 'bg-emerald-950 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                : 'bg-white border-emerald-200 text-emerald-950 placeholder:text-emerald-800/45'
            }`}
          />
          <button
            type="submit"
            disabled={!quickText.trim()}
            className="px-3 py-2 rounded-xl bg-amber-500 text-emerald-950 font-bold text-xs hover:bg-amber-400 disabled:opacity-50 transition flex items-center gap-1 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{addLabel ?? (isArabic ? 'إضافة' : 'Add')}</span>
          </button>
        </form>
      )}
    </section>
  );
}
