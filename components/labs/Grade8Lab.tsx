'use client';

import React, { useEffect, useState } from 'react';
import { BrainCircuit, CheckCircle2, Play, RotateCcw, StepForward, Terminal } from 'lucide-react';

type TracerProgramId = 'discount' | 'loopFunc';

interface TraceStep {
  line: number;
  vars: Record<string, string>;
  output: string | null;
  note: string;
}

function buildDiscountTrace(price: number): { lines: string[]; steps: TraceStep[] } {
  const lines = [
    `tutar = ${price}`,
    'if tutar >= 200:',
    '    indirim = 30',
    'else:',
    '    indirim = 0',
    'odenecek = tutar - indirim',
    'print("Ödenecek:", odenecek)',
  ];

  const hasDiscount = price >= 200;
  const discount = hasDiscount ? 30 : 0;
  const finalPrice = price - discount;

  const steps: TraceStep[] = [
    {
      line: 0,
      vars: { tutar: String(price) },
      output: null,
      note: `tutar değişkenine ${price} tam sayısı atandı.`,
    },
    {
      line: 1,
      vars: { tutar: String(price) },
      output: null,
      note: `Koşul kontrolü: ${price} >= 200 sonucu ${hasDiscount ? 'True (Doğru)' : 'False (Yanlış)'}.`,
    },
    hasDiscount
      ? {
          line: 2,
          vars: { tutar: String(price), indirim: '30' },
          output: null,
          note: 'Koşul doğru olduğu için indirim = 30 satırı çalıştı.',
        }
      : {
          line: 4,
          vars: { tutar: String(price), indirim: '0' },
          output: null,
          note: 'Koşul yanlış olduğu için else bloğundaki indirim = 0 satırı çalıştı.',
        },
    {
      line: 5,
      vars: { tutar: String(price), indirim: String(discount), odenecek: String(finalPrice) },
      output: null,
      note: `odenecek değişkeni ${price} - ${discount} = ${finalPrice} olarak hesaplandı.`,
    },
    {
      line: 6,
      vars: { tutar: String(price), indirim: String(discount), odenecek: String(finalPrice) },
      output: `Ödenecek: ${finalPrice}`,
      note: 'Sonuç print() komutuyla ekrana yazdırıldı.',
    },
  ];

  return { lines, steps };
}

function buildLoopFuncTrace(): { lines: string[]; steps: TraceStep[] } {
  const lines = [
    'def iki_kati(sayi):',
    '    return sayi * 2',
    'toplam = 0',
    'for n in range(1, 4):',
    '    toplam = toplam + iki_kati(n)',
    'print("Sonuç:", toplam)',
  ];

  const steps: TraceStep[] = [
    { line: 0, vars: {}, output: null, note: 'iki_kati(sayi) fonksiyonu belleğe tanımlandı.' },
    { line: 2, vars: { toplam: '0' }, output: null, note: 'toplam başlangıç değeri 0 olarak ayarlandı.' },
    { line: 3, vars: { toplam: '0', n: '1' }, output: null, note: 'Döngü 1. tur: n = 1 değerini aldı.' },
    {
      line: 4,
      vars: { toplam: '2', n: '1', 'iki_kati(1)': '2' },
      output: null,
      note: 'iki_kati(1) -> 2 döndürdü, toplam = 0 + 2 = 2 oldu.',
    },
    { line: 3, vars: { toplam: '2', n: '2' }, output: null, note: 'Döngü 2. tur: n = 2 değerini aldı.' },
    {
      line: 4,
      vars: { toplam: '6', n: '2', 'iki_kati(2)': '4' },
      output: null,
      note: 'iki_kati(2) -> 4 döndürdü, toplam = 2 + 4 = 6 oldu.',
    },
    { line: 3, vars: { toplam: '6', n: '3' }, output: null, note: 'Döngü 3. tur: n = 3 değerini aldı.' },
    {
      line: 4,
      vars: { toplam: '12', n: '3', 'iki_kati(3)': '6' },
      output: null,
      note: 'iki_kati(3) -> 6 döndürdü, toplam = 6 + 6 = 12 oldu.',
    },
    {
      line: 5,
      vars: { toplam: '12' },
      output: 'Sonuç: 12',
      note: 'range(1, 4) bitti (4 dahil değil). Ekrana "Sonuç: 12" yazdırıldı.',
    },
  ];

  return { lines, steps };
}

