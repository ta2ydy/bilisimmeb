import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-6">
      <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
        <div className="text-sm font-semibold text-sky-600 dark:text-sky-400">404 · Sayfa Bulunamadı</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Aradığın sayfaya ulaşılamadı
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Bu ders veya bağlantı taşınmış olabilir. Ana öğrenme ekranına dönerek çalışmalarına devam edebilirsin.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl bg-sky-600 hover:bg-sky-700 text-white transition-colors"
        >
          Ana Sayfaya Dön
        </Link>
      </div>
    </div>
  );
}
