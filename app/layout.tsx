import type { Metadata } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Bilişim Durağı — Ortaokul Bilişim Teknolojileri ve Yazılım',
  description:
    'MEB müfredatına uyumlu 5, 6, 7 ve 8. sınıf Bilişim Teknolojileri ve Yazılım dersleri, etkileşimli laboratuvarlar, yazılı hazırlık senaryoları ve yapay zeka öğretmeni.',
  openGraph: {
    title: 'Bilişim Durağı — Ortaokul Bilişim Teknolojileri ve Yazılım',
    description:
      '5, 6, 7 ve 8. sınıflar için etkileşimli bilişim laboratuvarları, MEB yazılı hazırlık soruları ve yapay zeka destekli öğrenme platformu.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bilişim Durağı',
    description:
      'Ortaokul Bilişim Teknolojileri ve Yazılım öğrenme platformu.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200"
      >
        {children}
      </body>
    </html>
  );
}
