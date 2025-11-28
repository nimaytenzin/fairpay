'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { Settlement } from '@/lib/db/types';
import { CheckCircle2 } from 'lucide-react';

interface SettlementDisplayProps {
  settlements: Settlement[];
}

export function SettlementDisplay({ settlements }: SettlementDisplayProps) {
  const formatAmount = (amount: number) => {
    return `Nu.${amount.toFixed(2)}`;
  };

  if (settlements.length === 0) {
    return (
      <div className="border-0 bg-muted/30 rounded-lg p-3">
        <h3 className="text-sm font-semibold mb-2">Settlements</h3>
        <Alert className="border-green-200 bg-green-50 dark:bg-green-950 dark:border-green-900">
          <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
          <AlertDescription className="text-xs text-green-800 dark:text-green-200">
            All balances are settled! No payments needed.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="border-0 bg-muted/30 rounded-lg p-3">
      <h3 className="text-sm font-semibold mb-2">
        Settlements ({settlements.length})
      </h3>
      <div className="space-y-2">
        {settlements.map((settlement, index) => (
          <div
            key={index}
            className="rounded-md border bg-background p-2.5 text-center"
          >
            <p className="text-sm font-medium">
              <span className="text-destructive">{settlement.from}</span>
              {' → '}
              <span className="text-green-600">{settlement.to}</span>
            </p>
            <p className="text-base font-bold mt-0.5">
              {formatAmount(settlement.amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
