'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  FileText,
  Lightbulb,
  Loader2,
  Sparkles,
  Tag,
} from 'lucide-react';
import type { EvaluationResult, GradeLevel, Lesson } from '@/types/curriculum';
import LabContainer from './labs/LabContainer';

interface LessonWorkspaceProps {
  lesson: Lesson;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
  onAiEvaluated: () => void;
}

const GRADE_ACCENT: Record<
  GradeLevel,
  { text: string; button: string; subtleBg: string }
> = {
  5: {
    text: 'text-sky-700 dark:text-sky-400',
    button: 'bg-sky-600 hover:bg-sky-700 text-white',
    subtleBg: 'bg-sky-50/70 dark:bg-sky-950/30',
  },
  6: {
    text: 'text-emerald-700 dark:text-emerald-400',
    button: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    subtleBg: 'bg-emerald-50/70 dark:bg-emerald-950/30',
  },
  7: {
    text: 'text-indigo-700 dark:text-indigo-400',
    button: 'bg-indigo-600 hover:bg-indigo-700 text-white',
    subtleBg: 'bg-indigo-50/70 dark:bg-indigo-950/30',
  },
  8: {
    text: 'text-amber-700 dark:text-amber-400',
    button: 'bg-amber-600 hover:bg-amber-700 text-white',
    subtleBg: 'bg-amber-50/70 dark:bg-amber-950/30',
  },
};

