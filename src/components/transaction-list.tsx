'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import type { Transaction } from '@/lib/db/types';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => Promise<boolean>;
}

export function TransactionList({ transactions, onDelete }: TransactionListProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatAmount = (amount: number) => {
    return `Nu.${amount.toFixed(2)}`;
  };

  if (transactions.length === 0) {
    return null;
  }

  return (
    <div className="border-0 bg-muted/30 rounded-lg p-3">
      <h3 className="text-sm font-semibold mb-2">
        Transactions ({transactions.length})
      </h3>
      <div className="space-y-2">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-start justify-between gap-3 rounded-md border bg-background p-2.5"
          >
            <div className="flex-1 space-y-0.5 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-semibold">{formatAmount(transaction.amount)}</p>
                <span className="text-xs text-muted-foreground">•</span>
                <p className="text-xs text-muted-foreground truncate">{transaction.payer}</p>
              </div>
              <p className="text-xs">{transaction.description}</p>
              <p className="text-[10px] text-muted-foreground truncate">
                {transaction.for.join(', ')}
              </p>
              <p className="text-[10px] text-muted-foreground">
                {formatDate(transaction.timestamp)}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(transaction.id)}
              className="flex-shrink-0 h-7 w-7"
            >
              <Trash2 className="h-3.5 w-3.5 text-destructive" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
