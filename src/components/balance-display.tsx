'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Balance } from '@/lib/db/types';

interface BalanceDisplayProps {
  balances: Balance[];
}

export function BalanceDisplay({ balances }: BalanceDisplayProps) {
  const formatAmount = (amount: number) => {
    return `Nu.${Math.abs(amount).toFixed(2)}`;
  };

  if (balances.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Balances</CardTitle>
        <CardDescription>Current balance for each participant</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {balances.map((balance) => {
          const isPositive = balance.balance > 0.01;
          const isNegative = balance.balance < -0.01;
          const isZero = !isPositive && !isNegative;

          return (
            <div
              key={balance.participant}
              className="flex items-center justify-between rounded-lg border p-3"
            >
              <span className="font-medium">{balance.participant}</span>
              <Badge
                variant={
                  isPositive
                    ? 'default'
                    : isNegative
                    ? 'destructive'
                    : 'secondary'
                }
                className={
                  isPositive
                    ? 'bg-green-600 hover:bg-green-700'
                    : isNegative
                    ? 'bg-red-600 hover:bg-red-700'
                    : ''
                }
              >
                {isPositive
                  ? `+${formatAmount(balance.balance)}`
                  : isNegative
                  ? `-${formatAmount(balance.balance)}`
                  : 'Nu.0.00'}
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