export default function LessonWorkspace({
  lesson,
  isCompleted,
  onToggleComplete,
  onAiEvaluated,
}: LessonWorkspaceProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [visibleSamples, setVisibleSamples] = useState<Record<string, boolean>>({});
  const [evaluatingId, setEvaluatingId] = useState<string | null>(null);
  const [evaluations, setEvaluations] = useState<Record<string, EvaluationResult>>({});
  const [evalErrors, setEvalErrors] = useState<Record<string, string>>({});

  const accent = GRADE_ACCENT[lesson.grade];

  const handleEvaluate = async (scenarioId: string) => {
    const scenario = lesson.examScenarios.find((s) => s.id === scenarioId);
    if (!scenario) return;

    const studentAnswer = (answers[scenarioId] ?? '').trim();
    if (studentAnswer.length < 3) {
      setEvalErrors((prev) => ({
        ...prev,
        [scenarioId]: 'Değerlendirme isteyebilmek için önce kutucuğa cevabını yazmalısın.',
      }));
      return;
    }

    setEvaluatingId(scenarioId);
    setEvalErrors((prev) => {
      const next = { ...prev };
      delete next[scenarioId];
      return next;
    });

    try {
      const res = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: lesson.grade,
          lessonCode: lesson.code,
          lessonTitle: lesson.title,
          mebOutcome: lesson.mebOutcome,
          question: scenario.question,
          sampleAnswer: scenario.sampleAnswer,
          evaluationFocus: scenario.evaluationFocus,
          studentAnswer,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Değerlendirme sırasında bir hata oluştu.');
      }

      setEvaluations((prev) => ({ ...prev, [scenarioId]: data as EvaluationResult }));
      onAiEvaluated();
    } catch (err) {
      setEvalErrors((prev) => ({
        ...prev,
        [scenarioId]:
          err instanceof Error ? err.message : 'Değerlendirme yapılamadı. Lütfen tekrar dene.',
      }));
    } finally {
      setEvaluatingId(null);
    }
  };

  return (
    <article className="space-y-8">
      {/* Lesson Header Card */}
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className={accent.text}>{lesson.grade}. Sınıf</span>
            <span aria-hidden="true">·</span>
            <span>Ders {lesson.code}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Tahmini {lesson.estimatedMinutes} dk</span>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(lesson.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Dersi Tamamladım ✓
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                Dersi Tamamlandı İşaretle
              </>
            )}
          </button>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
            {lesson.title}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {lesson.summary}
          </p>
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <BookOpen className={`w-4 h-4 mt-0.5 shrink-0 ${accent.text}`} />
          <div>
            <span className="font-semibold text-slate-900 dark:text-white">MEB Kazanımı: </span>
            <span>{lesson.mebOutcome}</span>
          </div>
        </div>
      </header>

      {/* Structured Lecture Content */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-8">
        {lesson.sections.map((section, idx) => (
          <div
            key={section.heading}
            className={
              idx > 0 ? 'pt-7 border-t border-slate-200 dark:border-slate-800 space-y-3.5' : 'space-y-3.5'
            }
          >
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {idx + 1}. {section.heading}
            </h2>
            <p className="text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
              {section.content}
            </p>
            <div
              className={`rounded-xl border border-slate-200 dark:border-slate-800 ${accent.subtleBg} p-4 text-sm text-slate-700 dark:text-slate-200`}
            >
              <span className={`font-semibold ${accent.text}`}>Günlük Yaşamdan Örnek: </span>
              <span>{section.dailyExample}</span>
            </div>
          </div>
        ))}

        {/* Did You Know Box */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-5 flex items-start gap-3.5">
            <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300">Biliyor Muydunuz?</h3>
              <p className="text-sm leading-relaxed text-amber-950/90 dark:text-amber-100/90">
                {lesson.didYouKnow}
              </p>
            </div>
          </div>
        </div>

        {/* Key Terms Grid */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-2">
            <Tag className={`w-4 h-4 ${accent.text}`} />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Anahtar Kavramlar</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {lesson.keyTerms.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-1"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">{item.term}</div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.definition}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Grade-Specific Interactive Lab */}
      <LabContainer grade={lesson.grade} />

      {/* MEB Open-Ended Exam Scenarios */}
      <section
        aria-labelledby="meb-exam-heading"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-1.5 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <FileText className={`w-4 h-4 ${accent.text}`} />
            <span>MEB Ortak Yazılı Sınav Formatı</span>
          </div>
          <h2 id="meb-exam-heading" className="text-xl font-bold text-slate-900 dark:text-white">
            MEB Yazılıya Hazırlık: Senaryo Tabanlı Açık Uçlu Alıştırmalar
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Gerçek yazılı sınavlardaki gibi senaryoları oku, kendi cümlelerinle yanıtla ve yapay zeka öğretmeninden 10
            üzerinden puanlı dönüt al.
          </p>
        </div>

        <div className="space-y-7">
          {lesson.examScenarios.map((scenario, idx) => {
            const answerValue = answers[scenario.id] ?? '';
            const showSample = !!visibleSamples[scenario.id];
            const evaluation = evaluations[scenario.id];
            const evalError = evalErrors[scenario.id];
            const isEvaluating = evaluatingId === scenario.id;

            return (
              <div
                key={scenario.id}
                className={
                  idx > 0
                    ? 'pt-7 border-t border-slate-200 dark:border-slate-800 space-y-4'
                    : 'space-y-4'
                }
              >
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{scenario.title}</h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
                    {scenario.question}
                  </p>
                </div>

                <div>
                  <label htmlFor={`answer-${scenario.id}`} className="sr-only">
                    {scenario.title} cevap alanı
                  </label>
                  <textarea
                    id={`answer-${scenario.id}`}
                    rows={4}
                    value={answerValue}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [scenario.id]: e.target.value }))}
                    placeholder="Cevabını Buraya Yaz..."
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleEvaluate(scenario.id)}
                    disabled={isEvaluating}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 ${accent.button}`}
                  >
                    {isEvaluating ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Değerlendiriliyor...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        AI Öğretmen Cevabımı Değerlendirsin
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setVisibleSamples((prev) => ({ ...prev, [scenario.id]: !prev[scenario.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    {showSample ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Örnek Çözümü Gizle
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Örnek Çözümü Göster
                      </>
                    )}
                  </button>
                </div>

                {evalError && (
                  <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3.5 text-sm text-rose-800 dark:text-rose-200">
                    {evalError}
                  </div>
                )}

                {evaluation && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        AI Öğretmen Değerlendirmesi
                      </span>
                      <span
                        className={`text-base font-bold tabular-nums ${
                          evaluation.score >= 8
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : evaluation.score >= 5
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        Puan: {evaluation.score} / 10
                      </span>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {evaluation.feedback}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm">
                      {evaluation.strengths.length > 0 && (
                        <div>
                          <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                            Güçlü Yönlerin
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                            {evaluation.strengths.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {evaluation.improvements.length > 0 && (
                        <div>
                          <div className="font-semibold text-amber-700 dark:text-amber-400 mb-1">
                            Geliştirebileceğin Noktalar
                          </div>
                          <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                            {evaluation.improvements.map((imp, i) => (
                              <li key={i}>{imp}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {showSample && (
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1.5">
                    <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                      Örnek Tam Puanlık Çözüm
                    </div>
                    <p className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                      {scenario.sampleAnswer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </article>
  );
}
