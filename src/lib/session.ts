import { customAlphabet } from 'nanoid';

// Generate 6-8 character alphanumeric session IDs
const generateSessionId = customAlphabet('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', 6);

export function createSessionId(): string {
  return generateSessionId();
}

export function validateSessionId(sessionId: string): boolean {
  // Check if session ID is 6-8 alphanumeric characters
  return /^[A-Z0-9]{6,8}$/i.test(sessionId);
}

export function getSessionIdFromURL(): string | null {
  if (typeof window === 'undefined') return null;
  
  const params = new URLSearchParams(window.location.search);
  return params.get('session');
}

export function setSessionIdInURL(sessionId: string): void {
  if (typeof window === 'undefined') return;
  
  const url = new URL(window.location.href);
  url.searchParams.set('session', sessionId);
  // Use replace to update URL without adding to history
  window.history.replaceState({}, '', url.toString());
  // Also trigger a popstate-like event for listeners
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function generateShareableLink(sessionId: string): string {
  if (typeof window === 'undefined') return '';
  
  const url = new URL(window.location.origin + '/event');
  url.searchParams.set('session', sessionId);
  return url.toString();
}

export function copyToClipboard(text: string): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) {
    return Promise.reject(new Error('Clipboard API not available'));
  }
  return navigator.clipboard.writeText(text);
}

