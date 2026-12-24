'use client';
import { useEffect, useState } from 'react';

export default function FontToggle() {
  const [large, setLarge] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('fontScale') === 'large';
    if (saved) document.documentElement.dataset.font = 'large';
    setLarge(saved);
  }, []);

  const setMode = (isLarge) => {
    document.documentElement.dataset.font = isLarge ? 'large' : 'normal';
    localStorage.setItem('fontScale', isLarge ? 'large' : 'normal');
    setLarge(isLarge);
  };

  return (
    <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white/80 p-0.5 dark:border-slate-700 dark:bg-slate-800">
      <button
        type="button"
        onClick={() => setMode(false)}
        title="Oddiy shrift (16px)"
        className={`rounded-md px-2 py-0.5 text-xs font-bold transition ${
          !large ? 'bg-teal-700 text-white' : 'text-slate-600 dark:text-slate-300'
        }`}
      >
        A
      </button>
      <button
        type="button"
        onClick={() => setMode(true)}
        title="Katta shrift (18px)"
        className={`rounded-md px-2 py-0.5 text-xs font-bold transition ${
          large ? 'bg-teal-700 text-white' : 'text-slate-600 dark:text-slate-300'
        }`}
      >
        A+
      </button>
    </span>
  );
}

