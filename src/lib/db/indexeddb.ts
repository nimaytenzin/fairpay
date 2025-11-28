import type { GroupSession, Transaction } from './types';

const DB_NAME = 'fair-pay-db';
const DB_VERSION = 1;
const GROUP_SESSIONS_STORE = 'groupSessions';
const TRANSACTIONS_STORE = 'transactions';

class IndexedDBWrapper {
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Create object stores if they don't exist
        if (!db.objectStoreNames.contains(GROUP_SESSIONS_STORE)) {
          const groupStore = db.createObjectStore(GROUP_SESSIONS_STORE, { keyPath: 'sessionId' });
          groupStore.createIndex('sessionId', 'sessionId', { unique: true });
        }

        if (!db.objectStoreNames.contains(TRANSACTIONS_STORE)) {
          const transactionStore = db.createObjectStore(TRANSACTIONS_STORE, { keyPath: 'id' });
          transactionStore.createIndex('sessionId', 'sessionId', { unique: false });
        }
      };
    });
  }

  private async ensureDB(): Promise<IDBDatabase> {
    if (!this.db) {
      await this.init();
    }
    if (!this.db) {
      throw new Error('Database not initialized');
    }
    return this.db;
  }

  // Group Session Operations
  async getGroupSession(sessionId: string): Promise<GroupSession | null> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([GROUP_SESSIONS_STORE], 'readonly');
      const store = transaction.objectStore(GROUP_SESSIONS_STORE);
      const request = store.get(sessionId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const result = request.result;
        if (result && result.data) {
          const session = result.data;
          // Ensure createdAt is a Date object
          if (session.createdAt && !(session.createdAt instanceof Date)) {
            session.createdAt = new Date(session.createdAt);
          }
          resolve(session);
        } else {
          resolve(null);
        }
      };
    });
  }

  async saveGroupSession(sessionId: string, data: GroupSession): Promise<void> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([GROUP_SESSIONS_STORE], 'readwrite');
      const store = transaction.objectStore(GROUP_SESSIONS_STORE);
      const request = store.put({ sessionId, data });

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        resolve();
      };
    });
  }

  async deleteGroupSession(sessionId: string): Promise<void> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([GROUP_SESSIONS_STORE], 'readwrite');
      const store = transaction.objectStore(GROUP_SESSIONS_STORE);
      const request = store.delete(sessionId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        // No need to trigger storage event - optimistic updates handle same-tab
        resolve();
      };
    });
  }

  // Transaction Operations
  async getTransactions(sessionId: string): Promise<Transaction[]> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([TRANSACTIONS_STORE], 'readonly');
      const store = transaction.objectStore(TRANSACTIONS_STORE);
      const index = store.index('sessionId');
      const request = index.getAll(sessionId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const results = request.result.map((item: any) => {
          const transaction = item.data;
          // Ensure timestamp is a Date object
          return {
            ...transaction,
            timestamp: transaction.timestamp instanceof Date 
              ? transaction.timestamp 
              : new Date(transaction.timestamp),
          };
        });
        // Sort by timestamp descending (newest first)
        results.sort((a: Transaction, b: Transaction) => {
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
        });
        resolve(results);
      };
    });
  }

  async addTransaction(sessionId: string, transaction: Transaction): Promise<void> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction_obj = db.transaction([TRANSACTIONS_STORE], 'readwrite');
      const store = transaction_obj.objectStore(TRANSACTIONS_STORE);
      const request = store.put({
        id: transaction.id,
        sessionId,
        data: transaction,
      });

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        resolve();
      };
    });
  }

  async deleteTransaction(sessionId: string, transactionId: string): Promise<void> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      const transaction_obj = db.transaction([TRANSACTIONS_STORE], 'readwrite');
      const store = transaction_obj.objectStore(TRANSACTIONS_STORE);
      const request = store.delete(transactionId);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        resolve();
      };
    });
  }

  async deleteAllTransactions(sessionId: string): Promise<void> {
    const db = await this.ensureDB();
    return new Promise((resolve, reject) => {
      // First get all transactions for this session
      const readTransaction = db.transaction([TRANSACTIONS_STORE], 'readonly');
      const readStore = readTransaction.objectStore(TRANSACTIONS_STORE);
      const index = readStore.index('sessionId');
      const getAllRequest = index.getAll(sessionId);

      getAllRequest.onerror = () => reject(getAllRequest.error);
      getAllRequest.onsuccess = () => {
        const items = getAllRequest.result;
        if (items.length === 0) {
          resolve();
          return;
        }

        // Delete all transactions
        const writeTransaction = db.transaction([TRANSACTIONS_STORE], 'readwrite');
        const writeStore = writeTransaction.objectStore(TRANSACTIONS_STORE);
        
        const deletePromises = items.map((item: any) => {
          return new Promise<void>((resolveDelete, rejectDelete) => {
            const deleteRequest = writeStore.delete(item.id);
            deleteRequest.onsuccess = () => resolveDelete();
            deleteRequest.onerror = () => rejectDelete(deleteRequest.error);
          });
        });

        Promise.all(deletePromises)
          .then(() => {
            resolve();
          })
          .catch(reject);
      };
    });
  }

}

// Singleton instance
let dbInstance: IndexedDBWrapper | null = null;

export async function getDB(): Promise<IndexedDBWrapper> {
  if (!dbInstance) {
    dbInstance = new IndexedDBWrapper();
    await dbInstance.init();
  }
  return dbInstance;
}

