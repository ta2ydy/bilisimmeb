'use client';

import React, { useEffect, useState } from 'react';
import { BookA, Search, X } from 'lucide-react';
import { glossaryItems } from '@/data/glossary';
import type { GradeLevel } from '@/types/curriculum';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GlossaryModal({ isOpen, onClose }: GlossaryModalProps) {
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalized = query.trim().toLocaleLowerCase('tr-TR');
  const filtered = glossaryItems.filter((item) => {
    const matchesGrade = gradeFilter === 'all' || item.grade === gradeFilter;
    const matchesQuery =
      !normalized ||
      item.term.toLocaleLowerCase('tr-TR').includes(normalized) ||
      item.definition.toLocaleLowerCase('tr-TR').includes(normalized) ||
      item.category.toLocaleLowerCase('tr-TR').includes(normalized);
    return matchesGrade && matchesQuery;
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BookA className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <div>
              <h2 id="glossary-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
                Bilişim Sözlüğü
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {filtered.length} kavram listeleniyor
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sözlüğü Kapat"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Filter */}
        <div className="px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Kavram veya tanım ara (örn: Algoritma, DNS, HTML, IoT)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 5, 6, 7, 8] as const).map((g) => (
              <button
                key={String(g)}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  gradeFilter === g
                    ? 'bg-sky-600 text-white'
                    : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {g === 'all' ? 'Tüm Sınıflar' : `${g}. Sınıf`}
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm text-center text-slate-500 dark:text-slate-400 py-8">
              Aramana uygun bir bilişim kavramı bulunamadı.
            </p>
          ) : (
            filtered.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.term}</h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span>{item.grade}. Sınıf</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.category}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.definition}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300">Örnek: </strong>
                  {item.example}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
