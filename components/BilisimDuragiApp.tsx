'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookA,
  Bot,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { allLessons } from '@/data/curriculum';
import type { GradeLevel } from '@/types/curriculum';
import CurriculumSidebar from './CurriculumSidebar';
import LessonWorkspace from './LessonWorkspace';
import AiTutorPanel from './AiTutorPanel';
import GlossaryModal from './GlossaryModal';

const STORAGE_COMPLETED_KEY = 'bilisim_duragi_completed_lessons';
const STORAGE_AI_COUNT_KEY = 'bilisim_duragi_ai_activity_count';
const STORAGE_THEME_KEY = 'bilisim_duragi_theme';
const STORAGE_ACTIVE_LESSON_KEY = 'bilisim_duragi_active_lesson';

const GRADE_TABS: { id: 'all' | GradeLevel; label: string; activeClass: string }[] = [
  {
    id: 'all',
    label: 'Tümü',
    activeClass: 'bg-slate-900 dark:bg-white text-white dark:text-slate-900',
  },
  {
    id: 5,
    label: '5. Sınıf',
    activeClass: 'bg-sky-600 text-white',
  },
  {
    id: 6,
    label: '6. Sınıf',
    activeClass: 'bg-emerald-600 text-white',
  },
  {
    id: 7,
    label: '7. Sınıf',
    activeClass: 'bg-indigo-600 text-white',
  },
  {
    id: 8,
    label: '8. Sınıf',
    activeClass: 'bg-amber-600 text-white',
  },
];

