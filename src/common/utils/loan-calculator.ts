export interface LoanCalculationResult {
  simpleInterest: number;
  totalRepayment: number;
}

export const calculateLoanDetails = (
  amount: number,
  tenureDays: number,
  interestRate = 12,
): LoanCalculationResult => {
  const simpleInterest = Number(
    ((amount * interestRate * tenureDays) / (365 * 100)).toFixed(2),
  );

  const totalRepayment = Number((amount + simpleInterest).toFixed(2));

  return {
    simpleInterest,
    totalRepayment,
  };
};
