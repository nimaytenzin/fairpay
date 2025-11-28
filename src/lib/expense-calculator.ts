import type { Transaction, Balance } from './db/types';

/**
 * Calculate net balance for each participant based on transactions
 * Positive balance = owed money (should receive)
 * Negative balance = in debt (should pay)
 */
export function calculateBalances(
  participants: string[],
  transactions: Transaction[]
): Balance[] {
  // Initialize balances to zero
  const balances: Map<string, number> = new Map();
  participants.forEach((participant) => {
    balances.set(participant, 0);
  });

  // Process each transaction
  transactions.forEach((transaction) => {
    const { amount, payer, for: beneficiaries } = transaction;

    // Split amount equally among beneficiaries
    const splitAmount = amount / beneficiaries.length;

    // Payer paid the full amount (positive for them)
    const currentPayerBalance = balances.get(payer) || 0;
    balances.set(payer, currentPayerBalance + amount);

    // Each beneficiary owes their share (negative for them)
    beneficiaries.forEach((beneficiary) => {
      const currentBalance = balances.get(beneficiary) || 0;
      balances.set(beneficiary, currentBalance - splitAmount);
    });
  });

  // Convert to array format
  return Array.from(balances.entries()).map(([participant, balance]) => ({
    participant,
    balance: Math.round(balance * 100) / 100, // Round to 2 decimal places
  }));
}