type MaterialClass = 'plastik' | 'cam';

interface TrainingSample {
  id: string;
  name: string;
  weightGrams: number;
  transparency: number;
  userLabel: MaterialClass | null;
}

const INITIAL_SAMPLES: TrainingSample[] = [
  { id: 's1', name: 'Örnek 1 (Su Şişesi)', weightGrams: 22, transparency: 80, userLabel: 'plastik' },
  { id: 's2', name: 'Örnek 2 (Soda Şişesi)', weightGrams: 185, transparency: 92, userLabel: 'cam' },
  { id: 's3', name: 'Örnek 3 (Ayran Kutusu)', weightGrams: 18, transparency: 35, userLabel: 'plastik' },
  { id: 's4', name: 'Örnek 4 (Kavanoz)', weightGrams: 240, transparency: 88, userLabel: 'cam' },
  { id: 's5', name: 'Örnek 5 (Meyve Suyu Şişesi)', weightGrams: 28, transparency: 72, userLabel: 'plastik' },
  { id: 's6', name: 'Örnek 6 (Zeytinyağı Şişesi)', weightGrams: 310, transparency: 65, userLabel: 'cam' },
];

export default function Grade8Lab() {
  const [activeTab, setActiveTab] = useState<'tracer' | 'ai'>('tracer');

  // Code Tracer state
  const [programId, setProgramId] = useState<TracerProgramId>('discount');
  const [inputPrice, setInputPrice] = useState<number>(250);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const trace =
    programId === 'discount' ? buildDiscountTrace(inputPrice) : buildLoopFuncTrace();
  const currentStep = trace.steps[Math.min(stepIndex, trace.steps.length - 1)];

  useEffect(() => {
    if (!isPlaying || stepIndex >= trace.steps.length - 1) return;
    const timer = setTimeout(() => {
      setStepIndex((i) => {
        const next = Math.min(trace.steps.length - 1, i + 1);
        if (next >= trace.steps.length - 1) {
          setIsPlaying(false);
        }
        return next;
      });
    }, 1000);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, trace.steps.length]);

  // AI Classification Simulation State
  const [samples, setSamples] = useState<TrainingSample[]>(INITIAL_SAMPLES);
  const [isTrained, setIsTrained] = useState<boolean>(true);
  const [testWeight, setTestWeight] = useState<number>(190);
  const [testTransparency, setTestTransparency] = useState<number>(85);

  const plasticSamples = samples.filter((s) => s.userLabel === 'plastik');
  const camSamples = samples.filter((s) => s.userLabel === 'cam');
  const isImbalanced =
    plasticSamples.length === 0 ||
    camSamples.length === 0 ||
    Math.abs(plasticSamples.length - camSamples.length) >= 3;

  const setSampleLabel = (id: string, label: MaterialClass) => {
    setIsTrained(false);
    setSamples((prev) => prev.map((s) => (s.id === id ? { ...s, userLabel: label } : s)));
  };

  const applyBiasedDataset = () => {
    setIsTrained(false);
    setSamples((prev) =>
      prev.map((s, idx) => ({
        ...s,
        userLabel: idx < 5 ? 'plastik' : 'cam',
      }))
    );
  };

  const resetBalancedDataset = () => {
    setSamples(INITIAL_SAMPLES);
    setIsTrained(true);
  };

  // Nearest-centroid simple classifier based on labeled samples
  const computePrediction = () => {
    if (plasticSamples.length === 0 && camSamples.length === 0) {
      return { predicted: 'Belirsiz', confidence: 0, reason: 'Önce en az birer eğitim örneği etiketlemelisin.' };
    }
    if (plasticSamples.length === 0) {
      return {
        predicted: 'Cam Şişe',
        confidence: 95,
        reason: 'Eğitim verisinde hiç Plastik örneği olmadığı için model her nesneyi Cam sanıyor (Veri Önyargısı!).',
      };
    }
    if (camSamples.length === 0) {
      return {
        predicted: 'Plastik Şişe',
        confidence: 95,
        reason: 'Eğitim verisinde hiç Cam örneği olmadığı için model her nesneyi Plastik sanıyor (Veri Önyargısı!).',
      };
    }

    const avgPWeight = plasticSamples.reduce((a, b) => a + b.weightGrams, 0) / plasticSamples.length;
    const avgPTrans = plasticSamples.reduce((a, b) => a + b.transparency, 0) / plasticSamples.length;
    const avgCWeight = camSamples.reduce((a, b) => a + b.weightGrams, 0) / camSamples.length;
    const avgCTrans = camSamples.reduce((a, b) => a + b.transparency, 0) / camSamples.length;

    const distP = Math.hypot((testWeight - avgPWeight) / 300, (testTransparency - avgPTrans) / 100);
    const distC = Math.hypot((testWeight - avgCWeight) / 300, (testTransparency - avgCTrans) / 100);

    const predicted = distP <= distC ? 'Plastik Şişe' : 'Cam Şişe';
    const total = distP + distC || 1;
    const ratio = predicted === 'Plastik Şişe' ? distC / total : distP / total;
    const confidence = Math.min(99, Math.max(51, Math.round(ratio * 100)));

    return {
      predicted,
      confidence,
      reason: `Ağırlık (${testWeight}g) ve şeffaflık (%${testTransparency}) değerleri ${predicted} merkezine daha yakın bulundu.`,
    };
  };

  const prediction = computePrediction();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab('tracer')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'tracer'
                ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Terminal className="w-4 h-4" />
            Adım Adım Kod İzleyici (Code Tracer)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ai')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'ai'
                ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            Yapay Zeka Sınıflandırma Simülasyonu
          </button>
        </div>
      </div>

      {activeTab === 'tracer' ? (
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setProgramId('discount');
                  setStepIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  programId === 'discount'
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                Koşullu İndirim Kodu
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setProgramId('loopFunc');
                  setStepIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  programId === 'loopFunc'
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                Fonksiyon & Döngü Kodu
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (stepIndex >= trace.steps.length - 1) setStepIndex(0);
                  setIsPlaying((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5" />
                {isPlaying ? 'Duraklat' : 'Otomatik Oynat'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex((i) => (i >= trace.steps.length - 1 ? 0 : i + 1));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <StepForward className="w-3.5 h-3.5" />
                Sonraki Satır
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIndex(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Baştan
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Code Panel */}
            <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 space-y-2">
              {programId === 'discount' && (
                <div className="flex items-center justify-between gap-3 pb-3 mb-2 border-b border-slate-800">
                  <label htmlFor="price-input-slider" className="text-xs text-slate-300">
                    Alışveriş Tutarı (tutar):
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      id="price-input-slider"
                      type="range"
                      min={50}
                      max={400}
                      step={50}
                      value={inputPrice}
                      onChange={(e) => {
                        setInputPrice(Number(e.target.value));
                        setStepIndex(0);
                        setIsPlaying(false);
                      }}
                      className="accent-amber-500"
                    />
                    <span className="font-mono text-xs text-amber-400 font-semibold tabular-nums">
                      {inputPrice} TL
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-1 font-mono text-xs sm:text-sm">
                {trace.lines.map((line, idx) => {
                  const isCurrent = currentStep.line === idx;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 px-2.5 py-1.5 rounded-md transition-colors ${
                        isCurrent ? 'bg-amber-500/20 text-amber-200' : 'text-slate-300'
                      }`}
                    >
                      <span className="w-5 text-right text-slate-500 select-none tabular-nums">
                        {idx + 1}
                      </span>
                      <pre className="whitespace-pre overflow-x-auto">{line}</pre>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Variable State & Console */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Bellek (Değişkenler)
                  </h4>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Adım {stepIndex + 1} / {trace.steps.length}
                  </span>
                </div>

                {Object.keys(currentStep.vars).length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">Henüz değişken oluşturulmadı.</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5 tabular-nums">
                    {Object.entries(currentStep.vars).map(([k, v]) => (
                      <div
                        key={k}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2"
                      >
                        <div className="font-mono text-xs text-slate-500 dark:text-slate-400">{k}</div>
                        <div className="font-mono text-sm font-semibold text-amber-700 dark:text-amber-400">
                          {v}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
                  {currentStep.note}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 text-slate-200">
                <div className="text-xs font-medium text-slate-400 mb-1.5">Ekran Çıktısı (Console)</div>
                <div className="font-mono text-sm text-emerald-400 min-h-[24px]">
                  {currentStep.output ?? 'Henüz çıktı üretilmedi...'}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Training Data Labeling */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                1. Adım: Eğitim örneklerini etiketle (Ağırlık ve Şeffaflık değerlerine bak)
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={applyBiasedDataset}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors"
                >
                  Önyargılı Veri Dene
                </button>
                <button
                  type="button"
                  onClick={resetBalancedDataset}
                  className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Dengeli Veriye Dön
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {samples.map((sample) => (
                <div
                  key={sample.id}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white">{sample.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Ağırlık: {sample.weightGrams}g · Şeffaflık: %{sample.transparency}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setSampleLabel(sample.id, 'plastik')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                        sample.userLabel === 'plastik'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Plastik
                    </button>
                    <button
                      type="button"
                      onClick={() => setSampleLabel(sample.id, 'cam')}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                        sample.userLabel === 'cam'
                          ? 'bg-emerald-600 text-white'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Cam
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                Plastik: {plasticSamples.length} örnek · Cam: {camSamples.length} örnek
              </span>
              <button
                type="button"
                onClick={() => setIsTrained(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                Modeli Eğit
              </button>
            </div>
          </div>

          {/* Live Test Panel */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-5 space-y-4">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              2. Adım: Yeni Bir Nesneyi Test Et
            </h4>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="ai-weight-slider" className="text-slate-700 dark:text-slate-300">
                    Test Nesnesi Ağırlığı:
                  </label>
                  <span className="font-mono text-slate-900 dark:text-white tabular-nums">{testWeight} g</span>
                </div>
                <input
                  id="ai-weight-slider"
                  type="range"
                  min={10}
                  max={350}
                  value={testWeight}
                  onChange={(e) => setTestWeight(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <label htmlFor="ai-trans-slider" className="text-slate-700 dark:text-slate-300">
                    Işık Şeffaflığı:
                  </label>
                  <span className="font-mono text-slate-900 dark:text-white tabular-nums">%{testTransparency}</span>
                </div>
                <input
                  id="ai-trans-slider"
                  type="range"
                  min={20}
                  max={100}
                  value={testTransparency}
                  onChange={(e) => setTestTransparency(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              {!isTrained ? (
                <p className="text-sm text-amber-700 dark:text-amber-300 font-medium">
                  Etiketlerde değişiklik yaptın. Yeni sonucu görmek için &quot;Modeli Eğit&quot; butonuna bas!
                </p>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500 dark:text-slate-400">Yapay Zeka Tahmini:</span>
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {prediction.predicted} (%{prediction.confidence} güven)
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{prediction.reason}</p>
                  {isImbalanced && (
                    <div className="rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200">
                      <strong>Veri Önyargısı Uyarısı:</strong> Eğitim verisindeki sınıf dağılımı dengesiz. Eksik
                      örnekli sınıflar hatalı tahmin edilebilir!
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
