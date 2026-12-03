'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  GitBranch,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  StepForward,
  XCircle,
} from 'lucide-react';

const COMMON_WEAK = ['123456', '12345678', 'qwerty', 'password', 'parola', 'sifre', 'abcdef', '000000'];

type FlowScenario = 'gradeCheck' | 'loopSum';

export default function Grade6Lab() {
  const [activeTab, setActiveTab] = useState<'password' | 'flowchart'>('password');

  // Password Strength State
  const [password, setPassword] = useState('Okul2026');
  const [showPassword, setShowPassword] = useState(true);

  const hasLength = password.length >= 10;
  const hasMinLength = password.length >= 8;
  const hasUpper = /[A-ZÇĞİÖŞÜ]/.test(password);
  const hasLower = /[a-zçğıöşü]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9ÇĞİÖŞÜçğıöşü\s]/.test(password);
  const notCommon =
    password.length > 0 && !COMMON_WEAK.some((weak) => password.toLowerCase().includes(weak));

  const checks = [
    { label: 'En az 8 karakter (ideal 10+)', passed: hasMinLength },
    { label: 'Büyük harf içeriyor (A-Z)', passed: hasUpper },
    { label: 'Küçük harf içeriyor (a-z)', passed: hasLower },
    { label: 'Rakam içeriyor (0-9)', passed: hasNumber },
    { label: 'Özel sembol içeriyor (! ? @ # *)', passed: hasSymbol },
    { label: 'Yaygın tahmin kalıbı yok', passed: notCommon },
  ];

  const rawScore =
    (hasMinLength ? 1 : 0) +
    (hasLength ? 1 : 0) +
    (hasUpper ? 1 : 0) +
    (hasLower ? 1 : 0) +
    (hasNumber ? 1 : 0) +
    (hasSymbol ? 1 : 0);

  const effectiveScore = !notCommon || password.length === 0 ? 1 : rawScore;

  const strengthInfo =
    password.length === 0
      ? { label: 'Parola Girilmedi', width: '0%', barColor: 'bg-slate-300 dark:bg-slate-700', crackTime: '—' }
      : effectiveScore <= 2
      ? { label: 'Çok Zayıf', width: '25%', barColor: 'bg-rose-500', crackTime: 'Saniyeler içinde kırılabilir' }
      : effectiveScore <= 4
      ? { label: 'Orta Düzey', width: '55%', barColor: 'bg-amber-500', crackTime: 'Birkaç saat / gün içinde kırılabilir' }
      : effectiveScore === 5
      ? { label: 'Güçlü', width: '80%', barColor: 'bg-sky-500', crackTime: 'Aylar süren deneme gerektirir' }
      : { label: 'Çok Güçlü', width: '100%', barColor: 'bg-emerald-500', crackTime: 'Yıllarca kırılamaz düzeyde güvenli' };

  // Flowchart Simulator State
  const [scenario, setScenario] = useState<FlowScenario>('gradeCheck');
  const [examScore, setExamScore] = useState<number>(68);
  const [flowStep, setFlowStep] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(false);

  // Loop scenario simulation states (1 to 3 counter)
  // Steps: 0: Start, 1: Init sayac=1, toplam=0, 2: Check sayac<=3 (1<=3 True), 3: toplam=1, sayac=2,
  // 4: Check sayac<=3 (2<=3 True), 5: toplam=3, sayac=3, 6: Check sayac<=3 (3<=3 True), 7: toplam=6, sayac=4,
  // 8: Check sayac<=3 (4<=3 False), 9: Print toplam=6, 10: End
  const maxStep = scenario === 'gradeCheck' ? 4 : 10;

  const resetFlow = (nextScenario?: FlowScenario) => {
    setIsAutoPlaying(false);
    setFlowStep(0);
    if (nextScenario) setScenario(nextScenario);
  };

  useEffect(() => {
    if (!isAutoPlaying || flowStep >= maxStep) return;
    const timer = setTimeout(() => {
      setFlowStep((prev) => {
        const next = Math.min(maxStep, prev + 1);
        if (next >= maxStep) {
          setIsAutoPlaying(false);
        }
        return next;
      });
    }, 950);
    return () => clearTimeout(timer);
  }, [isAutoPlaying, flowStep, maxStep]);

  const getLoopState = (step: number) => {
    if (step === 0) return { activeNode: 'start', sayac: '—', toplam: '—', output: 'Hazır' };
    if (step === 1) return { activeNode: 'init', sayac: '1', toplam: '0', output: 'Değişkenler başlatıldı' };
    if (step === 2) return { activeNode: 'cond', sayac: '1', toplam: '0', output: '1 <= 3 doğru → Döngüye gir' };
    if (step === 3) return { activeNode: 'body', sayac: '2', toplam: '1', output: 'toplam=1, sayac=2 oldu' };
    if (step === 4) return { activeNode: 'cond', sayac: '2', toplam: '1', output: '2 <= 3 doğru → Döngüye gir' };
    if (step === 5) return { activeNode: 'body', sayac: '3', toplam: '3', output: 'toplam=3, sayac=3 oldu' };
    if (step === 6) return { activeNode: 'cond', sayac: '3', toplam: '3', output: '3 <= 3 doğru → Döngüye gir' };
    if (step === 7) return { activeNode: 'body', sayac: '4', toplam: '6', output: 'toplam=6, sayac=4 oldu' };
    if (step === 8) return { activeNode: 'cond', sayac: '4', toplam: '6', output: '4 <= 3 yanlış → Döngüden çık' };
    if (step === 9) return { activeNode: 'print', sayac: '4', toplam: '6', output: 'Ekrana yazıldı: Toplam = 6' };
    return { activeNode: 'end', sayac: '4', toplam: '6', output: 'Program başarıyla tamamlandı' };
  };

  const loopState = getLoopState(flowStep);
  const passedExam = examScore >= 50;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab('password')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'password'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Parola Gücü Ölçer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('flowchart')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'flowchart'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            Akış Şeması Simülatörü
          </button>
        </div>
      </div>

      {activeTab === 'password' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label
                htmlFor="lab6-password-input"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Denemek için bir parola yaz (gerçek parolanı yazma):
              </label>
              <div className="relative flex items-center">
                <input
                  id="lab6-password-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Örn: MaviGokyuzu!2026"
                  className="w-full px-4 py-2.5 pr-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Parolayı gizle' : 'Parolayı göster'}
                  className="absolute right-2.5 p-1.5 rounded-md text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Quick sample presets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Hızlı örnekler:</span>
              {['123456', 'Bilisim6', 'Yildiz!2026?'].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setPassword(sample)}
                  className="px-2.5 py-1 text-xs font-mono rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-emerald-500 transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>

            {/* Strength Meter */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-300">Güvenlik Seviyesi:</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                  {effectiveScore >= 5 ? (
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  )}
                  {strengthInfo.label}
                </span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-200 ${strengthInfo.barColor}`}
                  style={{ width: strengthInfo.width }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                <span>Karakter sayısı: {password.length}</span>
                <span>Tahmini direnç: {strengthInfo.crackTime}</span>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-4 space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Güçlü Parola Ölçütleri</h4>
            <ul className="space-y-2.5">
              {checks.map((item) => (
                <li key={item.label} className="flex items-center gap-2.5 text-sm">
                  {item.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-slate-400 dark:text-slate-600 shrink-0" />
                  )}
                  <span
                    className={
                      item.passed
                        ? 'text-slate-900 dark:text-slate-100 font-medium'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Scenario selector & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => resetFlow('gradeCheck')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  scenario === 'gradeCheck'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                Koşul: Not Kontrolü (If / Else)
              </button>
              <button
                type="button"
                onClick={() => resetFlow('loopSum')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  scenario === 'loopSum'
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                }`}
              >
                Döngü: 1&apos;den 3&apos;e Toplam
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (flowStep >= maxStep) setFlowStep(0);
                  setIsAutoPlaying((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5" />
                {isAutoPlaying ? 'Duraklat' : 'Otomatik Çalıştır'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAutoPlaying(false);
                  setFlowStep((s) => (s >= maxStep ? 0 : s + 1));
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <StepForward className="w-3.5 h-3.5" />
                Adım İlerle
              </button>
              <button
                type="button"
                onClick={() => resetFlow()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Sıfırla
              </button>
            </div>
          </div>

          {scenario === 'gradeCheck' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Visual Flowchart Nodes */}
              <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 flex flex-col items-center gap-2.5">
                <FlowNode
                  shape="oval"
                  label="Başla"
                  active={flowStep === 0}
                  completed={flowStep > 0}
                />
                <span className="text-slate-400 text-xs">↓</span>
                <FlowNode
                  shape="parallelogram"
                  label={`Not Değerini Oku (not = ${examScore})`}
                  active={flowStep === 1}
                  completed={flowStep > 1}
                />
                <span className="text-slate-400 text-xs">↓</span>
                <FlowNode
                  shape="diamond"
                  label={`Karar: not >= 50 mi? (${examScore} >= 50)`}
                  active={flowStep === 2}
                  completed={flowStep > 2}
                />
                <div className="grid grid-cols-2 gap-4 w-full max-w-md pt-2">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Evet (Doğru)
                    </span>
                    <FlowNode
                      shape="parallelogram"
                      label='Yaz: "Dersi Geçti"'
                      active={flowStep === 3 && passedExam}
                      completed={flowStep > 3 && passedExam}
                    />
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                      Hayır (Yanlış)
                    </span>
                    <FlowNode
                      shape="parallelogram"
                      label='Yaz: "Geliştirilmeli"'
                      active={flowStep === 3 && !passedExam}
                      completed={flowStep > 3 && !passedExam}
                    />
                  </div>
                </div>
                <span className="text-slate-400 text-xs">↓</span>
                <FlowNode shape="oval" label="Bitir" active={flowStep === 4} completed={false} />
              </div>

              {/* Control Deck */}
              <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-sm font-medium mb-2">
                    <label htmlFor="exam-score-slider" className="text-slate-700 dark:text-slate-300">
                      Öğrenci Sınav Notu:
                    </label>
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                      {examScore} puan
                    </span>
                  </div>
                  <input
                    id="exam-score-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={examScore}
                    onChange={(e) => {
                      setExamScore(Number(e.target.value));
                      setFlowStep(0);
                      setIsAutoPlaying(false);
                    }}
                    className="w-full accent-emerald-600"
                  />
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-sm">
                  <div className="font-semibold text-slate-900 dark:text-white">Anlık Akış Durumu</div>
                  <p className="text-slate-600 dark:text-slate-400">
                    {flowStep === 0 && 'Simülasyon "Başla" elipsinde bekliyor. Adım İlerle’ye tıkla.'}
                    {flowStep === 1 && `Paralelkenar ile dışarıdan veri alındı: not = ${examScore}.`}
                    {flowStep === 2 &&
                      `Eşkenar dörtgen (karar) koşulu sınanıyor: ${examScore} >= 50 sonucu ${
                        passedExam ? 'Evet (Doğru)' : 'Hayır (Yanlış)'
                      }.`}
                    {flowStep === 3 &&
                      (passedExam
                        ? 'Evet dalına geçildi ve ekrana "Dersi Geçti" yazdırıldı.'
                        : 'Hayır dalına geçildi ve ekrana "Geliştirilmeli" yazdırıldı.')}
                    {flowStep === 4 && 'Algoritma "Bitir" elipsine ulaştı ve sonlandı.'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Loop Flowchart */}
              <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-5 flex flex-col items-center gap-2">
                <FlowNode shape="oval" label="Başla" active={loopState.activeNode === 'start'} completed={flowStep > 0} />
                <span className="text-slate-400 text-xs">↓</span>
                <FlowNode
                  shape="rect"
                  label="sayac = 1, toplam = 0"
                  active={loopState.activeNode === 'init'}
                  completed={flowStep > 1}
                />
                <span className="text-slate-400 text-xs">↓</span>
                <FlowNode
                  shape="diamond"
                  label="Koşul: sayac <= 3 mü?"
                  active={loopState.activeNode === 'cond'}
                  completed={flowStep > 8}
                />
                <div className="grid grid-cols-2 gap-4 w-full max-w-md pt-2">
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Evet (Döngüye Gir)
                    </span>
                    <FlowNode
                      shape="rect"
                      label="toplam += sayac; sayac += 1"
                      active={loopState.activeNode === 'body'}
                      completed={false}
                    />
                    <span className="text-[11px] text-slate-500">↑ Koşula geri dön</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                      Hayır (Çık)
                    </span>
                    <FlowNode
                      shape="parallelogram"
                      label="Yaz: toplam"
                      active={loopState.activeNode === 'print'}
                      completed={flowStep > 9}
                    />
                    <span className="text-slate-400 text-xs">↓</span>
                    <FlowNode shape="oval" label="Bitir" active={loopState.activeNode === 'end'} completed={false} />
                  </div>
                </div>
              </div>

              {/* Loop Variables Deck */}
              <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50 p-5 space-y-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Değişken Takip Tablosu (Adım {flowStep} / {maxStep})
                </h4>
                <div className="grid grid-cols-2 gap-3 tabular-nums">
                  <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
                    <div className="text-xs text-slate-500 dark:text-slate-400">sayac</div>
                    <div className="text-xl font-mono font-semibold text-slate-900 dark:text-white mt-0.5">
                      {loopState.sayac}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3">
                    <div className="text-xs text-slate-500 dark:text-slate-400">toplam</div>
                    <div className="text-xl font-mono font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">
                      {loopState.toplam}
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-semibold">İşlem Kaydı: </span>
                  {loopState.output}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FlowNode({
  shape,
  label,
  active,
  completed,
}: {
  shape: 'oval' | 'rect' | 'diamond' | 'parallelogram';
  label: string;
  active: boolean;
  completed: boolean;
}) {
  const shapeLabel =
    shape === 'oval'
      ? 'Elips'
      : shape === 'rect'
      ? 'Dikdörtgen'
      : shape === 'diamond'
      ? 'Karar'
      : 'Girdi/Çıktı';

  const radiusClass =
    shape === 'oval' ? 'rounded-full' : shape === 'diamond' ? 'rounded-xl border-dashed' : 'rounded-lg';

  return (
    <div
      className={`w-full max-w-xs px-4 py-2.5 border text-center transition-colors ${radiusClass} ${
        active
          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/30'
          : completed
          ? 'border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300'
          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
      }`}
    >
      <div className="text-[11px] text-slate-500 dark:text-slate-400">{shapeLabel}</div>
      <div className="text-xs sm:text-sm font-medium">{label}</div>
    </div>
  );
}
