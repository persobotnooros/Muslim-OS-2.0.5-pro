// SPDX-License-Identifier: Apache-2.0
// Copyright 2026-2027 Elayba Nizar - Tunisia (MUSLIM OS / نظام المسلم)

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Clock,
  Lock,
  LogOut,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';

export const FOCUS_TIMER_STORAGE_KEY = 'muslim_os_focus_timer_v1';

const PRESET_MINUTES = [5, 10, 15, 25, 30, 45, 60, 90, 120];

export interface FocusSessionState {
  status: 'idle' | 'active' | 'exited' | 'completed';
  totalSeconds: number;
  remainingSeconds: number;
  savedTab: string;
  savedTabLabel: string;
  savedScrollY: number;
  focusTopic: string;
  distractionWarnings: number;
  isPaused: boolean;
  updatedAt: number;
}

const DEFAULT_SESSION: FocusSessionState = {
  status: 'idle',
  totalSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  savedTab: 'dashboard',
  savedTabLabel: '',
  savedScrollY: 0,
  focusTopic: '',
  distractionWarnings: 0,
  isPaused: false,
  updatedAt: Date.now(),
};

function loadSession(): FocusSessionState {
  try {
    const raw = localStorage.getItem(FOCUS_TIMER_STORAGE_KEY);
    if (!raw) return DEFAULT_SESSION;
    const parsed = JSON.parse(raw) as Partial<FocusSessionState>;
    const total = Math.max(300, Math.min(7200, Number(parsed.totalSeconds) || 25 * 60));
    const rem = Math.max(0, Math.min(total, Number(parsed.remainingSeconds) || total));
    // If browser was reloaded during an active session, restore it cleanly as 'exited' so the student explicitly resumes right where they stopped.
    const status =
      parsed.status === 'active'
        ? rem > 0
          ? 'exited'
          : 'completed'
        : parsed.status === 'exited' || parsed.status === 'completed'
        ? parsed.status
        : 'idle';
    return {
      status,
      totalSeconds: total,
      remainingSeconds: rem,
      savedTab: typeof parsed.savedTab === 'string' && parsed.savedTab ? parsed.savedTab : 'dashboard',
      savedTabLabel: typeof parsed.savedTabLabel === 'string' ? parsed.savedTabLabel : '',
      savedScrollY: Math.max(0, Number(parsed.savedScrollY) || 0),
      focusTopic: typeof parsed.focusTopic === 'string' ? parsed.focusTopic : '',
      distractionWarnings: Math.max(0, Number(parsed.distractionWarnings) || 0),
      isPaused: status === 'exited',
      updatedAt: Number(parsed.updatedAt) || Date.now(),
    };
  } catch {
    return DEFAULT_SESSION;
  }
}

