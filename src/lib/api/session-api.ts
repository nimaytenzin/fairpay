/**
 * Simple REST-like API for session operations
 * Wraps IndexedDB with a simple interface
 */

import { getDB } from '@/lib/db/indexeddb';
import type { GroupSession, Transaction } from '@/lib/db/types';
import { nanoid } from 'nanoid';

export class SessionAPI {
  constructor(private sessionId: string) {}

  // Group Session Operations
  async getEventName(): Promise<string | null> {
    const db = await getDB();
    const session = await db.getGroupSession(this.sessionId);
    return session?.name || null;
  }

  async setEventName(name: string): Promise<void> {
    const db = await getDB();
    let session = await db.getGroupSession(this.sessionId);
    if (!session) {
      session = { participants: [], createdAt: new Date() };
    }
    // Set createdAt if not already set
    if (!session.createdAt) {
      session.createdAt = new Date();
    }
    await db.saveGroupSession(this.sessionId, { ...session, name });
  }

  async getCreatedAt(): Promise<Date | null> {
    const db = await getDB();
    const session = await db.getGroupSession(this.sessionId);
    if (session?.createdAt) {
      return session.createdAt instanceof Date ? session.createdAt : new Date(session.createdAt);
    }
    return null;
  }

  async getParticipants(): Promise<string[]> {
    const db = await getDB();
    let session = await db.getGroupSession(this.sessionId);
    
    // Create session if it doesn't exist
    if (!session) {
      session = { participants: [], createdAt: new Date() };
      await db.saveGroupSession(this.sessionId, session);
    }
    
    return session.participants || [];
  }

  async addParticipant(name: string): Promise<string[]> {
    const db = await getDB();
    let session = await db.getGroupSession(this.sessionId);
    
    // Create session if it doesn't exist
    if (!session) {
      session = { participants: [] };
    }
    
    const participants = session.participants || [];

    if (participants.includes(name)) {
      throw new Error('Participant already exists');
    }

    const updated: GroupSession = {
      participants: [...participants, name],
    };

    await db.saveGroupSession(this.sessionId, updated);
    return updated.participants;
  }

  async removeParticipant(name: string): Promise<string[]> {
    const db = await getDB();
    const session = await db.getGroupSession(this.sessionId);
    
    if (!session) {
      return [];
    }

    const updated: GroupSession = {
      participants: session.participants.filter((p) => p !== name),
    };

    await db.saveGroupSession(this.sessionId, updated);
    return updated.participants;
  }

  async resetParticipants(): Promise<void> {
    const db = await getDB();
    await db.saveGroupSession(this.sessionId, { participants: [] });
  }

  // Transaction Operations
  async getTransactions(): Promise<Transaction[]> {
    const db = await getDB();
    return await db.getTransactions(this.sessionId);
  }

  async addTransaction(
    amount: number,
    payer: string,
    description: string,
    beneficiaries: string[]
  ): Promise<Transaction> {
    const db = await getDB();
    const transaction: Transaction = {
      id: nanoid(),
      amount,
      payer,
      description,
      for: beneficiaries,
      timestamp: new Date(),
    };

    await db.addTransaction(this.sessionId, transaction);
    return transaction;
  }

  async deleteTransaction(transactionId: string): Promise<void> {
    const db = await getDB();
    await db.deleteTransaction(this.sessionId, transactionId);
  }

  async deleteAllTransactions(): Promise<void> {
    const db = await getDB();
    await db.deleteAllTransactions(this.sessionId);
  }

  async resetAll(): Promise<void> {
    const db = await getDB();
    await db.deleteGroupSession(this.sessionId);
    await db.deleteAllTransactions(this.sessionId);
  }
}

