import type { Balance, Settlement } from './db/types';

/**
 * Simplify debts to minimize the number of transfers required
 * Uses a graph-based approach to find the minimum number of settlements
 */
export function simplifyDebts(balances: Balance[]): Settlement[] {
  // Filter out zero balances
  const nonZeroBalances = balances.filter((b) => Math.abs(b.balance) > 0.01);

  if (nonZeroBalances.length === 0) {
    return [];
  }

  // Separate creditors (positive balance) and debtors (negative balance)
  const creditors: Balance[] = [];
  const debtors: Balance[] = [];

  nonZeroBalances.forEach((balance) => {
    if (balance.balance > 0) {
      creditors.push({ ...balance });
    } else {
      debtors.push({ ...balance });
    }
  });

  const settlements: Settlement[] = [];

  // Greedy algorithm: match largest creditor with largest debtor
  creditors.sort((a, b) => b.balance - a.balance);
  debtors.sort((a, b) => a.balance - b.balance); // More negative first

  while (creditors.length > 0 && debtors.length > 0) {
    const creditor = creditors[0];
    const debtor = debtors[0];

    const amountToSettle = Math.min(creditor.balance, Math.abs(debtor.balance));

    if (amountToSettle > 0.01) {
      settlements.push({
        from: debtor.participant,
        to: creditor.participant,
        amount: Math.round(amountToSettle * 100) / 100,
      });

      creditor.balance -= amountToSettle;
      debtor.balance += amountToSettle;

      // Remove settled parties
      if (Math.abs(creditor.balance) < 0.01) {
        creditors.shift();
      }
      if (Math.abs(debtor.balance) < 0.01) {
        debtors.shift();
      }
    } else {
      break;
    }
  }

  return settlements;
}