function saveSession(session: FocusSessionState) {
  try {
    localStorage.setItem(FOCUS_TIMER_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // ignore storage quota errors
  }
}

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function formatDurationLabel(minutes: number, isArabic: boolean): string {
  if (!isArabic) {
    if (minutes < 60) return `${minutes} min`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m === 0 ? `${h} hr` : `${h} hr ${m} min`;
  }
  if (minutes < 60) return `${minutes} دقيقة`;
  if (minutes === 60) return 'ساعة واحدة (60 دقيقة)';
  if (minutes === 90) return 'ساعة ونصف (90 دقيقة)';
  if (minutes === 120) return 'ساعتان (120 دقيقة)';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} ساعة و ${m} دقيقة`;
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + idx * 0.18 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.18 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.18);
      osc.stop(ctx.currentTime + idx * 0.18 + 0.7);
    });
  } catch {
    // Web Audio may be blocked by browser policy
  }
}

async function tryEnterFullscreen() {
  try {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      await document.documentElement.requestFullscreen();
    }
  } catch {
    // Silently ignore if iframe or browser blocks fullscreen
  }
}

async function tryExitFullscreen() {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen();
    }
  } catch {
    // ignore
  }
}

interface FocusPomodoroGuardProps {
  currentTab: string;
  getTabLabel: (tabId: string) => string;
  onRestoreTab: (tabId: string) => void;
  isArabic: boolean;
  darkMode: boolean;
}

export default function FocusPomodoroGuard({
  currentTab,
  getTabLabel,
  onRestoreTab,
  isArabic,
  darkMode,
}: FocusPomodoroGuardProps) {
  const [session, setSession] = useState<FocusSessionState>(() => loadSession());
  const [selectedMinutes, setSelectedMinutes] = useState<number>(25);
  const [topicDraft, setTopicDraft] = useState<string>('');
  const [showSetupModal, setShowSetupModal] = useState<boolean>(false);
  const [showExitConfirm, setShowExitConfirm] = useState<boolean>(false);
  const [showBlockedNotice, setShowBlockedNotice] = useState<string | null>(null);
  const [showReturnAlert, setShowReturnAlert] = useState<boolean>(false);

  const lastTickRef = useRef<number>(Date.now());
  const sessionRef = useRef<FocusSessionState>(session);
  sessionRef.current = session;

  // Persist session changes
  useEffect(() => {
    saveSession(session);
  }, [session]);

  // Countdown tick with accurate wall-clock delta
  useEffect(() => {
    if (session.status !== 'active' || session.isPaused) return;
    lastTickRef.current = Date.now();

    const interval = window.setInterval(() => {
      const now = Date.now();
      const elapsedSec = Math.floor((now - lastTickRef.current) / 1000);
      if (elapsedSec <= 0) return;
      lastTickRef.current += elapsedSec * 1000;

      setSession((prev) => {
        if (prev.status !== 'active' || prev.isPaused) return prev;
        const nextRemaining = Math.max(0, prev.remainingSeconds - elapsedSec);
        if (nextRemaining === 0) {
          playGentleChime();
          void tryExitFullscreen();
          return {
            ...prev,
            status: 'completed',
            remainingSeconds: 0,
            isPaused: true,
            updatedAt: now,
          };
        }
        return {
          ...prev,
          remainingSeconds: nextRemaining,
          updatedAt: now,
        };
      });
    }, 500);

    return () => window.clearInterval(interval);
  }, [session.status, session.isPaused]);

  // Anti-distraction guards while active: intercept external links, detect tab/app switch, warn before unload
  useEffect(() => {
    if (session.status !== 'active') return;

    const handleClickCapture = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const rawHref = anchor.getAttribute('href') || '';
      const isExternal =
        anchor.target === '_blank' ||
        /^https?:\/\//i.test(rawHref) && !rawHref.startsWith(window.location.origin);
      if (isExternal) {
        e.preventDefault();
        e.stopPropagation();
        setSession((prev) => ({
          ...prev,
          distractionWarnings: prev.distractionWarnings + 1,
          updatedAt: Date.now(),
        }));
        setShowBlockedNotice(
          isArabic
            ? 'تم حظر فتح الرابط الخارجي أثناء وضعية منع التشتت. أكمل جلستك أو اختر الخروج الصريح أولاً.'
            : 'External links are blocked during Anti-Distraction Mode. Finish your session or exit explicitly first.'
        );
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        const current = sessionRef.current;
        if (current.status === 'active') {
          const updated: FocusSessionState = {
            ...current,
            savedTab: currentTab,
            savedTabLabel: getTabLabel(currentTab),
            savedScrollY: window.scrollY || 0,
            distractionWarnings: current.distractionWarnings + 1,
            updatedAt: Date.now(),
          };
          saveSession(updated);
          setSession(updated);
        }
      } else if (sessionRef.current.status === 'active') {
        setShowReturnAlert(true);
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const current = sessionRef.current;
      if (current.status === 'active' && current.remainingSeconds > 0) {
        saveSession({
          ...current,
          savedTab: currentTab,
          savedTabLabel: getTabLabel(currentTab),
          savedScrollY: window.scrollY || 0,
          updatedAt: Date.now(),
        });
        e.preventDefault();
        e.returnValue = '';
      }
    };

    document.addEventListener('click', handleClickCapture, true);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('click', handleClickCapture, true);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [session.status, currentTab, getTabLabel, isArabic]);

  // Auto-dismiss blocked link toast
  useEffect(() => {
    if (!showBlockedNotice) return;
    const t = window.setTimeout(() => setShowBlockedNotice(null), 4500);
    return () => window.clearTimeout(t);
  }, [showBlockedNotice]);

  const progressPct = useMemo(() => {
    if (session.totalSeconds <= 0) return 0;
    return Math.min(100, Math.max(0, ((session.totalSeconds - session.remainingSeconds) / session.totalSeconds) * 100));
  }, [session.totalSeconds, session.remainingSeconds]);

  const handleStartNewSession = useCallback(() => {
    const totalSeconds = selectedMinutes * 60;
    const newSession: FocusSessionState = {
      status: 'active',
      totalSeconds,
      remainingSeconds: totalSeconds,
      savedTab: currentTab,
      savedTabLabel: getTabLabel(currentTab),
      savedScrollY: window.scrollY || 0,
      focusTopic: topicDraft.trim(),
      distractionWarnings: 0,
      isPaused: false,
      updatedAt: Date.now(),
    };
    setSession(newSession);
    setShowSetupModal(false);
    setShowExitConfirm(false);
    setShowReturnAlert(false);
    void tryEnterFullscreen();
  }, [selectedMinutes, currentTab, getTabLabel, topicDraft]);

  const handleResumePreviousSession = useCallback(() => {
    const targetTab = session.savedTab || currentTab;
    const targetScrollY = session.savedScrollY || 0;
    setSession((prev) => ({
      ...prev,
      status: 'active',
      isPaused: false,
      updatedAt: Date.now(),
    }));
    setShowSetupModal(false);
    setShowExitConfirm(false);
    setShowReturnAlert(false);
    if (targetTab && targetTab !== currentTab) {
      onRestoreTab(targetTab);
    }
    window.setTimeout(() => {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }, 120);
    void tryEnterFullscreen();
  }, [session.savedTab, session.savedScrollY, currentTab, onRestoreTab]);

  const handleExplicitExit = useCallback(() => {
    const currentScrollY = window.scrollY || 0;
    setSession((prev) => ({
      ...prev,
      status: prev.remainingSeconds > 0 ? 'exited' : 'idle',
      savedTab: currentTab,
      savedTabLabel: getTabLabel(currentTab),
      savedScrollY: currentScrollY,
      isPaused: true,
      updatedAt: Date.now(),
    }));
    setShowExitConfirm(false);
    setShowReturnAlert(false);
    void tryExitFullscreen();
  }, [currentTab, getTabLabel]);

  const handleDiscardSession = useCallback(() => {
    setSession({
      ...DEFAULT_SESSION,
      updatedAt: Date.now(),
    });
    setShowExitConfirm(false);
    setShowSetupModal(false);
    void tryExitFullscreen();
  }, []);

  const togglePause = () => {
    setSession((prev) => ({
      ...prev,
      isPaused: !prev.isPaused,
      updatedAt: Date.now(),
    }));
  };

  const hasSavedExitedSession = session.status === 'exited' && session.remainingSeconds > 0;

  return (
    <>
      {/* ================= FIXED FLOATING BUTTON / ACTIVE HUD ================= */}
      {session.status !== 'active' ? (
        <button
          type="button"
          data-testid="anti-distraction-btn"
          onClick={() => setShowSetupModal(true)}
          className={`fixed bottom-4 start-4 z-40 group flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 shadow-2xl transition-transform hover:scale-[1.03] active:scale-[0.98] ${
            darkMode
              ? 'bg-[#120b1f]/95 border-rose-500/80 shadow-rose-950/60'
              : 'bg-[#1d1033]/95 border-rose-400 shadow-rose-900/35'
          } backdrop-blur-md`}
          aria-label={isArabic ? 'زر منع التشتت' : 'Anti-Distraction Focus Timer'}
        >
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-85" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
          </span>
          <span className="text-xs sm:text-sm font-extrabold tracking-wide text-rose-300 animate-pulse whitespace-nowrap">
            {isArabic ? 'زر منع التشتت' : 'Focus Lock Mode'}
          </span>
          {hasSavedExitedSession && (
            <span className="px-2 py-0.5 rounded-lg bg-amber-400 text-emerald-950 font-mono text-[11px] font-extrabold">
              {formatClock(session.remainingSeconds)}
            </span>
          )}
        </button>
      ) : (
        /* Active Focus Lock Bar (Fixed, Compact, Doesn't Alter Page Flow) */
        <div
          data-testid="anti-distraction-active-hud"
          className="fixed bottom-4 start-4 end-4 sm:end-auto z-50 max-w-md rounded-2xl border-2 border-rose-400/90 bg-[#140c24]/95 text-white shadow-2xl shadow-rose-950/60 backdrop-blur-md overflow-hidden"
        >
          {/* Progress Bar */}
          <div className="h-1.5 w-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-rose-400 to-fuchsia-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-300 shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg sm:text-xl font-extrabold text-amber-300 leading-none" dir="ltr">
                    {formatClock(session.remainingSeconds)}
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-500/25 text-rose-200 whitespace-nowrap">
                    {session.isPaused
                      ? isArabic
                        ? 'موقوف مؤقتاً'
                        : 'Paused'
                      : isArabic
                      ? 'تركيز نشط'
                      : 'Locked'}
                  </span>
                </div>
                <p className="text-[11px] text-rose-100/80 truncate mt-0.5">
                  {session.focusTopic
                    ? session.focusTopic
                    : session.savedTabLabel || (isArabic ? 'وضعية منع التشتت مفعّلة' : 'Anti-distraction active')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={togglePause}
                title={session.isPaused ? (isArabic ? 'استئناف' : 'Resume') : isArabic ? 'إيقاف مؤقت' : 'Pause'}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 transition"
              >
                {session.isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </button>
              <button
                type="button"
                data-testid="anti-distraction-exit-trigger"
                onClick={() => setShowExitConfirm(true)}
                className="px-2.5 py-2 rounded-xl bg-rose-500/25 hover:bg-rose-500/40 border border-rose-400/50 text-rose-100 text-xs font-bold flex items-center gap-1 transition whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isArabic ? 'خروج' : 'Exit'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Blocked External Link Notice Toast */}
      {showBlockedNotice && (
        <div className="fixed top-20 start-1/2 -translate-x-1/2 z-[70] w-[92%] max-w-md rounded-2xl border-2 border-rose-400 bg-[#1b0f2d]/95 text-rose-50 px-4 py-3 shadow-2xl flex items-start gap-2.5 text-xs sm:text-sm">
          <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed flex-1 font-semibold">{showBlockedNotice}</p>
          <button type="button" onClick={() => setShowBlockedNotice(null)} className="text-rose-300 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ================= SETUP / RESUME MODAL ================= */}
      {showSetupModal && (
        <div
          className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          data-testid="anti-distraction-modal"
        >
          <div
            className={`w-full max-w-lg rounded-3xl border shadow-2xl p-5 sm:p-6 space-y-5 max-h-[92vh] overflow-y-auto ${
              darkMode
                ? 'bg-[#04231c] border-emerald-700 text-amber-50'
                : 'bg-[#fdfbf7] border-emerald-200 text-emerald-950'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold">
                    {isArabic ? 'مؤقت بومودورو — وضعية منع التشتت' : 'Pomodoro Focus & Anti-Distraction'}
                  </h3>
                  <p className={`text-xs ${darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80'}`}>
                    {isArabic ? 'اختر مدة المراجعة من 5 دقائق إلى ساعتين' : 'Pick any study duration from 5 minutes to 2 hours'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowSetupModal(false)}
                aria-label={isArabic ? 'إغلاق' : 'Close'}
                className="p-2 rounded-xl hover:bg-emerald-500/15 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Resume Previous Exited Session Card */}
            {hasSavedExitedSession && (
              <div
                className={`p-4 rounded-2xl border-2 space-y-3 ${
                  darkMode
                    ? 'bg-amber-500/10 border-amber-400/70'
                    : 'bg-amber-50 border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-amber-500 flex items-center gap-1.5">
                    <RotateCcw className="w-4 h-4" />
                    {isArabic ? 'لديك جلسة تركيز غير مكتملة!' : 'Unfinished Focus Session Saved'}
                  </span>
                  <span className="font-mono text-base font-extrabold text-amber-400" dir="ltr">
                    {formatClock(session.remainingSeconds)}
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-amber-100/90' : 'text-emerald-950'}`}>
                  {isArabic
                    ? `المكان المحفوظ: ${session.savedTabLabel || session.savedTab}${session.focusTopic ? ` • «${session.focusTopic}»` : ''}`
                    : `Saved section: ${session.savedTabLabel || session.savedTab}${session.focusTopic ? ` • "${session.focusTopic}"` : ''}`}
                </p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    data-testid="anti-distraction-resume-btn"
                    onClick={handleResumePreviousSession}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isArabic ? 'العودة إلى بقية الوقت والمكان' : 'Resume Time & Place'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDiscardSession}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition ${
                      darkMode
                        ? 'border-emerald-700 text-emerald-200 hover:bg-emerald-900'
                        : 'border-emerald-300 text-emerald-900 hover:bg-emerald-100'
                    }`}
                  >
                    {isArabic ? 'إلغاء السابقة' : 'Discard'}
                  </button>
                </div>
              </div>
            )}

            {/* Duration Presets (5 min to 2 hours) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>{isArabic ? 'اختر مدة المراجعة المناسبة:' : 'Select Study Duration:'}</span>
                </label>
                <span className="text-sm font-extrabold text-amber-500">
                  {formatDurationLabel(selectedMinutes, isArabic)}
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {PRESET_MINUTES.map((mins) => {
                  const active = selectedMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      data-testid={`focus-preset-${mins}`}
                      onClick={() => setSelectedMinutes(mins)}
                      className={`py-2 px-2 rounded-xl border text-xs font-extrabold transition ${
                        active
                          ? 'bg-rose-500 text-white border-rose-400 shadow-sm'
                          : darkMode
                          ? 'bg-emerald-950/70 border-emerald-800 text-amber-100 hover:border-rose-400/50'
                          : 'bg-white border-emerald-200 text-emerald-950 hover:bg-rose-50'
                      }`}
                    >
                      {mins < 60
                        ? isArabic
                          ? `${mins} د`
                          : `${mins}m`
                        : mins === 60
                        ? isArabic
                          ? '1 ساعة'
                          : '1h'
                        : mins === 90
                        ? isArabic
                          ? '1.5 س'
                          : '1.5h'
                        : isArabic
                        ? 'ساعتان'
                        : '2h'}
                    </button>
                  );
                })}
              </div>

              <input
                type="range"
                min={5}
                max={120}
                step={5}
                value={selectedMinutes}
                onChange={(e) => setSelectedMinutes(Number(e.target.value))}
                aria-label={isArabic ? 'مدة المراجعة بالدقائق' : 'Duration in minutes'}
                className="w-full accent-rose-500 cursor-pointer mt-2"
              />
              <div className={`flex justify-between text-[11px] font-mono ${darkMode ? 'text-emerald-300/75' : 'text-emerald-800/75'}`}>
                <span>{isArabic ? '5 دقائق' : '5m'}</span>
                <span>{isArabic ? '60 دقيقة' : '60m'}</span>
                <span>{isArabic ? '120 دقيقة (ساعتان)' : '120m (2h)'}</span>
              </div>
            </div>

            {/* Optional Focus Topic */}
            <div>
              <label htmlFor="focus-topic-input" className="block text-xs font-bold mb-1.5">
                {isArabic ? 'موضوع المراجعة (اختياري):' : 'Study Goal (optional):'}
              </label>
              <input
                id="focus-topic-input"
                type="text"
                value={topicDraft}
                onChange={(e) => setTopicDraft(e.target.value)}
                placeholder={isArabic ? 'مثال: حفظ سورة الملك / مراجعة متن الآجرومية...' : 'e.g., Memorize Surah Al-Mulk / Review Nahw...'}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/40 ${
                  darkMode
                    ? 'bg-emerald-950/70 border-emerald-800 text-amber-50 placeholder:text-emerald-300/45'
                    : 'bg-white border-emerald-200 text-emerald-950'
                }`}
              />
            </div>

            {/* Honest Browser Scope Note */}
            <div className={`p-3 rounded-xl border text-[11px] leading-relaxed flex items-start gap-2 ${darkMode ? 'bg-emerald-950/60 border-emerald-800 text-emerald-200/85' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}`}>
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                {isArabic
                  ? 'تعمل وضعية منع التشتت عبر ملء الشاشة داخل المتصفح ومنع الروابط الخارجية والتنبيه عند تبديل التطبيق. عند الخروج الصريح يُحفظ الوقت المتبقي ومكانك الحالي لتعود إليهما مباشرة.'
                  : 'Focus mode uses fullscreen, blocks external links, and alerts on tab switches inside the browser. Exiting explicitly saves your exact remaining time and study location to resume anytime.'}
              </span>
            </div>

            <button
              type="button"
              data-testid="anti-distraction-start-btn"
              onClick={handleStartNewSession}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500 hover:brightness-110 text-white font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>
                {isArabic
                  ? `بدء وضعية منع التشتت (${formatDurationLabel(selectedMinutes, true)})`
                  : `Start Focus Mode (${formatDurationLabel(selectedMinutes, false)})`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ================= EXPLICIT EXIT CONFIRMATION ================= */}
      {showExitConfirm && (
        <div
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`w-full max-w-sm rounded-3xl border-2 border-rose-500/60 p-6 shadow-2xl space-y-4 text-center ${
              darkMode ? 'bg-[#120b1f] text-amber-50' : 'bg-white text-emerald-950'
            }`}
          >
            <div className="mx-auto w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-400/40 flex items-center justify-center text-rose-400">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold">
              {isArabic ? 'هل أنت متأكد من الخروج من وضعية منع التشتت؟' : 'Exit Anti-Distraction Mode?'}
            </h3>
            <p className={`text-xs leading-relaxed ${darkMode ? 'text-rose-100/80' : 'text-slate-600'}`}>
              {isArabic
                ? `تبقى لك ${formatClock(session.remainingSeconds)}. عند الخروج سيُحفظ الوقت المتبقي وهذا المكان لتعود إليهما فور تفعيل الوضعية مجدداً.`
                : `${formatClock(session.remainingSeconds)} left. Your remaining time and exact spot will be saved so you can resume anytime.`}
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
              >
                {isArabic ? 'لا، أريد البقاء والتركيز' : 'Stay Focused'}
              </button>
              <button
                type="button"
                data-testid="anti-distraction-confirm-exit"
                onClick={handleExplicitExit}
                className={`w-full py-2.5 rounded-xl border text-xs font-bold transition ${
                  darkMode
                    ? 'border-rose-500/50 text-rose-300 hover:bg-rose-500/20'
                    : 'border-rose-300 text-rose-700 hover:bg-rose-50'
                }`}
              >
                {isArabic ? 'نعم، خروج وحفظ الوقت والمكان' : 'Yes, Exit & Save Progress'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= RETURN-FROM-ANOTHER-APP ALERT ================= */}
      {showReturnAlert && session.status === 'active' && (
        <div className="fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className={`w-full max-w-sm rounded-3xl border-2 border-amber-400 p-6 shadow-2xl space-y-4 text-center ${
              darkMode ? 'bg-[#04231c] text-amber-50' : 'bg-white text-emerald-950'
            }`}
          >
            <ShieldAlert className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-lg font-extrabold">
              {isArabic ? 'عد إلى تركيزك!' : 'Welcome Back — Stay Focused!'}
            </h3>
            <p className={`text-xs leading-relaxed ${darkMode ? 'text-emerald-200/85' : 'text-emerald-900'}`}>
              {isArabic
                ? `رُصد مغادرة الصفحة أثناء وضعية منع التشتت (${session.distractionWarnings} مرة). المتبقي من الوقت: ${formatClock(session.remainingSeconds)}.`
                : `Tab switch detected (${session.distractionWarnings} time${session.distractionWarnings === 1 ? '' : 's'}). Time left: ${formatClock(session.remainingSeconds)}.`}
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowReturnAlert(false);
                  void tryEnterFullscreen();
                }}
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 font-extrabold text-sm transition"
              >
                {isArabic ? 'متابعة المراجعة الآن' : 'Continue Studying'}
              </button>
              <button
                type="button"
                onClick={handleExplicitExit}
                className="w-full py-2 rounded-xl border border-rose-400/50 text-rose-400 text-xs font-bold hover:bg-rose-500/15 transition"
              >
                {isArabic ? 'خروج صريح وحفظ الوقت' : 'Explicitly Exit & Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= SESSION COMPLETED LUXURIOUS BLESSING ================= */}
      {session.status === 'completed' && (
        <div
          data-testid="anti-distraction-completed-overlay"
          onClick={handleDiscardSession}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] bg-[#021712]/80 backdrop-blur-md flex items-center justify-center p-6 cursor-pointer select-none"
        >
          <div className="relative w-full max-w-xl rounded-[2rem] border border-amber-400/55 bg-gradient-to-b from-[#06382b]/95 via-[#04241c]/95 to-[#021712]/95 px-8 py-12 sm:px-12 sm:py-16 shadow-[0_0_80px_rgba(245,158,11,0.22)] text-center overflow-hidden">
            {/* Inner ornamental double frame */}
            <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-amber-300/25" />

            {/* Soft golden halo behind calligraphy */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-amber-400/12 blur-3xl" />

            <div className="relative space-y-6">
              {/* Ornamental top flourish */}
              <div className="flex items-center justify-center gap-3 text-amber-400/80">
                <span className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400/70" />
                <span className="w-2 h-2 rotate-45 bg-amber-400" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400/70" />
              </div>

              <p
                className="font-arabic text-3xl sm:text-5xl font-bold leading-[1.7] tracking-normal text-amber-200 drop-shadow-[0_2px_18px_rgba(251,191,36,0.4)]"
                dir="rtl"
              >
                جَزَاكَ اللَّهُ خَيْرًا
                <br />
                وَبَارَكَ فِي عَمَلِكَ
              </p>

              {/* Ornamental bottom flourish */}
              <div className="flex items-center justify-center gap-3 text-amber-400/80">
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-amber-400/60" />
                <span className="w-1.5 h-1.5 rotate-45 border border-amber-300" />
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-amber-400/60" />
              </div>

              <p className="font-arabic text-base sm:text-lg text-emerald-100/90 leading-relaxed">
                {isArabic
                  ? `أتممتَ ${formatDurationLabel(Math.round(session.totalSeconds / 60), true)} من المراجعة بتركيز`
                  : `You completed ${formatDurationLabel(Math.round(session.totalSeconds / 60), false)} of focused study — May Allah bless your work`}
              </p>

              <p className="text-[11px] font-medium text-amber-300/65 pt-2">
                {isArabic ? 'انقر في أي مكان على الشاشة لإخفاء الرسالة' : 'Click anywhere on the screen to dismiss'}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
