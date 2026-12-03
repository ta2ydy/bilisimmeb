'use client';

import React, { useState } from 'react';
import { Binary, Code2, Lightbulb, RotateCcw } from 'lucide-react';

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

const PRESET_TEMPLATES: {
  id: string;
  label: string;
  html: string;
  css: string;
}[] = [
  {
    id: 'club',
    label: 'Bilişim Kulübü Kartı',
    html: `<div class="kart">
  <h1>Bilişim ve Kodlama Kulübü</h1>
  <p>Her Çarşamba 15:00'te laboratuvarda algoritma ve web tasarımı çalışıyoruz.</p>
  <button>Kulübe Katıl</button>
</div>`,
    css: `body {
  font-family: sans-serif;
  background: #f8fafc;
  padding: 20px;
}
.kart {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 20px;
}
h1 {
  color: #4338ca;
  font-size: 20px;
  margin-top: 0;
}
p {
  color: #334155;
  line-height: 1.5;
}
button {
  background: #4f46e5;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 8px;
  font-weight: bold;
}`,
  },
  {
    id: 'announcement',
    label: 'Okul Duyuru Sayfası',
    html: `<div class="duyuru">
  <h2>7. Sınıf Teknoloji Sergisi</h2>
  <ul>
    <li>Tarih: 18 Mayıs</li>
    <li>Yer: Okul Konferans Salonu</li>
    <li>Konu: İkili Sistem ve Web Projeleri</li>
  </ul>
</div>`,
    css: `body {
  font-family: sans-serif;
  background: #eef2ff;
  padding: 20px;
}
.duyuru {
  background: #ffffff;
  border: 2px solid #6366f1;
  border-radius: 10px;
  padding: 18px;
}
h2 {
  color: #312e81;
  margin-top: 0;
}
li {
  color: #1e293b;
  margin-bottom: 6px;
}`,
  },
];

export default function Grade7Lab() {
  const [activeTab, setActiveTab] = useState<'binary' | 'html'>('binary');

  // 8-bit Binary Bulb Board (starts with 'A' = 65 = 01000001)
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]);

  // HTML / CSS Live Editor
  const [htmlCode, setHtmlCode] = useState(PRESET_TEMPLATES[0].html);
  const [cssCode, setCssCode] = useState(PRESET_TEMPLATES[0].css);

  const toggleBit = (index: number) => {
    setBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
  };

  const setDecimalValue = (value: number) => {
    const clamped = Math.max(0, Math.min(255, value));
    const nextBits = BIT_WEIGHTS.map((weight, idx) => ((clamped >> (7 - idx)) & 1));
    setBits(nextBits);
  };

  const decimalValue = bits.reduce((acc, bit, idx) => acc + bit * BIT_WEIGHTS[idx], 0);
  const binaryString = bits.join('');
  const hexString = decimalValue.toString(16).toUpperCase().padStart(2, '0');
  const asciiChar =
    decimalValue >= 32 && decimalValue <= 126
      ? String.fromCharCode(decimalValue)
      : 'Yazdırılamaz Kontrol Karakteri';

  const srcDoc = `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8" />
<style>${cssCode}</style>
</head>
<body>${htmlCode}</body>
</html>`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab('binary')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'binary'
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Binary className="w-4 h-4" />
            8-Bit İkili (Binary) Ampul Panosu
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'html'
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Code2 className="w-4 h-4" />
            Canlı Mini HTML/CSS Editörü
          </button>
        </div>
      </div>

      {activeTab === 'binary' ? (
        <div className="space-y-5">
          {/* Quick Targets */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Hızlı Hedefler:</span>
              <button
                type="button"
                onClick={() => setDecimalValue(65)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-500 transition-colors"
              >
                &apos;A&apos; Harfi (65)
              </button>
              <button
                type="button"
                onClick={() => setDecimalValue(42)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-500 transition-colors"
              >
                Sayı 42
              </button>
              <button
                type="button"
                onClick={() => setDecimalValue(90)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-500 transition-colors"
              >
                &apos;Z&apos; Harfi (90)
              </button>
              <button
                type="button"
                onClick={() => setDecimalValue(255)}
                className="px-2.5 py-1 text-xs font-medium rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-500 transition-colors"
              >
                Tümü Açık (255)
              </button>
            </div>
            <button
              type="button"
              onClick={() => setDecimalValue(0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Sıfırla (0)
            </button>
          </div>

          {/* 8 Interactive Bulbs */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
            {bits.map((bit, idx) => {
              const weight = BIT_WEIGHTS[idx];
              const isOn = bit === 1;
              return (
                <button
                  key={weight}
                  type="button"
                  onClick={() => toggleBit(idx)}
                  className={`rounded-xl border p-3 flex flex-col items-center gap-2 transition-colors ${
                    isOn
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {weight}
                  </span>
                  <Lightbulb
                    className={`w-7 h-7 transition-colors ${
                      isOn ? 'text-amber-500 fill-amber-400' : 'text-slate-400 dark:text-slate-600'
                    }`}
                  />
                  <span className="font-mono text-base font-bold tabular-nums">{bit}</span>
                  <span className="text-[11px] font-medium">{isOn ? 'Açık' : 'Kapalı'}</span>
                </button>
              );
            })}
          </div>

          {/* Live Output Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">8-Bit İkili (Binary)</div>
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-white mt-1">
                {binaryString}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Onluk (Decimal) Değer</div>
              <div className="font-mono text-lg font-bold text-indigo-700 dark:text-indigo-400 mt-1">
                {decimalValue}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Onaltılık (Hex)</div>
              <div className="font-mono text-lg font-bold text-slate-900 dark:text-white mt-1">
                0x{hexString}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">ASCII Karakteri</div>
              <div className="font-mono text-sm sm:text-base font-bold text-emerald-700 dark:text-emerald-400 mt-1 truncate">
                {asciiChar}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Hazır Şablonlar:</span>
              {PRESET_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    setHtmlCode(tpl.html);
                    setCssCode(tpl.css);
                  }}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-indigo-500 transition-colors"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Code Inputs */}
            <div className="lg:col-span-6 space-y-3">
              <div>
                <label
                  htmlFor="html-editor"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                >
                  HTML Yapısı
                </label>
                <textarea
                  id="html-editor"
                  value={htmlCode}
                  onChange={(e) => setHtmlCode(e.target.value)}
                  rows={6}
                  spellCheck={false}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950 text-slate-100 font-mono text-xs p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label
                  htmlFor="css-editor"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                >
                  CSS Görsel Stili
                </label>
                <textarea
                  id="css-editor"
                  value={cssCode}
                  onChange={(e) => setCssCode(e.target.value)}
                  rows={7}
                  spellCheck={false}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-950 text-sky-200 font-mono text-xs p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Sandboxed Live Preview */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Canlı Tarayıcı Önizlemesi
              </div>
              <div className="flex-1 min-h-[280px] rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white">
                <iframe
                  title="Canlı HTML ve CSS Önizleme"
                  sandbox=""
                  srcDoc={srcDoc}
                  className="w-full h-full min-h-[280px] border-0"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
