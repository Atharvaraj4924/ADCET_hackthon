import React from 'react';

// Result section – shows the calculated score, risk, eligibility,
// animated progress bar and a simple textual breakdown.
const ResultCard = ({ result }) => {
  const { creditScore, riskLevel, loanEligibility, breakdown } = result;

  const scorePercentage = ((creditScore - 300) / (900 - 300)) * 100;

  const riskColor =
    riskLevel === 'Low Risk'
      ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30'
      : riskLevel === 'Medium Risk'
      ? 'text-amber-300 bg-amber-500/10 border-amber-500/30'
      : 'text-rose-400 bg-rose-500/10 border-rose-500/30';

  return (
    <section className="mt-8 max-w-2xl mx-auto animate-fadeInUp">
      <div className="kredz-card p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Your KREDZ score</p>
            <div className="flex items-end gap-2 mt-1">
              <span className="text-4xl font-semibold text-slate-50">{creditScore}</span>
              <span className="text-sm text-slate-500 mb-1">/ 900</span>
            </div>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-2">
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border ${riskColor}`}
            >
              {riskLevel}
            </span>
            <span className="text-xs text-slate-400">
              Loan assessment:{' '}
              <span className="font-medium text-slate-200">{loanEligibility}</span>
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-[11px] text-slate-400">
            <span>300</span>
            <span>600</span>
            <span>750</span>
            <span>900</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 transition-all duration-700"
              style={{ width: `${scorePercentage}%` }}
            />
          </div>
        </div>

        {/* Simple textual breakdown instead of Chart.js to avoid runtime issues */}
        {breakdown && (
          <div className="pt-4 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-300">
            <div className="space-y-1">
              <p className="text-slate-400">Income stability</p>
              <p className="font-semibold">{breakdown.incomeScore}/100</p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400">Repayment history</p>
              <p className="font-semibold">{breakdown.repaymentScore}/100</p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400">UPI activity</p>
              <p className="font-semibold">{breakdown.txScore}/100</p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400">Expense ratio</p>
              <p className="font-semibold">{breakdown.expenseRatioScore}/100</p>
            </div>
            <div className="space-y-1">
              <p className="text-slate-400">Existing debt</p>
              <p className="font-semibold">{breakdown.debtScore}/100</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ResultCard;

