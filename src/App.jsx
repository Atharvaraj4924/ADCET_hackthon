import React, { useState } from 'react';
import Landing from './components/Landing.jsx';
import CreditForm from './components/CreditForm.jsx';
import ResultCard from './components/ResultCard.jsx';
import { calculateCreditScore } from './utils/scoreCalculator.js';

const App = () => {
  const [hasStarted, setHasStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleCalculate = (formValues) => {
    // Fake loading animation for ~2 seconds before showing the result.
    setIsLoading(true);
    setResult(null);

    const computed = calculateCreditScore(formValues);

    setTimeout(() => {
      setResult(computed);
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-100 kredz-gradient-bg">
      <header className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-slate-800/60 bg-slate-950/70 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl bg-gradient-to-tr from-kredz-primary to-emerald-400 flex items-center justify-center text-xs font-bold shadow-lg shadow-indigo-500/40">
            KZ
          </div>
          <div>
            <p className="text-sm font-semibold tracking-tight">KREDZ</p>
            <p className="text-[11px] text-slate-400">Smart Credit Trust Score</p>
          </div>
        </div>
        <span className="hidden sm:inline-flex text-[11px] text-slate-500">
          Hackathon prototype • Frontend only
        </span>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-8 sm:py-10">
        {!hasStarted && <Landing onGetStarted={() => setHasStarted(true)} />}

        {hasStarted && (
          <section className="max-w-4xl mx-auto">
            <CreditForm onCalculate={handleCalculate} isLoading={isLoading} />

            {/* Loading state between form submit and showing result */}
            {isLoading && (
              <div className="mt-6 flex flex-col items-center gap-2 text-sm text-slate-400">
                <div className="h-8 w-8 border-2 border-slate-700 border-t-kredz-primary rounded-full animate-spin" />
                <p>Running local KREDZ model in your browser…</p>
              </div>
            )}

            {/* Result section */}
            {!isLoading && result && <ResultCard result={result} />}
          </section>
        )}
      </main>

      <footer className="px-4 sm:px-8 py-4 border-t border-slate-800/60 text-[11px] text-slate-500 bg-slate-950/80">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p>All calculations are approximate and run entirely in your browser.</p>
          <p>No backend • No database • No external APIs</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

