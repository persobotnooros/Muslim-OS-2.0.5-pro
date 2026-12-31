import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpenCheck,
  Brain,
  CalendarCheck2,
  CheckCircle2,
  Circle,
  Copy,
  Check,
  Flame,
  HelpCircle,
  NotebookPen,
  Pause,
  Pin,
  Play,
  Plus,
  RotateCcw,
  Search,
  Timer,
  Trash2,
  GraduationCap,
} from 'lucide-react';
import {
  FAWAID_CATEGORIES,
  INITIAL_FLASHCARDS,
  addDaysIso,
  getTodayIso,
  scheduleNextReview,
  type FawaidCategory,
  type FawaidNote,
  type FlashcardItem,
} from '../data/studyToolkitData';
import { TAJWEED_QUIZ_QUESTIONS } from '../data/tajweedData';
import { MUTUN_QUIZ_QUESTIONS } from '../data/mutunData';
import { NAHW_QUIZ_QUESTIONS } from '../data/nahwData';

interface StudyToolkitTabProps {
  isArabic: boolean;
  darkMode: boolean;
}

type ToolkitView = 'wird' | 'flashcards' | 'fawaid' | 'timer' | 'quiz';

const STORAGE_WIRD = 'muslim_os_wird_tracker_v1';
const STORAGE_CARDS = 'muslim_os_flashcards_v1';
const STORAGE_FAWAID = 'muslim_os_fawaid_v1';
const STORAGE_TIMER_LOGS = 'muslim_os_study_timer_logs_v1';
const STORAGE_QUIZ_BEST = 'muslim_os_quiz_best_v1';

interface WirdDayLog {
  newDone: boolean;
  nearDone: boolean;
  farDone: boolean;
  note?: string;
}

interface WirdState {
  newTarget: string;
  nearTarget: string;
  farTarget: string;
  days: Record<string, WirdDayLog>;
}

interface QuizQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

const AQIDAH_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'aq-q1',
    questionAr: 'ما هو القسم من التوحيد الذي كان يقرّ به مشركو قريش ولم يُدخلهم في الإسلام؟',
    questionEn: 'Which category of Tawheed did pre-Islamic Arabs affirm without entering Islam?',
    optionsAr: ['توحيد الألوهية', 'توحيد الربوبية', 'توحيد الأسماء والصفات', 'الإخلاص التام'],
    optionsEn: ['Uluhiyyah', 'Rububiyyah (Lordship)', 'Asma wa Sifat', 'Complete Sincerity'],
    correctIndex: 1,
    explanationAr: 'أقرّوا بأن الله الخالق الرازق المدبر (توحيد الربوبية)، ولكنهم أشركوا في توحيد العبادة والألوهية.',
    explanationEn: 'They affirmed Allah as Creator, yet directed worship to intermediaries.',
  },
  {
    id: 'aq-q2',
    questionAr: 'أيُّ آيةٍ تُعدّ القاعدة الجامعة في الأسماء والصفات (تنزيه مع إثبات)؟',
    questionEn: 'Which verse is the foundational anchor uniting transcendence and affirmation?',
    optionsAr: ['سورة الشورى: 11', 'سورة الكوثر: 1', 'سورة النصر: 1', 'سورة العصر: 1'],
    optionsEn: ['Ash-Shura: 11', 'Al-Kawthar: 1', 'An-Nasr: 1', 'Al-Asr: 1'],
    correctIndex: 0,
    explanationAr: 'قوله تعالى: ﴿لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ﴾ [الشورى: 11].',
    explanationEn: '“There is nothing like unto Him, and He is the Hearing, the Seeing.” (Ash-Shura: 11).',
  },
  {
    id: 'aq-q3',
    questionAr: 'ما هي مراتب الإيمان بالقدر الأربع بالترتيب الصحيح؟',
    questionEn: 'What are the four levels of Divine Decree (Qadar)?',
    optionsAr: [
      'العلم، الكتابة، المشيئة، الخلق',
      'الرجاء، الخوف، التوكل، الصبر',
      'النطق، الإقرار، التصديق، الإمساك',
      'السؤال، الإجابة، العقل، التكليف',
    ],
    optionsEn: [
      'Knowledge, Writing, Will, Creation',
      'Hope, Fear, Trust, Patience',
      'Speech, Belief, Restraint, Action',
      'Question, Answer, Reason, Duty',
    ],
    correctIndex: 0,
    explanationAr: 'لا يتم الإيمان بالقدر إلا بالإيمان بعلم الله السابق، والكتابة، والمشيئة النافذة، والخلق.',
    explanationEn: 'Sound belief encompasses eternal knowledge, writing, will, and creation.',
  },
];

