// Utility for calculating the KREDZ credit score on the client only.
// No API calls, no backend, no persistence.

// Normalize a value from [0, 1] to the 300–900 credit score scale.
const normalizeToCreditRange = (value0to1) => {
  const min = 300;
  const max = 900;
  const clamped = Math.min(1, Math.max(0, value0to1));
  return Math.round(min + clamped * (max - min));
};

// Main scoring function.
// Accepts raw numeric inputs and categorical strings from the form.
export const calculateCreditScore = ({
  income,
  expenses,
  existingLoans,
  repaymentHistory,
  transactionFrequency,
  billRegularity
}) => {
  const safeIncome = Math.max(0, Number(income) || 0);
  const safeExpenses = Math.max(0, Number(expenses) || 0);
  const safeLoans = Math.max(0, Number(existingLoans) || 0);
  const safeTx = Math.max(0, Number(transactionFrequency) || 0);

  // 1. Income Stability (25%)
  // Assume typical range up to 200,000; higher income = better score.
  const incomeCap = 200000;
  const incomeScore = Math.min(safeIncome / incomeCap, 1); // 0–1

  // 2. Expense Ratio (15%)
  // Lower expense-to-income ratio is better.
  let expenseRatioScore = 0;
  if (safeIncome <= 0) {
    expenseRatioScore = 0;
  } else {
    const ratio = safeExpenses / safeIncome; // e.g. 0.3 = 30% of income
    if (ratio <= 0.3) {
      expenseRatioScore = 1;
    } else if (ratio >= 1) {
      expenseRatioScore = 0;
    } else {
      // linear between 0.3 and 1
      expenseRatioScore = (1 - ratio) / (1 - 0.3);
    }
  }

  // 3. Repayment History (30%)
  let repaymentScore = 0;
  switch (repaymentHistory) {
    case 'Good':
      repaymentScore = 1;
      break;
    case 'Average':
      repaymentScore = 0.6;
      break;
    case 'Poor':
      repaymentScore = 0.2;
      break;
    default:
      repaymentScore = 0.4;
  }

  // 4. Transaction Frequency (20%)
  // More regular digital transactions suggest stronger financial footprint.
  // Saturate after ~80 UPI transactions per month.
  const txCap = 80;
  const txScore = Math.min(safeTx / txCap, 1);

  // 5. Existing Debt (10%)
  // Lower existing loans relative to annual income is better.
  let debtScore = 0;
  if (safeIncome <= 0) {
    debtScore = safeLoans === 0 ? 0.5 : 0;
  } else {
    const annualIncome = safeIncome * 12;
    const debtRatio = safeLoans / annualIncome; // e.g. 0.2 = 20% of annual income
    if (debtRatio <= 0.2) {
      debtScore = 1;
    } else if (debtRatio >= 1) {
      debtScore = 0;
    } else {
      debtScore = (1 - debtRatio) / (1 - 0.2);
    }
  }

  // Weighted combination based on the specification
  const weightIncome = 0.25;
  const weightRepayment = 0.3;
  const weightTx = 0.2;
  const weightExpense = 0.15;
  const weightDebt = 0.1;

  const composite0to1 =
    incomeScore * weightIncome +
    repaymentScore * weightRepayment +
    txScore * weightTx +
    expenseRatioScore * weightExpense +
    debtScore * weightDebt;

  const creditScore = normalizeToCreditRange(composite0to1);

  // Risk classification based on final score
  let riskLevel = 'High Risk';
  if (creditScore >= 750) {
    riskLevel = 'Low Risk';
  } else if (creditScore >= 600) {
    riskLevel = 'Medium Risk';
  }

  // Loan eligibility label
  let loanEligibility = 'High Risk';
  if (riskLevel === 'Low Risk') {
    loanEligibility = 'Eligible';
  } else if (riskLevel === 'Medium Risk') {
    loanEligibility = 'Moderate Risk';
  }

  // Helpful breakdown for UI display or charting
  return {
    creditScore,
    riskLevel,
    loanEligibility,
    breakdown: {
      incomeScore: Math.round(incomeScore * 100),
      repaymentScore: Math.round(repaymentScore * 100),
      txScore: Math.round(txScore * 100),
      expenseRatioScore: Math.round(expenseRatioScore * 100),
      debtScore: Math.round(debtScore * 100),
      weights: {
        income: weightIncome,
        repayment: weightRepayment,
        transaction: weightTx,
        expense: weightExpense,
        debt: weightDebt
      }
    }
  };
};

