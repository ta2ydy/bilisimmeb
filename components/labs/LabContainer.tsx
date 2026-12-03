'use client';

import React from 'react';
import { FlaskConical } from 'lucide-react';
import type { GradeLevel } from '@/types/curriculum';
import { gradeModules } from '@/data/curriculum';
import Grade5Lab from './Grade5Lab';
import Grade6Lab from './Grade6Lab';
import Grade7Lab from './Grade7Lab';
import Grade8Lab from './Grade8Lab';

export default function LabContainer({ grade }: { grade: GradeLevel }) {
  const mod = gradeModules.find((m) => m.grade === grade);

  return (
    <section
      aria-labelledby="lab-section-heading"
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 shrink-0">
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {grade}. Sınıf Uygulamalı Laboratuvar
            </div>
            <h3 id="lab-section-heading" className="text-lg font-bold text-slate-900 dark:text-white">
              {mod?.labTitle}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{mod?.labDescription}</p>
          </div>
        </div>
      </div>

      {grade === 5 && <Grade5Lab />}
      {grade === 6 && <Grade6Lab />}
      {grade === 7 && <Grade7Lab />}
      {grade === 8 && <Grade8Lab />}
    </section>
  );
}