const ZAKAT_MAWARITH_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'zm-q1',
    questionAr: 'كم نصاب الذهب الواجب فيه الزكاة وما المقدار الواجب إخراجه؟',
    questionEn: 'What is the Nisab and rate for gold Zakat?',
    optionsAr: [
      '20 مثقالاً (≈85 جم) وربع العُشر (2.5%)',
      '50 مثقالاً و5%',
      '100 جرام والعُشر (10%)',
      '10 مثاقيل ونصف العُشر (5%)',
    ],
    optionsEn: ['20 mithqals (~85g) at 2.5%', '50 mithqals at 5%', '100g at 10%', '10 mithqals at 5%'],
    correctIndex: 0,
    explanationAr: 'نصاب الذهب عشرون ديناراً/مثقالاً (≈85 جم) والمقدار الواجب فيه ربع العشر (2.5%) بعد حولان الحول.',
    explanationEn: 'Gold reaches Nisab at 20 mithqals (~85g), taxed at 2.5% after one lunar year.',
  },
  {
    id: 'zm-q2',
    questionAr: 'من هو الوارث الذي له «الثمن» (1/8) في كتاب الله؟',
    questionEn: 'Who receives the one-eighth (1/8) fixed share in the Quran?',
    optionsAr: [
      'الزوجة عند وجود الفرع الوارث',
      'الزوج عند وجود الفرع الوارث',
      'الأم عند عدم الفرع الوارث',
      'الأخت الشقيقة المنفردة',
    ],
    optionsEn: [
      'Wife when deceased has descendants',
      'Husband when deceased has descendants',
      'Mother with no descendants',
      'Single full sister',
    ],
    correctIndex: 0,
    explanationAr: 'قال تعالى في سورة النساء (12): ﴿فَإِن كَانَ لَكُمْ وَلَدٌ فَلَهُنَّ الثُّمُنُ مِمَّا تَرَكْتُم﴾.',
    explanationEn: 'Surah An-Nisa: 12 grants the wife (or wives) 1/8 when there are surviving children.',
  },
];

function getLast7Days(): string[] {
  const today = getTodayIso();
  const list: string[] = [];
  for (let i = 6; i >= 0; i--) {
    list.push(addDaysIso(today, -i));
  }
  return list;
}

