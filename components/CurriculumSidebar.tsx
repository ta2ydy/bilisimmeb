'use client';

import React from 'react';
import { Award, CheckCircle2, Circle, Lock } from 'lucide-react';
import type { GradeLevel, Lesson } from '@/types/curriculum';
import { badgeDefinitions, gradeModules } from '@/data/curriculum';

interface CurriculumSidebarProps {
  lessons: Lesson[];
  selectedGradeFilter: 'all' | GradeLevel;
  activeLessonId: string;
  completedIds: string[];
  aiActivityCount: number;
  searchQuery: string;
  onSelectLesson: (lessonId: string) => void;
}

const GRADE_STYLES: Record<GradeLevel, { text: string; bar: string; activeBg: string }> = {
  5: {
    text: 'text-sky-700 dark:text-sky-400',
    bar: 'bg-sky-600',
    activeBg: 'bg-sky-50 dark:bg-sky-950/50 border-sky-400 dark:border-sky-600',
  },
  6: {
    text: 'text-emerald-700 dark:text-emerald-400',
    bar: 'bg-emerald-600',
    activeBg: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 dark:border-emerald-600',
  },
  7: {
    text: 'text-indigo-700 dark:text-indigo-400',
    bar: 'bg-indigo-600',
    activeBg: 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-400 dark:border-indigo-600',
  },
  8: {
    text: 'text-amber-700 dark:text-amber-400',
    bar: 'bg-amber-600',
    activeBg: 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 dark:border-amber-600',
  },
};

export default function CurriculumSidebar({
  lessons,
  selectedGradeFilter,
  activeLessonId,
  completedIds,
  aiActivityCount,
  searchQuery,
  onSelectLesson,
}: CurriculumSidebarProps) {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('tr-TR');

  const visibleModules = gradeModules.filter(
    (mod) => selectedGradeFilter === 'all' || mod.grade === selectedGradeFilter
  );

  const isGradeComplete = (grade: GradeLevel) => {
    const gradeLessons = lessons.filter((l) => l.grade === grade);
    return gradeLessons.length > 0 && gradeLessons.every((l) => completedIds.includes(l.id));
  };

  const unlockedMap: Record<string, boolean> = {
    'dijital-kasif': isGradeComplete(5),
    'siber-muhafiz': isGradeComplete(6),
    'algoritma-ustasi': isGradeComplete(7),
    'yazili-sampiyonu': isGradeComplete(8) || aiActivityCount >= 3,
  };

  return (
    <nav aria-label="Müfredat ve Ders Listesi" className="space-y-5">
      <div className="space-y-4">
        {visibleModules.map((mod) => {
          const moduleLessons = lessons.filter((l) => l.grade === mod.grade);
          const matchingLessons = normalizedQuery
            ? moduleLessons.filter(
                (l) =>
                  l.title.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                  l.summary.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                  l.code.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                  l.keyTerms.some((t) => t.term.toLocaleLowerCase('tr-TR').includes(normalizedQuery))
              )
            : moduleLessons;

          if (normalizedQuery && matchingLessons.length === 0) {
            return null;
          }

          const completedInGrade = moduleLessons.filter((l) => completedIds.includes(l.id)).length;
          const percent = Math.round((completedInGrade / moduleLessons.length) * 100);
          const style = GRADE_STYLES[mod.grade];

          return (
            <div
              key={mod.grade}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-bold ${style.text}`}>{mod.grade}. Sınıf</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {completedInGrade} / {moduleLessons.length} ders
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {mod.shortTitle}
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${style.bar}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              <ul className="space-y-1.5">
                {matchingLessons.map((lesson) => {
                  const isActive = lesson.id === activeLessonId;
                  const isDone = completedIds.includes(lesson.id);

                  return (
                    <li key={lesson.id}>
                      <button
                        type="button"
                        onClick={() => onSelectLesson(lesson.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border transition-colors flex items-start gap-2.5 ${
                          isActive
                            ? `${style.activeBg} text-slate-900 dark:text-white`
                            : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="mt-0.5 shrink-0">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-400 dark:text-slate-600" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                            Ders {lesson.code}
                          </span>
                          <span className="block text-xs font-medium leading-snug line-clamp-2">
                            {lesson.title}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}

        {normalizedQuery &&
          visibleModules.every((mod) => {
            const moduleLessons = lessons.filter((l) => l.grade === mod.grade);
            return !moduleLessons.some(
              (l) =>
                l.title.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                l.summary.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                l.code.toLocaleLowerCase('tr-TR').includes(normalizedQuery) ||
                l.keyTerms.some((t) => t.term.toLocaleLowerCase('tr-TR').includes(normalizedQuery))
            );
          }) && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 text-center text-xs text-slate-500 dark:text-slate-400">
              &quot;{searchQuery}&quot; aramasıyla eşleşen bir ders bulunamadı.
            </div>
          )}
      </div>

      {/* Motivational Badges */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Başarı Rozetlerim</h3>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {Object.values(unlockedMap).filter(Boolean).length} / {badgeDefinitions.length}
          </span>
        </div>

        <div className="space-y-2">
          {badgeDefinitions.map((badge) => {
            const unlocked = !!unlockedMap[badge.id];
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-3 transition-colors ${
                  unlocked
                    ? 'border-amber-300 dark:border-amber-700 bg-amber-50/70 dark:bg-amber-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 opacity-80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{badge.title}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                      unlocked
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Kazanıldı
                      </>
                    ) : (
                      <>
                        <Lock className="w-3 h-3" />
                        {badge.requirementLabel}
                      </>
                    )}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
