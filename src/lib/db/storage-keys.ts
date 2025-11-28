// Constants for storage key generation

export function getGroupSessionKey(sessionId: string): string {
  return `group_session_${sessionId}`;
}

export function getTransactionsKey(sessionId: string): string {
  return `transactions_${sessionId}`;
}

