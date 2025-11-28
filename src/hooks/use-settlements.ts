'use client';

import { useMemo } from 'react';
import { simplifyDebts } from '@/lib/debt-simplifier';
import type { Balance, Settlement } from '@/lib/db/types';

export function useSettlements(balances: Balance[]): Settlement[] {
  return useMemo(() => {
    return simplifyDebts(balances);
  }, [balances]);
}

