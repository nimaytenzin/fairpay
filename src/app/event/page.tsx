'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { validateSessionId } from '@/lib/session';
import { useGroupSession } from '@/hooks/use-group-session';
import { useTransactions } from '@/hooks/use-transactions';
import { useBalances } from '@/hooks/use-balances';
import { useSettlements } from '@/hooks/use-settlements';
import { useEventName } from '@/hooks/use-event-name';
import { SessionHeader } from '@/components/session-manager';
import { EventHeader } from '@/components/event-header';
import { ParticipantsList } from '@/components/participants-list';
import { AddParticipantsDialog } from '@/components/add-participants-dialog';
import { ExpenseForm } from '@/components/expense-form';
import { TransactionList } from '@/components/transaction-list';
import { SettlementDisplay } from '@/components/settlement-display';
import { GroupReset } from '@/components/group-reset';
import { Separator } from '@/components/ui/separator';
import { SessionAPI } from '@/lib/api/session-api';

function EventManagementContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sessionId = searchParams.get('session');

  useEffect(() => {
    // Redirect to home if no valid session
    if (!sessionId || !validateSessionId(sessionId)) {
      router.push('/');
    }
  }, [sessionId, router]);

  if (!sessionId || !validateSessionId(sessionId)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return <FairPayApp sessionId={sessionId} />;
}

function FairPayApp({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const {
    participants,
    addParticipant,
    removeParticipant,
    resetGroup,
    isLoading: participantsLoading,
  } = useGroupSession(sessionId);

  const {
    transactions,
    addTransaction,
    deleteTransaction,
    deleteAllTransactions,
  } = useTransactions(sessionId);

  const { eventName, createdAt } = useEventName(sessionId);
  const balances = useBalances(participants, transactions);
  const settlements = useSettlements(balances);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [hasShownInitialDialog, setHasShownInitialDialog] = useState(false);

  // Open dialog when first loading if no participants
  useEffect(() => {
    if (!participantsLoading && !hasShownInitialDialog && participants.length === 0) {
      setHasShownInitialDialog(true);
      setIsAddDialogOpen(true);
    }
  }, [participants.length, participantsLoading, hasShownInitialDialog]);

  const handleResetGroup = async (): Promise<boolean> => {
    try {
      const api = new SessionAPI(sessionId);
      await api.resetAll();
      await resetGroup();
      await deleteAllTransactions();
      // Redirect to home after reset
      router.push('/');
      return true;
    } catch (err) {
      console.error('Failed to reset group:', err);
      return false;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SessionHeader sessionId={sessionId} />
      <div className="container mx-auto px-4 py-4 max-w-4xl flex-1 flex flex-col">
        {/* Event Header */}
        <EventHeader eventName={eventName} createdAt={createdAt} />

        <div className="space-y-4 flex-1">
          {/* Participants Section - No Header */}
          <div className="border-0 bg-muted/30 rounded-lg p-2">
            <ParticipantsList
              participants={participants}
              onRemoveParticipant={removeParticipant}
              onAddMore={() => setIsAddDialogOpen(true)}
            />
          </div>

          {/* Add Participants Dialog */}
          <AddParticipantsDialog
            open={isAddDialogOpen}
            onClose={() => setIsAddDialogOpen(false)}
            onAddParticipant={addParticipant}
            existingParticipants={participants}
          />

          <ExpenseForm participants={participants} onSubmit={addTransaction} />

          {participants.length > 0 && settlements.length > 0 && (
            <>
              <Separator />
              <SettlementDisplay settlements={settlements} />
            </>
          )}

          {transactions.length > 0 && (
            <>
              <Separator />
              <TransactionList
                transactions={transactions}
                onDelete={deleteTransaction}
              />
            </>
          )}
        </div>

        {/* Reset Group at Bottom */}
        <div className="mt-6 pt-4 border-t">
          <GroupReset onReset={handleResetGroup} />
        </div>
      </div>
    </div>
  );
}

export default function EventManagementPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    }>
      <EventManagementContent />
    </Suspense>
  );
}

