'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Users, Plus, TrendingUp, History } from 'lucide-react';
import { ExpenseFormContent } from './expense-form-content';
import type { Balance } from '@/lib/db/types';
import type { Transaction, Settlement } from '@/lib/db/types';
import { ParticipantsBalances } from './participants-balances';
import { SettlementDisplay } from './settlement-display';
import { TransactionList } from './transaction-list';

interface MobileBottomNavProps {
  participants: string[];
  balances: Balance[];
  transactions: Transaction[];
  settlements: Settlement[];
  onAddParticipant: (name: string) => Promise<boolean>;
  onRemoveParticipant: (name: string) => Promise<boolean>;
  onAddTransaction: (
    amount: number,
    payer: string,
    description: string,
    beneficiaries: string[]
  ) => Promise<boolean>;
  onDeleteTransaction: (id: string) => Promise<boolean>;
}

export function MobileBottomNav({
  participants,
  balances,
  transactions,
  settlements,
  onAddParticipant,
  onRemoveParticipant,
  onAddTransaction,
  onDeleteTransaction,
}: MobileBottomNavProps) {
  const [activeView, setActiveView] = useState<'balances' | 'expense' | 'settlements' | 'history' | null>(null);
  const [isExpenseDialogOpen, setIsExpenseDialogOpen] = useState(false);

  const navItems = [
    {
      id: 'balances' as const,
      label: 'Balances',
      icon: Users,
      active: activeView === 'balances',
    },
    {
      id: 'expense' as const,
      label: 'Add Expense',
      icon: Plus,
      active: isExpenseDialogOpen,
      primary: true,
    },
    {
      id: 'settlements' as const,
      label: 'Settlements',
      icon: TrendingUp,
      active: activeView === 'settlements',
    },
    {
      id: 'history' as const,
      label: 'History',
      icon: History,
      active: activeView === 'history',
    },
  ];

  const handleNavClick = (id: typeof navItems[number]['id']) => {
    if (id === 'expense') {
      setIsExpenseDialogOpen(true);
      setActiveView(null);
      return;
    }
    setIsExpenseDialogOpen(false);
    setActiveView(activeView === id ? null : id);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'balances':
        return (
          <ParticipantsBalances
            participants={participants}
            balances={balances}
            onAddParticipant={onAddParticipant}
            onRemoveParticipant={onRemoveParticipant}
          />
        );
      case 'settlements':
        return settlements.length > 0 ? (
          <SettlementDisplay settlements={settlements} />
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No settlements to display
          </div>
        );
      case 'history':
        return transactions.length > 0 ? (
          <TransactionList
            transactions={transactions}
            onDelete={onDeleteTransaction}
          />
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            No transactions yet
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Mobile Bottom Navigation - visible only on mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t md:hidden">
        <div className="grid grid-cols-4 gap-1 p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            if (item.primary) {
              // Special styling for primary action
              return (
                <Button
                  key={item.id}
                  variant="default"
                  size="lg"
                  className="h-14 flex-col gap-1 rounded-lg"
                  onClick={() => handleNavClick(item.id)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              );
            }
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`h-14 flex-col gap-1 rounded-lg flex items-center justify-center text-xs transition-colors ${
                  item.active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Dialogs for mobile views */}
      {activeView && activeView !== 'expense' && (
        <Dialog open={!!activeView} onOpenChange={(open) => !open && setActiveView(null)}>
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>
                {activeView === 'balances' && 'Participants & Balances'}
                {activeView === 'settlements' && 'Settlements'}
                {activeView === 'history' && 'Transaction History'}
              </DialogTitle>
              <DialogDescription>
                {activeView === 'balances' && 'Manage participants and view balances'}
                {activeView === 'settlements' && 'View optimized settlement suggestions'}
                {activeView === 'history' && 'View all recorded transactions'}
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">{renderContent()}</div>
          </DialogContent>
        </Dialog>
      )}

      {/* Expense form dialog */}
      {participants.length > 0 && (
        <Dialog open={isExpenseDialogOpen} onOpenChange={setIsExpenseDialogOpen}>
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add Expense</DialogTitle>
              <DialogDescription>
                Record a new expense for the group
              </DialogDescription>
            </DialogHeader>
            <ExpenseFormContent
              participants={participants}
              onSubmit={onAddTransaction}
              onSuccess={() => setIsExpenseDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

