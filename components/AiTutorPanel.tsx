'use client';

import React, { useEffect, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import {
  BookMarked,
  Bot,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  XCircle,
} from 'lucide-react';
import type { Lesson, QuizQuestion } from '@/types/curriculum';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface AiTutorPanelProps {
  lesson: Lesson;
  onAiActivityCompleted: () => void;
}

export default function AiTutorPanel({ lesson, onAiActivityCompleted }: AiTutorPanelProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'quiz'>('chat');

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `Merhaba! Ben Bilişim Rehberin. Şu anda **${lesson.grade}. Sınıf · Ders ${lesson.code}** konusundayız. Aklına takılan her şeyi sorabilir veya aşağıdaki hızlı yardımcı butonları kullanabilirsin.`,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoadingChat, setIsLoadingChat] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoadingChat]);

  const sendTutorRequest = async (mode: 'chat' | 'story' | 'notes' | 'scenario', customText?: string) => {
    const userLabel =
      mode === 'story'
        ? 'Bu konuyu kısa bir hikaye veya oyun benzetmesiyle anlatır mısın?'
        : mode === 'notes'
        ? 'Bu ders için yazılıya yönelik kısa ders notları çıkarır mısın?'
        : mode === 'scenario'
        ? 'Bu dersle ilgili yeni bir MEB yazılı senaryosu ve örnek cevabı üretir misin?'
        : (customText ?? '').trim();

    if (!userLabel) return;

    const historySnapshot = messages
      .filter((m) => m.id !== 'welcome' && !m.id.startsWith('welcome-'))
      .map((m) => ({ role: m.role, text: m.text }));

    const nextUserMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: userLabel,
    };

    setMessages((prev) => [...prev, nextUserMsg]);
    if (mode === 'chat') setInputText('');
    setIsLoadingChat(true);
    setChatError(null);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          grade: lesson.grade,
          lessonCode: lesson.code,
          lessonTitle: lesson.title,
          mebOutcome: lesson.mebOutcome,
          lessonSummary: lesson.summary,
          message: userLabel,
          history: historySnapshot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Yapay zeka yanıtı alınamadı.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: String(data.reply || ''),
        },
      ]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Bir bağlantı hatası oluştu.');
    } finally {
      setIsLoadingChat(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setIsLoadingQuiz(true);
    setQuizError(null);
    setQuizSubmitted(false);
    setSelectedOptions({});

    try {
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grade: lesson.grade,
          lessonCode: lesson.code,
          lessonTitle: lesson.title,
          mebOutcome: lesson.mebOutcome,
          lessonSummary: lesson.summary,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Test oluşturulamadı.');
      }

      setQuizQuestions(Array.isArray(data.questions) ? data.questions : []);
    } catch (err) {
      setQuizError(err instanceof Error ? err.message : 'Test yüklenirken hata oluştu.');
    } finally {
      setIsLoadingQuiz(false);
    }
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    onAiActivityCompleted();
  };

  const quizCorrectCount = quizQuestions.filter(
    (q, idx) => selectedOptions[idx] === q.correctIndex
  ).length;

  return (
    <aside
      aria-label="Bilişim Rehberim Yapay Zeka Öğretmeni"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col h-[calc(100vh-8.5rem)] min-h-[540px] max-h-[820px]"
    >
      {/* Panel Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                Bilişim Rehberim (AI Öğretmen)
              </h2>
              <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {lesson.grade}. Sınıf · Ders {lesson.code}
              </div>
            </div>
          </div>

          {activeTab === 'chat' && messages.length > 1 && (
            <button
              type="button"
              onClick={() =>
                setMessages([
                  {
                    id: `welcome-${lesson.id}`,
                    role: 'model',
                    text: `Sohbet temizlendi. **${lesson.grade}. Sınıf · Ders ${lesson.code}** hakkında yeni bir soru sorabilirsin.`,
                  },
                ])
              }
              title="Sohbeti Temizle"
              aria-label="Sohbeti Temizle"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'chat'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Sohbet & Yardımcılar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Kendini Dene (Test)
          </button>
        </div>
      </div>

      {activeTab === 'chat' ? (
        <>
          {/* One-Click Helper Buttons */}
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 space-y-2 shrink-0">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Tek Tıkla Ders Yardımcıları
            </div>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                disabled={isLoadingChat}
                onClick={() => sendTutorRequest('story')}
                className="w-full text-left inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-600 transition-colors disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                <span>Hikayeleştirerek Anlat</span>
              </button>
              <button
                type="button"
                disabled={isLoadingChat}
                onClick={() => sendTutorRequest('notes')}
                className="w-full text-left inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors disabled:opacity-50"
              >
                <BookMarked className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Kısa Ders Notu Çıkar</span>
              </button>
              <button
                type="button"
                disabled={isLoadingChat}
                onClick={() => sendTutorRequest('scenario')}
                className="w-full text-left inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-amber-400 dark:hover:border-amber-600 transition-colors disabled:opacity-50"
              >
                <ClipboardList className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Yeni Açık Uçlu Sınav Senaryosu Üret</span>
              </button>
            </div>
          </div>

          {/* Chat Thread */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {msg.role === 'model' ? (
                    <div className="prose prose-xs dark:prose-invert max-w-none [&_p]:my-1.5 [&_ul]:my-1.5 [&_li]:my-0.5 [&_strong]:font-semibold">
                      <Markdown>{msg.text}</Markdown>
                    </div>
                  ) : (
                    <span>{msg.text}</span>
                  )}
                </div>
              </div>
            ))}

            {isLoadingChat && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Bilişim Rehberin düşünüyor...</span>
                </div>
              </div>
            )}

            {chatError && (
              <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs text-rose-800 dark:text-rose-200">
                {chatError}
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendTutorRequest('chat', inputText);
            }}
            className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 shrink-0"
          >
            <label htmlFor="tutor-chat-input" className="sr-only">
              AI Öğretmene soru sor
            </label>
            <input
              id="tutor-chat-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Bu dersle ilgili bir soru sor..."
              disabled={isLoadingChat}
              className="flex-1 min-w-0 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button
              type="submit"
              disabled={isLoadingChat || !inputText.trim()}
              aria-label="Gönder"
              className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white disabled:opacity-50 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {quizQuestions.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-3 py-8 space-y-4">
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Kendini Dene: {lesson.code} Mini Testi
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Yapay zeka öğretmenin bu dersin MEB kazanımlarına özel 4 adet çoktan seçmeli soru hazırlasın.
                </p>
              </div>

              {quizError && (
                <div className="w-full rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs text-rose-800 dark:text-rose-200">
                  {quizError}
                </div>
              )}

              <button
                type="button"
                disabled={isLoadingQuiz}
                onClick={handleGenerateQuiz}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors disabled:opacity-60"
              >
                {isLoadingQuiz ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sorular Hazırlanıyor...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    4 Soruluk Test Oluştur
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {quizSubmitted && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    Test Sonucun:
                  </span>
                  <span className="text-sm font-bold text-sky-700 dark:text-sky-400 tabular-nums">
                    {quizCorrectCount} / {quizQuestions.length} Doğru
                  </span>
                </div>
              )}

              {quizQuestions.map((q, qIdx) => {
                const chosen = selectedOptions[qIdx];
                return (
                  <div
                    key={qIdx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 p-3.5 space-y-2.5"
                  >
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const isCorrect = q.correctIndex === optIdx;

                        let styleClass =
                          'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-sky-400';

                        if (!quizSubmitted && isSelected) {
                          styleClass =
                            'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200';
                        } else if (quizSubmitted) {
                          if (isCorrect) {
                            styleClass =
                              'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                          } else if (isSelected && !isCorrect) {
                            styleClass =
                              'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() =>
                              setSelectedOptions((prev) => ({ ...prev, [qIdx]: optIdx }))
                            }
                            className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors flex items-center justify-between gap-2 ${styleClass}`}
                          >
                            <span>{opt}</span>
                            {quizSubmitted && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                            )}
                            {quizSubmitted && isSelected && !isCorrect && (
                              <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-1.5 border-t border-slate-200 dark:border-slate-700">
                        <strong className="text-slate-900 dark:text-white">Açıklama: </strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {!quizSubmitted ? (
                  <button
                    type="button"
                    disabled={Object.keys(selectedOptions).length < quizQuestions.length}
                    onClick={handleSubmitQuiz}
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 transition-colors"
                  >
                    Cevapları Kontrol Et ({Object.keys(selectedOptions).length}/{quizQuestions.length})
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isLoadingQuiz}
                    onClick={handleGenerateQuiz}
                    className="w-full py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white disabled:opacity-50 transition-colors"
                  >
                    {isLoadingQuiz ? 'Yeni Sorular Hazırlanıyor...' : 'Yeni 4 Soru Üret'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
