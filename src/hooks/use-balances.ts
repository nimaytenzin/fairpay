'use client';

import { useMemo } from 'react';
import { calculateBalances } from '@/lib/expense-calculator';
import type { Balance } from '@/lib/db/types';
import type { Transaction } from '@/lib/db/types';

export function useBalances(
  participants: string[],
  transactions: Transaction[]
): Balance[] {
  return useMemo(() => {
    if (participants.length === 0 || transactions.length === 0) {
      return participants.map((p) => ({ participant: p, balance: 0 }));
    }
    return calculateBalances(participants, transactions);
  }, [participants, transactions]);
}