export default function StudyToolkitTab({ isArabic, darkMode }: StudyToolkitTabProps) {
  const [view, setView] = useState<ToolkitView>('wird');

  const cardBg = darkMode
    ? 'bg-emerald-900/60 border border-emerald-800'
    : 'bg-white border border-emerald-100';
  const innerCardBg = darkMode
    ? 'bg-emerald-950/75 border border-emerald-800/80'
    : 'bg-emerald-50/70 border border-emerald-200/80';
  const mutedText = darkMode ? 'text-emerald-200/80' : 'text-emerald-800/80';
  const headingText = darkMode ? 'text-amber-200' : 'text-emerald-950';

  const todayIso = getTodayIso();
  const last7Days = useMemo(() => getLast7Days(), []);

  // ===================== 1. WIRD TRACKER =====================
  const [wird, setWird] = useState<WirdState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_WIRD);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return {
      newTarget: isArabic ? 'نصف صفحة / 5 أبيات' : 'Half page / 5 verses',
      nearTarget: isArabic ? 'آخر صفحتين / 15 بيتاً' : 'Last 2 pages / 15 verses',
      farTarget: isArabic ? 'نصف جزء / باب سابق' : 'Half Juz / prior chapter',
      days: {},
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WIRD, JSON.stringify(wird));
    } catch {
      // ignore
    }
  }, [wird]);

  const todayWird: WirdDayLog = wird.days[todayIso] || {
    newDone: false,
    nearDone: false,
    farDone: false,
  };

  const toggleWirdItem = (field: 'newDone' | 'nearDone' | 'farDone') => {
    setWird((prev) => {
      const cur = prev.days[todayIso] || { newDone: false, nearDone: false, farDone: false };
      return {
        ...prev,
        days: { ...prev.days, [todayIso]: { ...cur, [field]: !cur[field] } },
      };
    });
  };

  const wirdStreak = useMemo(() => {
    let streak = 0;
    for (let i = 0; i < 60; i++) {
      const day = addDaysIso(todayIso, -i);
      const log = wird.days[day];
      if (log && (log.newDone || log.nearDone || log.farDone)) {
        streak += 1;
      } else if (i > 0) {
        break;
      }
    }
    return streak;
  }, [wird.days, todayIso]);

  // ===================== 2. SPACED REPETITION FLASHCARDS =====================
  const [cards, setCards] = useState<FlashcardItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_CARDS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_FLASHCARDS;
  });
  const [cardFilter, setCardFilter] = useState<'all' | FawaidCategory>('all');
  const [showBack, setShowBack] = useState(false);
  const [addingCard, setAddingCard] = useState(false);
  const [newCardFront, setNewCardFront] = useState('');
  const [newCardBack, setNewCardBack] = useState('');
  const [newCardSource, setNewCardSource] = useState('');
  const [newCardCat, setNewCardCat] = useState<FawaidCategory>('aqidah');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CARDS, JSON.stringify(cards));
    } catch {
      // ignore
    }
  }, [cards]);

  const dueCards = useMemo(() => {
    return cards.filter(
      (c) =>
        (cardFilter === 'all' || c.category === cardFilter) &&
        c.dueDate <= todayIso
    );
  }, [cards, cardFilter, todayIso]);

  const activeCard = dueCards[0] || null;

  const rateCard = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!activeCard) return;
    setCards((prev) =>
      prev.map((c) => (c.id === activeCard.id ? scheduleNextReview(c, rating, todayIso) : c))
    );
    setShowBack(false);
  };

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCardFront.trim() || !newCardBack.trim()) return;
    const item: FlashcardItem = {
      id: `fc-custom-${Date.now()}`,
      category: newCardCat,
      frontAr: newCardFront.trim(),
      frontEn: newCardFront.trim(),
      backAr: newCardBack.trim(),
      backEn: newCardBack.trim(),
      sourceAr: newCardSource.trim() || (isArabic ? 'بطاقة شخصية' : 'Custom card'),
      intervalDays: 0,
      ease: 2.5,
      reps: 0,
      dueDate: todayIso,
    };
    setCards((prev) => [item, ...prev]);
    setNewCardFront('');
    setNewCardBack('');
    setNewCardSource('');
    setAddingCard(false);
  };

  // ===================== 3. FAWAID NOTEBOOK =====================
  const [fawaid, setFawaid] = useState<FawaidNote[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_FAWAID);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return [];
  });
  const [fawaidTitle, setFawaidTitle] = useState('');
  const [fawaidBody, setFawaidBody] = useState('');
  const [fawaidSource, setFawaidSource] = useState('');
  const [fawaidCat, setFawaidCat] = useState<FawaidCategory>('fiqh');
  const [fawaidFilter, setFawaidFilter] = useState<'all' | FawaidCategory>('all');
  const [fawaidSearch, setFawaidSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FAWAID, JSON.stringify(fawaid));
    } catch {
      // ignore
    }
  }, [fawaid]);

  const handleAddFaidah = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fawaidTitle.trim() || !fawaidBody.trim()) return;
    const entry: FawaidNote = {
      id: `fw-${Date.now()}`,
      title: fawaidTitle.trim(),
      category: fawaidCat,
      body: fawaidBody.trim(),
      source: fawaidSource.trim(),
      pinned: false,
      createdAt: todayIso,
    };
    setFawaid((prev) => [entry, ...prev]);
    setFawaidTitle('');
    setFawaidBody('');
    setFawaidSource('');
  };

  const filteredFawaid = useMemo(() => {
    const q = fawaidSearch.trim().toLowerCase();
    return [...fawaid]
      .filter((n) => {
        if (fawaidFilter !== 'all' && n.category !== fawaidFilter) return false;
        if (!q) return true;
        return `${n.title} ${n.body} ${n.source}`.toLowerCase().includes(q);
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [fawaid, fawaidFilter, fawaidSearch]);

  const copyFaidah = async (item: FawaidNote) => {
    try {
      await navigator.clipboard.writeText(
        `${item.title}\n${item.body}${item.source ? `\n(${item.source})` : ''}`
      );
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // ignore
    }
  };

  // ===================== 4. POMODORO STUDY TIMER =====================
  const [focusMins, setFocusMins] = useState(25);
  const [breakMins, setBreakMins] = useState(5);
  const [timerMode, setTimerMode] = useState<'focus' | 'break'>('focus');
  const [sessionTopic, setSessionTopic] = useState<'reading' | 'memorize' | 'audio' | 'review'>('reading');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [timerLogs, setTimerLogs] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_TIMER_LOGS);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return {};
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TIMER_LOGS, JSON.stringify(timerLogs));
    } catch {
      // ignore
    }
  }, [timerLogs]);

  useEffect(() => {
    if (!running) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (timerMode === 'focus') {
            setTimerLogs((logs) => ({
              ...logs,
              [todayIso]: (logs[todayIso] || 0) + focusMins,
            }));
            setTimerMode('break');
            setRunning(false);
            return breakMins * 60;
          }
          setTimerMode('focus');
          setRunning(false);
          return focusMins * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running, timerMode, focusMins, breakMins, todayIso]);

  const applyPreset = (f: number, b: number) => {
    setRunning(false);
    setFocusMins(f);
    setBreakMins(b);
    setTimerMode('focus');
    setSecondsLeft(f * 60);
  };

  const weeklyMinutes = last7Days.reduce((acc, d) => acc + (timerLogs[d] || 0), 0);
  const maxDailyMins = Math.max(25, ...last7Days.map((d) => timerLogs[d] || 0));

  // ===================== 5. UNIFIED SELF-QUIZ BANK =====================
  const quizSubjects = useMemo(
    () => [
      { id: 'tajweed', ar: 'التجويد', en: 'Tajweed', questions: TAJWEED_QUIZ_QUESTIONS as QuizQuestion[] },
      { id: 'mutun', ar: 'المتون العلمية', en: 'Mutun', questions: MUTUN_QUIZ_QUESTIONS as QuizQuestion[] },
      { id: 'aqidah', ar: 'العقيدة', en: 'Aqidah', questions: AQIDAH_QUIZ_QUESTIONS },
      { id: 'zakat_mawarith', ar: 'الزكاة والمواريث', en: 'Zakat & Fara’id', questions: ZAKAT_MAWARITH_QUIZ_QUESTIONS },
      { id: 'nahw', ar: 'النحو (الآجرومية)', en: 'Nahw', questions: NAHW_QUIZ_QUESTIONS as QuizQuestion[] },
    ],
    []
  );
  const [activeQuizSubjectId, setActiveQuizSubjectId] = useState<string>('tajweed');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [bestScores, setBestScores] = useState<Record<string, { score: number; total: number }>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_QUIZ_BEST);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return {};
  });

  const activeSubject = quizSubjects.find((s) => s.id === activeQuizSubjectId) || quizSubjects[0];
  const currentScore = activeSubject.questions.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const allAnswered = activeSubject.questions.every((q) => quizAnswers[q.id] !== undefined);

  useEffect(() => {
    if (!allAnswered || activeSubject.questions.length === 0) return;
    setBestScores((prev) => {
      const curBest = prev[activeSubject.id];
      if (!curBest || currentScore > curBest.score) {
        const next = {
          ...prev,
          [activeSubject.id]: { score: currentScore, total: activeSubject.questions.length },
        };
        try {
          localStorage.setItem(STORAGE_QUIZ_BEST, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      }
      return prev;
    });
  }, [allAnswered, currentScore, activeSubject.id, activeSubject.questions.length]);

  const tabs: Array<{ id: ToolkitView; labelAr: string; labelEn: string; icon: any; badge?: number }> = [
    { id: 'wird', labelAr: 'متتبع الأوراد', labelEn: 'Wird Tracker', icon: CalendarCheck2 },
    {
      id: 'flashcards',
      labelAr: 'المراجعة الذكية',
      labelEn: 'Spaced Repetition',
      icon: Brain,
      badge: dueCards.length,
    },
    { id: 'fawaid', labelAr: 'دفتر الفوائد', labelEn: 'Fawaid Notebook', icon: NotebookPen },
    { id: 'timer', labelAr: 'مؤقت الجلسات', labelEn: 'Study Timer', icon: Timer },
    { id: 'quiz', labelAr: 'بنك الاختبارات', labelEn: 'Self-Quiz Bank', icon: HelpCircle },
  ];

  const fmtTimer = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="space-y-6" data-testid="study-toolkit-tab">
      {/* Header Banner */}
      <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4`}>
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-amber-500 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold">
              {isArabic
                ? 'أدوات طالب العلم والمراجعة والانضباط اليومي'
                : 'Student Toolkit, Spaced Repetition & Discipline'}
            </h2>
          </div>
          <p className={`text-xs sm:text-sm ${mutedText}`}>
            {isArabic
              ? 'كل ما يعين طالب العلم في مكان واحد: متتبع الأوراد اليومي، بطاقات التكرار المتباعد، دفتر الفوائد المبوب، مؤقت بومودورو بإحصائيات أسبوعية، وبنك الاختبارات الذاتية.'
              : 'All daily mastery tools together: Wird tracker, spaced-repetition flashcards, Fawaid notebook, Pomodoro timer with weekly stats, and unified quiz bank.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className={`px-4 py-2.5 rounded-xl ${innerCardBg} text-center`}>
            <p className="text-[11px] font-semibold text-amber-500 flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              <span>{isArabic ? 'المداومة' : 'Streak'}</span>
            </p>
            <p className="text-lg font-extrabold">{wirdStreak}</p>
          </div>
          <div className={`px-4 py-2.5 rounded-xl ${innerCardBg} text-center`}>
            <p className="text-[11px] font-semibold text-amber-500">
              {isArabic ? 'بطاقات اليوم' : 'Due Cards'}
            </p>
            <p className="text-lg font-extrabold">{dueCards.length}</p>
          </div>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className={`p-3 rounded-2xl ${cardBg} shadow-sm flex flex-wrap gap-2`} role="tablist">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = view === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setView(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                active
                  ? 'bg-amber-500 text-emerald-950 shadow'
                  : darkMode
                  ? 'bg-emerald-950/70 text-amber-100 border border-emerald-800 hover:bg-emerald-800/70'
                  : 'bg-emerald-50 text-emerald-900 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{isArabic ? tab.labelAr : tab.labelEn}</span>
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    active ? 'bg-emerald-950 text-amber-300' : 'bg-amber-500 text-emerald-950'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========== 1. WIRD TRACKER ========== */}
      {view === 'wird' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {([
              {
                key: 'newDone' as const,
                targetKey: 'newTarget' as const,
                titleAr: 'ورد الحفظ الجديد',
                titleEn: 'New Memorization',
                descAr: 'القدر اليومي الجديد من القرآن أو المتون العلمية',
                descEn: 'Fresh daily Quran or Matn portion',
              },
              {
                key: 'nearDone' as const,
                targetKey: 'nearTarget' as const,
                titleAr: 'المراجعة القريبة (الماضي القريب)',
                titleEn: 'Near Review (Recent)',
                descAr: 'تثبيت ما حُفظ خلال الأيام أو الأسبوع الماضي',
                descEn: 'Reinforce recent memorization from the past week',
              },
              {
                key: 'farDone' as const,
                targetKey: 'farTarget' as const,
                titleAr: 'المراجعة البعيدة (الماضي البعيد)',
                titleEn: 'Far Review (Older)',
                descAr: 'صيانة المحفوظات القديمة كي لا تتفلت مع الوقت',
                descEn: 'Maintain older memorized portions over time',
              },
            ]).map((slot) => {
              const done = todayWird[slot.key];
              return (
                <div
                  key={slot.key}
                  className={`p-5 rounded-2xl border-2 transition space-y-3 ${
                    done
                      ? darkMode
                        ? 'bg-emerald-900/75 border-emerald-500'
                        : 'bg-emerald-50 border-emerald-500'
                      : cardBg
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className={`text-sm sm:text-base font-extrabold ${headingText}`}>
                        {isArabic ? slot.titleAr : slot.titleEn}
                      </h3>
                      <p className={`text-xs mt-0.5 ${mutedText}`}>
                        {isArabic ? slot.descAr : slot.descEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWirdItem(slot.key)}
                      className="shrink-0 text-amber-500"
                      aria-label={isArabic ? 'تبديل حالة الإنجاز' : 'Toggle completion'}
                    >
                      {done ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-500" />
                      ) : (
                        <Circle className="w-7 h-7 opacity-60 hover:opacity-100" />
                      )}
                    </button>
                  </div>

                  <input
                    type="text"
                    value={wird[slot.targetKey]}
                    onChange={(e) =>
                      setWird((prev) => ({ ...prev, [slot.targetKey]: e.target.value }))
                    }
                    aria-label={isArabic ? slot.titleAr : slot.titleEn}
                    className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm focus:outline-none focus:border-amber-500 ${
                      darkMode
                        ? 'bg-emerald-950 border-emerald-800 text-amber-50'
                        : 'bg-white border-emerald-200 text-emerald-950'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggleWirdItem(slot.key)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                      done
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : 'bg-amber-500 text-emerald-950 hover:bg-amber-400'
                    }`}
                  >
                    {done
                      ? isArabic
                        ? 'أُنجز اليوم بحمد الله'
                        : 'Completed Today'
                      : isArabic
                      ? 'تحديد كمنجز اليوم'
                      : 'Mark Done'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 7-Day Wird History */}
          <div className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
            <h4 className={`text-sm font-bold ${headingText}`}>
              {isArabic ? 'سجل آخر 7 أيام' : 'Last 7 Days Summary'}
            </h4>
            <div className="grid grid-cols-7 gap-2 text-center">
              {last7Days.map((d) => {
                const log = wird.days[d];
                const count = (log?.newDone ? 1 : 0) + (log?.nearDone ? 1 : 0) + (log?.farDone ? 1 : 0);
                return (
                  <div
                    key={d}
                    className={`p-2.5 rounded-xl border space-y-1 ${
                      count === 3
                        ? 'bg-emerald-600/20 border-emerald-500'
                        : count > 0
                        ? 'bg-amber-500/15 border-amber-500/50'
                        : innerCardBg
                    }`}
                  >
                    <p className="text-[10px] font-bold opacity-80">{d.slice(5)}</p>
                    <p className="text-sm font-extrabold text-amber-500">{count}/3</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========== 2. SPACED REPETITION FLASHCARDS ========== */}
      {view === 'flashcards' && (
        <div className="space-y-4">
          <div className={`p-4 rounded-2xl ${cardBg} flex flex-wrap items-center justify-between gap-2`}>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCardFilter('all');
                  setShowBack(false);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  cardFilter === 'all'
                    ? 'bg-amber-500 text-emerald-950 border-amber-400'
                    : darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {isArabic ? `الكل (${cards.filter((c) => c.dueDate <= todayIso).length})` : `All`}
              </button>
              {FAWAID_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCardFilter(cat.id);
                    setShowBack(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    cardFilter === cat.id
                      ? 'bg-amber-500 text-emerald-950 border-amber-400'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}
                >
                  {isArabic ? cat.labelAr : cat.labelEn}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setAddingCard((a) => !a)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isArabic ? 'بطاقة جديدة' : 'Add Card'}</span>
            </button>
          </div>

          {addingCard && (
            <form onSubmit={handleAddCard} className={`p-5 rounded-2xl ${cardBg} space-y-3`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={newCardCat}
                  onChange={(e) => setNewCardCat(e.target.value as FawaidCategory)}
                  className={`px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                    darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                  }`}
                >
                  {FAWAID_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {isArabic ? c.labelAr : c.labelEn}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={newCardSource}
                  onChange={(e) => setNewCardSource(e.target.value)}
                  placeholder={isArabic ? 'المصدر (اختياري)' : 'Source (optional)'}
                  className={`px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                    darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                  }`}
                />
              </div>
              <textarea
                rows={2}
                required
                value={newCardFront}
                onChange={(e) => setNewCardFront(e.target.value)}
                placeholder={isArabic ? 'وجه البطاقة: السؤال أو أول البيت' : 'Front: Question or verse start'}
                className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                }`}
              />
              <textarea
                rows={2}
                required
                value={newCardBack}
                onChange={(e) => setNewCardBack(e.target.value)}
                placeholder={isArabic ? 'ظهر البطاقة: الجواب أو تكملة البيت' : 'Back: Answer or completion'}
                className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                }`}
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddingCard(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border border-emerald-600/40"
                >
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-emerald-950 text-xs font-bold"
                >
                  {isArabic ? 'حفظ البطاقة' : 'Save Card'}
                </button>
              </div>
            </form>
          )}

          {activeCard ? (
            <div className={`p-6 rounded-2xl ${cardBg} shadow-md space-y-5 text-center`}>
              <div className="flex items-center justify-between text-xs font-bold text-amber-500">
                <span>
                  {FAWAID_CATEGORIES.find((c) => c.id === activeCard.category)?.[
                    isArabic ? 'labelAr' : 'labelEn'
                  ]}
                </span>
                <span>
                  {isArabic ? `المتبقي لليوم: ${dueCards.length}` : `Remaining today: ${dueCards.length}`}
                </span>
              </div>

              <div className={`p-6 rounded-2xl ${innerCardBg} space-y-3 min-h-[150px] flex flex-col justify-center`}>
                <p className="font-arabic text-lg sm:text-2xl font-bold leading-relaxed" dir={isArabic ? 'rtl' : 'ltr'}>
                  {isArabic ? activeCard.frontAr : activeCard.frontEn}
                </p>
                {showBack && (
                  <div className="pt-4 mt-2 border-t border-amber-500/30 space-y-1.5">
                    <p className="text-sm sm:text-base font-semibold leading-relaxed text-amber-500">
                      {isArabic ? activeCard.backAr : activeCard.backEn}
                    </p>
                    <p className={`text-xs ${mutedText}`}>{activeCard.sourceAr}</p>
                  </div>
                )}
              </div>

              {!showBack ? (
                <button
                  type="button"
                  onClick={() => setShowBack(true)}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-sm font-extrabold transition"
                >
                  {isArabic ? 'إظهار الإجابة والتقييم' : 'Show Answer'}
                </button>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => rateCard('again')}
                    className="py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold"
                  >
                    {isArabic ? 'نسيتها (اليوم)' : 'Again'}
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCard('hard')}
                    className="py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-xs font-bold"
                  >
                    {isArabic ? 'صعبة (قريب)' : 'Hard'}
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCard('good')}
                    className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                  >
                    {isArabic ? 'جيدة (بعد أيام)' : 'Good'}
                  </button>
                  <button
                    type="button"
                    onClick={() => rateCard('easy')}
                    className="py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
                  >
                    {isArabic ? 'سهلة (فترة أطول)' : 'Easy'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={`p-8 rounded-2xl ${cardBg} text-center space-y-2`}>
              <BookOpenCheck className="w-10 h-10 text-emerald-500 mx-auto" />
              <h3 className="text-base font-bold">
                {isArabic
                  ? 'أتممت مراجعة جميع البطاقات المستحقة اليوم!'
                  : 'All due flashcards reviewed for today!'}
              </h3>
              <p className={`text-xs ${mutedText}`}>
                {isArabic
                  ? 'ستظهر البطاقات تلقائياً في مواعيدها المحددة قبل نسيانها بإذن الله، أو يمكنك إضافة بطاقة جديدة.'
                  : 'Cards will automatically return on their scheduled review dates.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ========== 3. FAWAID NOTEBOOK ========== */}
      {view === 'fawaid' && (
        <div className="space-y-4">
          <form onSubmit={handleAddFaidah} className={`p-5 rounded-2xl ${cardBg} shadow-sm space-y-3`}>
            <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
              {isArabic ? 'تدوين فائدة علمية جديدة' : 'Record a New Benefit (Fa’idah)'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                type="text"
                required
                value={fawaidTitle}
                onChange={(e) => setFawaidTitle(e.target.value)}
                placeholder={isArabic ? 'عنوان الفائدة...' : 'Title...'}
                className={`sm:col-span-2 px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                }`}
              />
              <select
                value={fawaidCat}
                onChange={(e) => setFawaidCat(e.target.value as FawaidCategory)}
                className={`px-3 py-2 rounded-xl border text-xs sm:text-sm font-bold ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                }`}
              >
                {FAWAID_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {isArabic ? c.labelAr : c.labelEn}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              rows={3}
              required
              value={fawaidBody}
              onChange={(e) => setFawaidBody(e.target.value)}
              placeholder={isArabic ? 'نص الفائدة العلمية أو الضابط الفقهي أو اللغوي...' : 'Write your scholarly insight...'}
              className={`w-full px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
              }`}
            />
            <div className="flex flex-wrap gap-2 justify-between items-center">
              <input
                type="text"
                value={fawaidSource}
                onChange={(e) => setFawaidSource(e.target.value)}
                placeholder={isArabic ? 'المصدر / اسم الكتاب أو الشيخ (اختياري)' : 'Source book / scholar (optional)'}
                className={`flex-1 min-w-[200px] px-3 py-2 rounded-xl border text-xs sm:text-sm ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                }`}
              />
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-xs sm:text-sm font-bold flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>{isArabic ? 'حفظ الفائدة' : 'Save Note'}</span>
              </button>
            </div>
          </form>

          {/* Search & Category Filter */}
          <div className={`p-4 rounded-2xl ${cardBg} flex flex-col md:flex-row gap-3 md:items-center md:justify-between`}>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFawaidFilter('all')}
                className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                  fawaidFilter === 'all'
                    ? 'bg-emerald-600 text-white border-emerald-500'
                    : darkMode
                    ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                {isArabic ? 'الكل' : 'All'}
              </button>
              {FAWAID_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setFawaidFilter(c.id)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold border ${
                    fawaidFilter === c.id
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}
                >
                  {isArabic ? c.labelAr : c.labelEn}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-amber-500 absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none" />
              <input
                type="search"
                value={fawaidSearch}
                onChange={(e) => setFawaidSearch(e.target.value)}
                placeholder={isArabic ? 'بحث سريع في الفوائد...' : 'Search notes...'}
                className={`w-full ps-9 pe-3 py-2 rounded-xl border text-xs ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-white border-emerald-200'
                }`}
              />
            </div>
          </div>

          {filteredFawaid.length === 0 ? (
            <div className={`p-8 rounded-2xl ${cardBg} text-center text-xs sm:text-sm ${mutedText}`}>
              {isArabic
                ? 'لا توجد فوائد مسجلة بعد. ابدأ بتدوين أول فائدة علمية أعلاه!'
                : 'No notes yet. Save your first scholarly benefit above!'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredFawaid.map((item) => (
                <article key={item.id} className={`p-4 sm:p-5 rounded-2xl ${cardBg} space-y-2`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-lg bg-amber-500/15 text-amber-500 text-[10px] font-bold mb-1">
                        {FAWAID_CATEGORIES.find((c) => c.id === item.category)?.[
                          isArabic ? 'labelAr' : 'labelEn'
                        ]}
                      </span>
                      <h4 className={`text-sm sm:text-base font-bold ${headingText}`}>{item.title}</h4>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setFawaid((prev) =>
                            prev.map((x) => (x.id === item.id ? { ...x, pinned: !x.pinned } : x))
                          )
                        }
                        className={`p-1.5 rounded-lg transition ${
                          item.pinned ? 'text-amber-500 bg-amber-500/15' : 'opacity-60 hover:opacity-100'
                        }`}
                        aria-label={isArabic ? 'تثبيت' : 'Pin'}
                      >
                        <Pin className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => copyFaidah(item)}
                        className="p-1.5 rounded-lg opacity-70 hover:opacity-100"
                        aria-label={isArabic ? 'نسخ' : 'Copy'}
                      >
                        {copiedId === item.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFawaid((prev) => prev.filter((x) => x.id !== item.id))}
                        className="p-1.5 rounded-lg text-red-400 hover:text-red-500"
                        aria-label={isArabic ? 'حذف' : 'Delete'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">{item.body}</p>
                  {item.source && (
                    <p className={`text-[11px] font-semibold ${mutedText}`}>
                      {isArabic ? 'المصدر: ' : 'Source: '}
                      {item.source}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========== 4. POMODORO STUDY TIMER ========== */}
      {view === 'timer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className={`lg:col-span-7 p-6 rounded-2xl ${cardBg} shadow-md text-center space-y-5`}>
            <div className="flex flex-wrap justify-center gap-2">
              {([
                { id: 'reading', ar: 'قراءة كتاب', en: 'Reading' },
                { id: 'memorize', ar: 'حفظ ومراجعة', en: 'Memorization' },
                { id: 'audio', ar: 'استماع لشرح', en: 'Audio Lecture' },
                { id: 'review', ar: 'تدوين فوائد', en: 'Notes Review' },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSessionTopic(t.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                    sessionTopic === t.id
                      ? 'bg-emerald-600 text-white border-emerald-500'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  }`}
                >
                  {isArabic ? t.ar : t.en}
                </button>
              ))}
            </div>

            <div
              className={`mx-auto w-48 h-48 rounded-full border-8 flex flex-col items-center justify-center ${
                timerMode === 'focus'
                  ? 'border-amber-500 bg-amber-500/10'
                  : 'border-emerald-500 bg-emerald-500/10'
              }`}
            >
              <span className="text-xs font-bold text-amber-500 mb-1">
                {timerMode === 'focus'
                  ? isArabic
                    ? 'جلسة تركيز'
                    : 'Focus'
                  : isArabic
                  ? 'استراحة قصيرة'
                  : 'Break'}
              </span>
              <span className="text-4xl font-extrabold font-mono tracking-wider">
                {fmtTimer(secondsLeft)}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-emerald-950 text-sm font-extrabold flex items-center gap-2"
              >
                {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{running ? (isArabic ? 'إيقاف مؤقت' : 'Pause') : isArabic ? 'ابدأ الجلسة' : 'Start'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft((timerMode === 'focus' ? focusMins : breakMins) * 60);
                }}
                className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                  darkMode ? 'bg-emerald-950 border-emerald-800' : 'bg-emerald-50 border-emerald-200'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                <span>{isArabic ? 'إعادة' : 'Reset'}</span>
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-2 border-t border-emerald-500/20 text-xs">
              {[[15, 3], [25, 5], [45, 10], [50, 10]].map(([f, b]) => (
                <button
                  key={`${f}-${b}`}
                  type="button"
                  onClick={() => applyPreset(f, b)}
                  className={`px-3 py-1.5 rounded-xl font-bold border ${
                    focusMins === f && breakMins === b
                      ? 'bg-amber-500/20 border-amber-400 text-amber-500'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-emerald-200'
                      : 'bg-white border-emerald-200 text-emerald-900'
                  }`}
                >
                  {f} / {b} {isArabic ? 'د' : 'm'}
                </button>
              ))}
            </div>
          </div>

          <div className={`lg:col-span-5 p-5 rounded-2xl ${cardBg} shadow-md space-y-4`}>
            <div className="flex items-center justify-between">
              <h3 className={`text-sm sm:text-base font-bold ${headingText}`}>
                {isArabic ? 'إحصائيات الإنجاز الأسبوعي' : 'Weekly Study Minutes'}
              </h3>
              <span className="text-xs font-extrabold text-amber-500">
                {weeklyMinutes} {isArabic ? 'دقيقة' : 'min'}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 items-end h-44 pt-4">
              {last7Days.map((d) => {
                const mins = timerLogs[d] || 0;
                const hPct = Math.max(6, Math.round((mins / maxDailyMins) * 100));
                return (
                  <div key={d} className="flex flex-col items-center justify-end h-full gap-1.5">
                    <span className="text-[10px] font-bold text-amber-500">{mins}</span>
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all ${
                          mins > 0 ? 'bg-amber-500' : darkMode ? 'bg-emerald-800/50' : 'bg-emerald-200/70'
                        }`}
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] opacity-70">{d.slice(8)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ========== 5. UNIFIED SELF-QUIZ BANK ========== */}
      {view === 'quiz' && (
        <div className="space-y-4">
          <div className={`p-4 rounded-2xl ${cardBg} flex flex-wrap gap-2`}>
            {quizSubjects.map((subj) => {
              const best = bestScores[subj.id];
              const active = subj.id === activeSubject.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => {
                    setActiveQuizSubjectId(subj.id);
                    setQuizAnswers({});
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
                    active
                      ? 'bg-amber-500 text-emerald-950 border-amber-400 shadow'
                      : darkMode
                      ? 'bg-emerald-950 border-emerald-800 text-amber-100'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}
                >
                  <span>{isArabic ? subj.ar : subj.en}</span>
                  {best && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/20">
                      {best.score}/{best.total}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className={`p-5 sm:p-6 rounded-2xl ${cardBg} shadow-md space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 pb-3">
              <div>
                <h3 className={`text-base sm:text-lg font-bold ${headingText}`}>
                  {isArabic ? `اختبار ${activeSubject.ar}` : `${activeSubject.en} Quiz`}
                </h3>
                <p className={`text-xs ${mutedText}`}>
                  {isArabic
                    ? `النتيجة الحالية: ${currentScore} من ${activeSubject.questions.length}`
                    : `Score: ${currentScore} / ${activeSubject.questions.length}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setQuizAnswers({})}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${
                  darkMode ? 'bg-emerald-950 border-emerald-800 text-amber-300' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{isArabic ? 'إعادة' : 'Reset'}</span>
              </button>
            </div>

            {activeSubject.questions.map((q, idx) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              const options = isArabic ? q.optionsAr : q.optionsEn;
              return (
                <div key={q.id} className={`p-4 rounded-xl ${innerCardBg} space-y-2.5`}>
                  <p className="text-sm font-bold">
                    {idx + 1}. {isArabic ? q.questionAr : q.questionEn}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {options.map((opt, oi) => {
                      let cls = darkMode
                        ? 'bg-emerald-900/70 border-emerald-800 text-amber-50'
                        : 'bg-white border-emerald-200 text-emerald-950';
                      if (answered) {
                        if (oi === q.correctIndex) {
                          cls = 'bg-emerald-600 border-emerald-500 text-white font-bold';
                        } else if (oi === chosen) {
                          cls = 'bg-red-600/80 border-red-500 text-white';
                        }
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: oi }))}
                          className={`p-3 rounded-xl border text-xs sm:text-sm text-start transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <p className={`text-xs ${mutedText}`}>
                      <strong>{isArabic ? 'التوضيح: ' : 'Note: '}</strong>
                      {isArabic ? q.explanationAr : q.explanationEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
