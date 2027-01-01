import React, { useEffect, useRef, useState } from 'react';
import { Mic, Play, Square, Trash2, Download, Volume2, AlertCircle } from 'lucide-react';
import { recordRealDownload } from '../utils/appStatsService';

interface RecitationRecorderProps {
  isArabic: boolean;
  darkMode: boolean;
  titleAr?: string;
  titleEn?: string;
  referenceAudioUrl?: string;
  referenceLabelAr?: string;
  referenceLabelEn?: string;
  compact?: boolean;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function RecitationRecorder({
  isArabic,
  darkMode,
  titleAr = 'مسجّل التلاوة الذاتي والمقارنة الصوتية',
  titleEn = 'Self-Recitation Voice Recorder',
  referenceAudioUrl,
  referenceLabelAr = 'تشغيل القارئ للمقارنة',
  referenceLabelEn = 'Play Reference Reciter',
  compact = false,
}: RecitationRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const userAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    };
  }, [recordedUrl]);

  useEffect(() => {
    if (userAudioRef.current) {
      userAudioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, recordedUrl]);

  const startRecording = async () => {
    setErrorMsg(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg(
        isArabic
          ? 'متصفحك لا يدعم تسجيل الصوت مباشرةً. جرّب فتح التطبيق في متصفح حديث مع السماح بالميكروفون.'
          : 'Your browser does not support audio recording via MediaRecorder.'
      );
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        if (recordedUrl) URL.revokeObjectURL(recordedUrl);
        const url = URL.createObjectURL(blob);
        setRecordedUrl(url);
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };

      recorder.start();
      setIsRecording(true);
      setElapsedSec(0);
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } catch {
      setErrorMsg(
        isArabic
          ? 'تعذّر الوصول إلى الميكروفون. يرجى السماح بصلاحية الميكروفون في المتصفح للمحاولة مرة أخرى.'
          : 'Microphone access denied or unavailable. Please grant permission and try again.'
      );
    }
  };

  const stopRecording = () => {
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const clearRecording = () => {
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }
    setElapsedSec(0);
    setErrorMsg(null);
  };

  const cardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800'
    : 'bg-emerald-50/70 border border-emerald-200';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';

  return (
    <div
      data-testid="recitation-recorder"
      className={`rounded-2xl ${compact ? 'p-3.5' : 'p-4 sm:p-5'} ${cardBg} space-y-3`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              isRecording
                ? 'bg-red-500/20 text-red-500 animate-pulse'
                : 'bg-amber-500/20 text-amber-500'
            }`}
          >
            <Mic className="w-4 h-4" />
          </span>
          <div>
            <h4 className="text-xs sm:text-sm font-bold">
              {isArabic ? titleAr : titleEn}
            </h4>
            {!compact && (
              <p className={`text-[11px] ${mutedText}`}>
                {isArabic
                  ? 'سجّل قراءتك محلياً دون رفع أي ملف للخادم، ثم قارنها بتلاوة متقنة لضبط المدود والغنن والمخارج.'
                  : 'Recorded locally in your browser — never uploaded. Replay side-by-side to check Madd, Ghunnah, and exits.'}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!isRecording ? (
            <button
              type="button"
              onClick={startRecording}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>{isArabic ? 'ابدأ التسجيل' : 'Record'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>
                {isArabic ? `إيقاف (${formatSeconds(elapsedSec)})` : `Stop (${formatSeconds(elapsedSec)})`}
              </span>
            </button>
          )}
        </div>
      </div>

      {errorMsg && (
        <div
          className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
            darkMode
              ? 'bg-red-950/50 border-red-500/40 text-red-200'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {recordedUrl && (
        <div className="space-y-2.5 pt-2 border-t border-emerald-500/20">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-amber-500 inline-flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5" />
              {isArabic
                ? `تسجيلك الصوتي (${formatSeconds(elapsedSec)})`
                : `Your Recording (${formatSeconds(elapsedSec)})`}
            </span>
            <div className="flex items-center gap-1.5">
              {[0.75, 1, 1.25].map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setPlaybackRate(spd)}
                  className={`px-2 py-0.5 rounded-lg text-[11px] font-bold border transition ${
                    playbackRate === spd
                      ? 'bg-amber-500 text-emerald-950 border-amber-400'
                      : darkMode
                      ? 'bg-emerald-900 border-emerald-700 text-emerald-200'
                      : 'bg-white border-emerald-200 text-emerald-900'
                  }`}
                >
                  {spd}x
                </button>
              ))}
              <a
                href={recordedUrl}
                download="my-recitation.webm"
                onClick={() => void recordRealDownload()}
                className={`p-1.5 rounded-lg border transition ${
                  darkMode
                    ? 'bg-emerald-900 border-emerald-700 text-amber-300 hover:border-amber-400'
                    : 'bg-white border-emerald-200 text-emerald-900 hover:bg-emerald-100'
                }`}
                aria-label={isArabic ? 'حفظ التسجيل' : 'Download recording'}
                title={isArabic ? 'حفظ التسجيل' : 'Download recording'}
              >
                <Download className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={clearRecording}
                className={`p-1.5 rounded-lg border transition ${
                  darkMode
                    ? 'bg-emerald-900 border-red-800/70 text-red-300 hover:bg-red-950'
                    : 'bg-white border-red-200 text-red-600 hover:bg-red-50'
                }`}
                aria-label={isArabic ? 'حذف التسجيل' : 'Delete recording'}
                title={isArabic ? 'حذف التسجيل' : 'Delete recording'}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <audio ref={userAudioRef} src={recordedUrl} controls className="w-full h-9" />
        </div>
      )}

      {referenceAudioUrl && (
        <div className="space-y-1.5 pt-2 border-t border-emerald-500/20">
          <p className={`text-xs font-bold inline-flex items-center gap-1.5 ${mutedText}`}>
            <Volume2 className="w-3.5 h-3.5 text-amber-500" />
            <span>{isArabic ? referenceLabelAr : referenceLabelEn}</span>
          </p>
          <audio src={referenceAudioUrl} controls className="w-full h-9" preload="none" />
        </div>
      )}
    </div>
  );
}
