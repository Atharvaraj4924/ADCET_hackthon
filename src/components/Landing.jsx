import React from 'react';

// Simple landing section for the KREDZ app.
// This is intentionally lightweight because we stay fully on the frontend.
const Landing = ({ onGetStarted }) => {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center text-center gap-8 kredz-gradient-bg px-4">
      <div className="max-w-2xl mx-auto space-y-4">
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-1 text-xs font-medium text-slate-300 mb-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulseSlow" />
          Frontend-only prototype • No data stored
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-slate-50">
          KREDZ
        </h1>
        <p className="text-lg sm:text-xl text-slate-300">
          Smart Credit Trust Score Calculator that instantly estimates your credit health using only
          the data you enter on this page.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <button
          type="button"
          onClick={onGetStarted}
          className="inline-flex items-center justify-center rounded-full bg-kredz-primary px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-slate-950 transition"
        >
          Check Your Credit Score
        </button>
        <p className="text-xs text-slate-400 max-w-xs">
          No sign-up, no backend, no external APIs. Everything runs directly in your browser.
        </p>
      </div>
    </section>
  );
};

export default Landing;

