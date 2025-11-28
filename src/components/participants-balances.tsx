'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import type { Balance } from '@/lib/db/types';

interface ParticipantsBalancesProps {
  participants: string[];
  balances: Balance[];
  onAddParticipant: (name: string) => Promise<boolean>;
  onRemoveParticipant: (name: string) => Promise<boolean>;
}

export function ParticipantsBalances({
  participants,
  balances,
  onAddParticipant,
  onRemoveParticipant,
}: ParticipantsBalancesProps) {
  const [name, setName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    if (!trimmedName || isAdding) return;

    setIsAdding(true);
    const success = await onAddParticipant(trimmedName);
    if (success) {
      setName('');
    }
    setIsAdding(false);
  };

  const formatAmount = (amount: number) => {
    return `Nu.${Math.abs(amount).toFixed(2)}`;
  };

  const getBalanceForParticipant = (participantName: string): number => {
    const balance = balances.find(b => b.participant === participantName);
    return balance?.balance || 0;
  };

  return (
    <Card className="border-0 bg-muted/30">
      <CardContent className="pt-6">
        <div className="space-y-6">
          {/* Add Participant Form */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Participants</h3>
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                id="participant-name"
                name="participant-name"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isAdding}
                className="flex-1"
              />
              <Button type="submit" disabled={isAdding || !name.trim()}>
                Add
              </Button>
            </form>
          </div>

          {/* Participants List with Balances */}
          {participants.length > 0 ? (
            <div>
              <h3 className="text-lg font-semibold mb-3">Balances</h3>
              <div className="space-y-2">
                {participants.map((participant) => {
                  const balance = getBalanceForParticipant(participant);
                  const isPositive = balance > 0.01;
                  const isNegative = balance < -0.01;
                  const isZero = !isPositive && !isNegative;

                  return (
                    <div
                      key={participant}
                      className="flex items-center justify-between rounded-lg bg-background p-3 border"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{participant}</span>
                        <button
                          onClick={() => onRemoveParticipant(participant)}
                          className="ml-1 rounded-full hover:bg-destructive/20 p-1"
                          aria-label={`Remove ${participant}`}
                        >
                          <X className="h-3 w-3 text-muted-foreground" />
                        </button>
                      </div>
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
                            ? 'bg-green-600 hover:bg-green-700 text-white'
                            : isNegative
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : ''
                        }
                      >
                        {isPositive
                          ? `+${formatAmount(balance)}`
                          : isNegative
                          ? `-${formatAmount(balance)}`
                          : 'Nu.0.00'}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-4">
              No participants yet. Add someone to get started!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

