'use client';

import React from 'react';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
      <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
        <div className="text-sm font-semibold text-rose-600 dark:text-rose-400">Beklenmeyen Bir Hata Oluştu</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Sayfa yüklenirken bir sorun oluştu
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Sayfayı yeniden yükleyerek Bilişim Durağı çalışmalarına devam edebilirsin.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors"
        >
          Tekrar Dene
        </button>
      </div>
    </div>
  );
}
