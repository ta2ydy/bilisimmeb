'use client';

import React, { useState } from 'react';
import { CheckCircle2, Cpu, FileCode2, HardDrive, Monitor, MousePointerClick, RotateCcw, XCircle } from 'lucide-react';

type HardwareCategory = 'giris' | 'islem' | 'depolama' | 'cikis';

interface HardwareItem {
  id: string;
  name: string;
  hint: string;
  category: HardwareCategory;
  explanation: string;
}

const HARDWARE_ITEMS: HardwareItem[] = [
  {
    id: 'klavye',
    name: 'Klavye',
    hint: 'Tuşlara basarak harf ve sayı gönderir.',
    category: 'giris',
    explanation: 'Klavye dış dünyadan bilgisayara karakter verisi aktardığı için giriş birimidir.',
  },
  {
    id: 'cpu',
    name: 'İşlemci (CPU)',
    hint: 'Komutları ve hesaplamaları yürütür.',
    category: 'islem',
    explanation: 'İşlemci tüm mantıksal ve matematiksel işlemleri yürüten ana işlem birimidir.',
  },
  {
    id: 'ssd',
    name: 'SSD Disk',
    hint: 'Dosyaları elektrik kesilse bile kalıcı saklar.',
    category: 'depolama',
    explanation: 'SSD verileri kalıcı olarak sakladığı için depolama birimidir.',
  },
  {
    id: 'yazici',
    name: 'Yazıcı',
    hint: 'Dijital belgeyi kâğıda aktarır.',
    category: 'cikis',
    explanation: 'Yazıcı bilgisayardaki bilgiyi dışarıya fiziksel çıktı olarak verdiği için çıkış birimidir.',
  },
  {
    id: 'mikrofon',
    name: 'Mikrofon',
    hint: 'Ses dalgalarını dijital veriye çevirir.',
    category: 'giris',
    explanation: 'Mikrofon sesi bilgisayara aktardığı için giriş birimidir.',
  },
  {
    id: 'monitor',
    name: 'Monitör',
    hint: 'Görüntü ve metinleri ekrana yansıtır.',
    category: 'cikis',
    explanation: 'Monitör işlenen bilgiyi kullanıcıya görsel olarak sunduğu için çıkış birimidir.',
  },
  {
    id: 'ram',
    name: 'RAM Bellek',
    hint: 'Açık programları geçici ve hızlı tutar.',
    category: 'depolama',
    explanation: 'RAM geçici bellek olarak verileri tutan iç depolama/bellek birimidir.',
  },
  {
    id: 'kamera',
    name: 'Web Kamerası',
    hint: 'Görüntü yakalayıp bilgisayara iletir.',
    category: 'giris',
    explanation: 'Web kamerası görüntüyü bilgisayara aktardığı için giriş birimidir.',
  },
];

const HARDWARE_CATEGORIES: { id: HardwareCategory; label: string }[] = [
  { id: 'giris', label: 'Giriş Birimi' },
  { id: 'islem', label: 'İşlem Birimi' },
  { id: 'depolama', label: 'Depolama / Bellek' },
  { id: 'cikis', label: 'Çıkış Birimi' },
];

type FileCategory = 'belge' | 'gorsel' | 'ses' | 'video' | 'arsiv' | 'kod';

interface ExtensionItem {
  id: string;
  filename: string;
  category: FileCategory;
  explanation: string;
}

const EXTENSION_ITEMS: ExtensionItem[] = [
  {
    id: 'ext1',
    filename: 'fen_projesi.pdf',
    category: 'belge',
    explanation: '.pdf taşınabilir belge formatıdır ve düzeni bozulmadan açılır.',
  },
  {
    id: 'ext2',
    filename: 'okul_logosu.png',
    category: 'gorsel',
    explanation: '.png şeffaf arka plan destekleyen bir resim/görsel uzantısıdır.',
  },
  {
    id: 'ext3',
    filename: 'siir_kaydi.mp3',
    category: 'ses',
    explanation: '.mp3 yaygın kullanılan sıkıştırılmış ses dosyası uzantısıdır.',
  },
  {
    id: 'ext4',
    filename: 'deney_ozeti.mp4',
    category: 'video',
    explanation: '.mp4 hem görüntü hem ses içeren video dosyası uzantısıdır.',
  },
  {
    id: 'ext5',
    filename: 'odev_paketi.zip',
    category: 'arsiv',
    explanation: '.zip birden çok dosyayı daha az yer kaplayacak şekilde paketler.',
  },
  {
    id: 'ext6',
    filename: 'hesaplama.py',
    category: 'kod',
    explanation: '.py Python programlama dili ile yazılmış kaynak kod dosyasıdır.',
  },
];

const FILE_CATEGORIES: { id: FileCategory; label: string }[] = [
  { id: 'belge', label: 'Belge' },
  { id: 'gorsel', label: 'Görsel' },
  { id: 'ses', label: 'Ses' },
  { id: 'video', label: 'Video' },
  { id: 'arsiv', label: 'Sıkıştırılmış Arşiv' },
  { id: 'kod', label: 'Program Kodu' },
];