export default function BilisimDuragiApp() {
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<'all' | GradeLevel>('all');
  const [activeLessonId, setActiveLessonId] = useState<string>(allLessons[0].id);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [aiActivityCount, setAiActivityCount] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [isMobileTutorOpen, setIsMobileTutorOpen] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Hydrate persisted state from localStorage safely on client mount
  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      try {
        const savedCompleted = localStorage.getItem(STORAGE_COMPLETED_KEY);
        if (savedCompleted) {
          const parsed = JSON.parse(savedCompleted);
          if (Array.isArray(parsed)) setCompletedIds(parsed.map(String));
        }

        const savedAiCount = localStorage.getItem(STORAGE_AI_COUNT_KEY);
        if (savedAiCount) {
          const num = Number(savedAiCount);
          if (Number.isFinite(num) && num >= 0) setAiActivityCount(num);
        }

        const savedLesson = localStorage.getItem(STORAGE_ACTIVE_LESSON_KEY);
        if (savedLesson && allLessons.some((l) => l.id === savedLesson)) {
          setActiveLessonId(savedLesson);
        }

        const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
        const prefersDark =
          savedTheme === 'dark' ||
          (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setIsDark(prefersDark);
        document.documentElement.classList.toggle('dark', prefersDark);
      } catch {
        // Ignore storage read issues in restricted environments
      } finally {
        setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSelectLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setIsMobileSidebarOpen(false);
    try {
      localStorage.setItem(STORAGE_ACTIVE_LESSON_KEY, lessonId);
    } catch {
      // Ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGradeTab = (grade: 'all' | GradeLevel) => {
    setSelectedGradeFilter(grade);
    if (grade !== 'all') {
      const current = allLessons.find((l) => l.id === activeLessonId);
      if (!current || current.grade !== grade) {
        const firstInGrade = allLessons.find((l) => l.grade === grade);
        if (firstInGrade) {
          handleSelectLesson(firstInGrade.id);
        }
      }
    }
  };

  const handleToggleComplete = (lessonId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      try {
        localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleIncrementAiActivity = () => {
    setAiActivityCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem(STORAGE_AI_COUNT_KEY, String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const activeLesson = allLessons.find((l) => l.id === activeLessonId) ?? allLessons[0];
  const activeIndex = allLessons.findIndex((l) => l.id === activeLesson.id);
  const prevLesson = activeIndex > 0 ? allLessons[activeIndex - 1] : null;
  const nextLesson = activeIndex < allLessons.length - 1 ? allLessons[activeIndex + 1] : null;

  const overallPercent = Math.round((completedIds.length / allLessons.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Brand Zone (single text element wordmark) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen((v) => !v)}
              aria-label="Müfredat Menüsünü Aç"
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              Bilişim Durağı
            </a>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="global-lesson-search" className="sr-only">
              Ders veya konu ara
            </label>
            <input
              id="global-lesson-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ders, konu veya kavram ara (örn: Binary, Siber)..."
              className="w-full pl-10 pr-9 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Aramayı Temizle"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Utility Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsGlossaryOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              <BookA className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              <span>Bilişim Sözlüğü</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
              title={isDark ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shrink-0"
            >
              {hydrated && isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsMobileTutorOpen(true)}
              className="xl:hidden inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Bot className="w-4 h-4" />
              <span>AI Öğretmen</span>
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Grade Tabs & Progress Strip */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          {/* Grade Filter Tabs */}
          <div
            role="tablist"
            aria-label="Sınıf Düzeyi Filtresi"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
          >
            {GRADE_TABS.map((tab) => {
              const isSelected = selectedGradeFilter === tab.id;
              return (
                <button
                  key={String(tab.id)}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectGradeTab(tab.id)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? tab.activeClass
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Mobile Search Input */}
          <div className="w-full md:hidden relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ders veya kavram ara..."
              className="w-full pl-9 pr-8 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Overall Progress Summary */}
          <div className="flex items-center gap-3 min-w-[210px] tabular-nums">
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 mb-1">
                <span>Genel İlerleme</span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {completedIds.length} / {allLessons.length} (%{overallPercent})
                </span>
              </div>
              <div className="w-44 sm:w-52 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Learning Dashboard */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex items-start gap-6">
        {/* Left Sidebar (Desktop) */}
        <aside className="hidden lg:block w-[290px] xl:w-[300px] shrink-0">
          <CurriculumSidebar
            lessons={allLessons}
            selectedGradeFilter={selectedGradeFilter}
            activeLessonId={activeLesson.id}
            completedIds={completedIds}
            aiActivityCount={aiActivityCount}
            searchQuery={searchQuery}
            onSelectLesson={handleSelectLesson}
          />
        </aside>

        {/* Center Lesson + Lab + Exam Scenarios Workspace */}
        <main className="flex-1 min-w-0 space-y-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeLesson.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <LessonWorkspace
                lesson={activeLesson}
                isCompleted={completedIds.includes(activeLesson.id)}
                onToggleComplete={handleToggleComplete}
                onAiEvaluated={handleIncrementAiActivity}
              />
            </motion.div>
          </AnimatePresence>

          {/* Bottom Lesson Navigation */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-wrap items-center justify-between gap-3">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => handleSelectLesson(prevLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[220px]">
                  Önceki: {prevLesson.code}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextLesson && (
              <button
                type="button"
                onClick={() => handleSelectLesson(nextLesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity ml-auto"
              >
                <span className="truncate max-w-[220px]">
                  Sonraki: {nextLesson.code}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </main>

        {/* Right AI Tutor Panel (Desktop xl+) */}
        <div className="hidden xl:block w-[370px] 2xl:w-[390px] shrink-0 sticky top-20">
          <AiTutorPanel
            key={activeLesson.id}
            lesson={activeLesson}
            onAiActivityCompleted={handleIncrementAiActivity}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 mt-8">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>Bilişim Durağı · Ortaokul 5, 6, 7 ve 8. Sınıf Bilişim Teknolojileri ve Yazılım</span>
          <span>MEB Öğretim Programı ile uyumlu etkileşimli ders ve yazılı hazırlık platformu</span>
        </div>
      </footer>

      {/* Mobile Left Curriculum Drawer */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsMobileSidebarOpen(false)}
        >
          <div
            className="w-80 max-w-[85vw] h-full bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-4 overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                Ders Müfredatı
              </span>
              <button
                type="button"
                onClick={() => setIsMobileSidebarOpen(false)}
                aria-label="Müfredatı Kapat"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <CurriculumSidebar
              lessons={allLessons}
              selectedGradeFilter={selectedGradeFilter}
              activeLessonId={activeLesson.id}
              completedIds={completedIds}
              aiActivityCount={aiActivityCount}
              searchQuery={searchQuery}
              onSelectLesson={handleSelectLesson}
            />
          </div>
        </div>
      )}

      {/* Mobile / Tablet AI Tutor Drawer */}
      {isMobileTutorOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden flex justify-end bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setIsMobileTutorOpen(false)}
        >
          <div
            className="w-full max-w-md h-full bg-slate-50 dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 p-4 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-display text-base font-bold text-slate-900 dark:text-white">
                Bilişim Rehberim
              </span>
              <button
                type="button"
                onClick={() => setIsMobileTutorOpen(false)}
                aria-label="AI Öğretmeni Kapat"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <AiTutorPanel
                key={`mobile-${activeLesson.id}`}
                lesson={activeLesson}
                onAiActivityCompleted={handleIncrementAiActivity}
              />
            </div>
          </div>
        </div>
      )}

      {/* Glossary Modal */}
      <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
    </div>
  );
}
