'use client';

import { useState, useEffect } from 'react';
import { SessionAPI } from '@/lib/api/session-api';
import type { Transaction } from '@/lib/db/types';

export function useTransactions(sessionId: string | null) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load transactions once on mount
  useEffect(() => {
    if (!sessionId) {
      setTransactions([]);
      setIsLoading(false);
      return;
    }

    const api = new SessionAPI(sessionId);
    api.getTransactions()
      .then((data) => {
        setTransactions(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load transactions:', err);
        setIsLoading(false);
      });
  }, [sessionId]);

  const addTransaction = async (
    amount: number,
    payer: string,
    description: string,
    beneficiaries: string[]
  ): Promise<boolean> => {
    if (!sessionId) return false;

    try {
      const api = new SessionAPI(sessionId);
      const newTransaction = await api.addTransaction(
        amount,
        payer,
        description,
        beneficiaries
      );
      setTransactions((prev) => [newTransaction, ...prev]);
      return true;
    } catch (err) {
      console.error('Failed to add transaction:', err);
      return false;
    }
  };

  const deleteTransaction = async (transactionId: string): Promise<boolean> => {
    if (!sessionId) return false;

    try {
      const api = new SessionAPI(sessionId);
      await api.deleteTransaction(transactionId);
      setTransactions((prev) => prev.filter((t) => t.id !== transactionId));
      return true;
    } catch (err) {
      console.error('Failed to delete transaction:', err);
      return false;
    }
  };

  const deleteAllTransactions = async (): Promise<boolean> => {
    if (!sessionId) return false;

    try {
      const api = new SessionAPI(sessionId);
      await api.deleteAllTransactions();
      setTransactions([]);
      return true;
    } catch (err) {
      console.error('Failed to delete all transactions:', err);
      return false;
    }
  };

  return {
    transactions,
    isLoading,
    addTransaction,
    deleteTransaction,
    deleteAllTransactions,
  };
}