export default function Grade5Lab() {
  const [activeTab, setActiveTab] = useState<'hardware' | 'extensions'>('hardware');

  // Hardware quiz state
  const [hwAnswers, setHwAnswers] = useState<Record<string, HardwareCategory>>({});
  const [selectedHwId, setSelectedHwId] = useState<string>(HARDWARE_ITEMS[0].id);

  // Extension quiz state
  const [extAnswers, setExtAnswers] = useState<Record<string, FileCategory>>({});
  const [selectedExtId, setSelectedExtId] = useState<string>(EXTENSION_ITEMS[0].id);

  const selectedHw = HARDWARE_ITEMS.find((item) => item.id === selectedHwId) ?? HARDWARE_ITEMS[0];
  const hwCorrectCount = HARDWARE_ITEMS.filter((item) => hwAnswers[item.id] === item.category).length;

  const selectedExt = EXTENSION_ITEMS.find((item) => item.id === selectedExtId) ?? EXTENSION_ITEMS[0];
  const extCorrectCount = EXTENSION_ITEMS.filter((item) => extAnswers[item.id] === item.category).length;

  const handleAssignHw = (cat: HardwareCategory) => {
    setHwAnswers((prev) => ({ ...prev, [selectedHw.id]: cat }));
  };

  const handleAssignExt = (cat: FileCategory) => {
    setExtAnswers((prev) => ({ ...prev, [selectedExt.id]: cat }));
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab('hardware')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'hardware'
                ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Cpu className="w-4 h-4" />
            Donanım Sınıflandırma
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('extensions')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'extensions'
                ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            Dosya Uzantısı Eşleştirme
          </button>
        </div>

        <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400 tabular-nums">
          <span>
            Doğru:{' '}
            <strong className="text-slate-900 dark:text-slate-100">
              {activeTab === 'hardware'
                ? `${hwCorrectCount} / ${HARDWARE_ITEMS.length}`
                : `${extCorrectCount} / ${EXTENSION_ITEMS.length}`}
            </strong>
          </span>
          <button
            type="button"
            onClick={() => (activeTab === 'hardware' ? setHwAnswers({}) : setExtAnswers({}))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Sıfırla
          </button>
        </div>
      </div>

      {activeTab === 'hardware' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Selectable hardware list */}
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              1. Adım: Listeden bir donanım parçası seç
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {HARDWARE_ITEMS.map((item) => {
                const chosen = hwAnswers[item.id];
                const isCorrect = chosen === item.category;
                const isSelected = item.id === selectedHw.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedHwId(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/40 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{item.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{item.hint}</div>
                    </div>
                    {chosen && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            Doğru
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            Tekrar Dene
                          </>
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Classification Pad */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-5 space-y-5">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                2. Adım: Seçili donanımın görev grubunu işaretle
              </p>
              <div className="mt-2 flex items-center gap-3">
                <HardDrive className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{selectedHw.name}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{selectedHw.hint}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HARDWARE_CATEGORIES.map((cat) => {
                const isChosen = hwAnswers[selectedHw.id] === cat.id;
                const isRightChoice = selectedHw.category === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleAssignHw(cat.id)}
                    className={`px-4 py-3 rounded-lg border text-left text-sm font-medium transition-colors flex items-center justify-between gap-2 ${
                      isChosen
                        ? isRightChoice
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                          : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-600'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <MousePointerClick className="w-4 h-4 opacity-60 shrink-0" />
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 min-h-[56px]">
              {hwAnswers[selectedHw.id] ? (
                hwAnswers[selectedHw.id] === selectedHw.category ? (
                  <div className="flex items-start gap-2.5 text-sm text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Harika! Doğru sınıflandırdın. </span>
                      <span>{selectedHw.explanation}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 text-sm text-rose-800 dark:text-rose-300">
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Henüz doğru grup değil. </span>
                      <span>
                        İpucu: Verinin bilgisayara mı girdiğini, içeride mi işlendiğini/saklandığını yoksa kullanıcıya mı
                        sunulduğunu düşün.
                      </span>
                    </div>
                  </div>
                )
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Yukarıdaki dört birimden birine tıklayarak anında geri bildirim alabilirsin.
                </p>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: File list */}
          <div className="lg:col-span-5 space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              1. Adım: İncelemek istediğin dosyayı seç
            </p>
            <div className="space-y-2">
              {EXTENSION_ITEMS.map((item) => {
                const chosen = extAnswers[item.id];
                const isCorrect = chosen === item.category;
                const isSelected = item.id === selectedExt.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedExtId(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/40 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span className="font-mono text-sm font-medium truncate">{item.filename}</span>
                    {chosen && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium shrink-0 ${
                          isCorrect
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            Doğru
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" />
                            Yanlış
                          </>
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Extension Category Picker */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-5 space-y-5">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                2. Adım: Bu dosya hangi türe aittir?
              </p>
              <div className="mt-2 flex items-center gap-3">
                <Monitor className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
                <h4 className="font-mono text-lg font-semibold text-slate-900 dark:text-white">
                  {selectedExt.filename}
                </h4>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FILE_CATEGORIES.map((cat) => {
                const isChosen = extAnswers[selectedExt.id] === cat.id;
                const isRightChoice = selectedExt.category === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleAssignExt(cat.id)}
                    className={`px-4 py-3 rounded-lg border text-left text-sm font-medium transition-colors flex items-center justify-between gap-2 ${
                      isChosen
                        ? isRightChoice
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                          : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-sky-400 dark:hover:border-sky-600'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <MousePointerClick className="w-4 h-4 opacity-60 shrink-0" />
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 min-h-[56px]">
              {extAnswers[selectedExt.id] ? (
                extAnswers[selectedExt.id] === selectedExt.category ? (
                  <div className="flex items-start gap-2.5 text-sm text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Doğru eşleştirme! </span>
                      <span>{selectedExt.explanation}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 text-sm text-rose-800 dark:text-rose-300">
                    <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold">Bu uzantı farklı bir kategoriye ait. </span>
                      <span>Dosya adının noktadan sonraki kısmına dikkat ederek yeniden dene.</span>
                    </div>
                  </div>
                )
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Noktadan sonraki uzantıya bakarak dosya türünü seç.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
