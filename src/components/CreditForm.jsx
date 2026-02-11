import React, { useState } from 'react';

// Main credit input form. This component is fully controlled and
// delegates the calculation to its parent via onCalculate.
const CreditForm = ({ onCalculate, isLoading }) => {
  const [form, setForm] = useState({
    income: '',
    expenses: '',
    existingLoans: '',
    repaymentHistory: 'Good',
    transactionFrequency: '',
    billRegularity: 'Always On Time'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCalculate(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 kredz-card p-6 sm:p-8 max-w-2xl mx-auto animate-fadeInUp"
    >
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-semibold text-slate-50">
          Enter your financial snapshot
        </h2>
        <p className="text-sm text-slate-400">
          KREDZ uses this information locally in your browser to estimate a credit trust score.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Monthly Income */}
        <div className="space-y-1">
          <label htmlFor="income" className="block text-sm font-medium text-slate-200">
            Monthly Income
          </label>
          <input
            id="income"
            name="income"
            type="number"
            min="0"
            inputMode="decimal"
            value={form.income}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kredz-primary"
            placeholder="e.g. 65000"
            required
          />
        </div>

        {/* Monthly Expenses */}
        <div className="space-y-1">
          <label htmlFor="expenses" className="block text-sm font-medium text-slate-200">
            Monthly Expenses
          </label>
          <input
            id="expenses"
            name="expenses"
            type="number"
            min="0"
            inputMode="decimal"
            value={form.expenses}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kredz-primary"
            placeholder="e.g. 32000"
            required
          />
        </div>

        {/* Existing Loans Amount */}
        <div className="space-y-1">
          <label htmlFor="existingLoans" className="block text-sm font-medium text-slate-200">
            Existing Loans Amount
          </label>
          <input
            id="existingLoans"
            name="existingLoans"
            type="number"
            min="0"
            inputMode="decimal"
            value={form.existingLoans}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kredz-primary"
            placeholder="Total outstanding loan amount"
            required
          />
        </div>

        {/* Repayment History */}
        <div className="space-y-1">
          <label htmlFor="repaymentHistory" className="block text-sm font-medium text-slate-200">
            Repayment History
          </label>
          <select
            id="repaymentHistory"
            name="repaymentHistory"
            value={form.repaymentHistory}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kredz-primary"
          >
            <option>Good</option>
            <option>Average</option>
            <option>Poor</option>
          </select>
        </div>

        {/* UPI Transaction Frequency */}
        <div className="space-y-1">
          <label
            htmlFor="transactionFrequency"
            className="block text-sm font-medium text-slate-200"
          >
            UPI Transaction Frequency / month
          </label>
          <input
            id="transactionFrequency"
            name="transactionFrequency"
            type="number"
            min="0"
            inputMode="numeric"
            value={form.transactionFrequency}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kredz-primary"
            placeholder="e.g. 40"
            required
          />
        </div>

        {/* Utility Bill Payment Regularity */}
        <div className="space-y-1">
          <label htmlFor="billRegularity" className="block text-sm font-medium text-slate-200">
            Utility Bill Payment Regularity
          </label>
          <select
            id="billRegularity"
            name="billRegularity"
            value={form.billRegularity}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kredz-primary"
          >
            <option>Always On Time</option>
            <option>Sometimes Late</option>
            <option>Often Late</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex w-full items-center justify-center rounded-xl bg-kredz-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 transition"
      >
        {isLoading ? 'Calculating...' : 'Calculate Score'}
      </button>
    </form>
  );
};

export default CreditForm;

