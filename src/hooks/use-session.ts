'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { validateSessionId, createSessionId } from '@/lib/session';

export function useSession() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Read session from URL on mount and when searchParams change
  useEffect(() => {
    const urlSessionId = searchParams.get('session');
    if (urlSessionId && validateSessionId(urlSessionId)) {
      setSessionId(urlSessionId);
    } else {
      setSessionId(null);
    }
    setIsLoading(false);
  }, [searchParams]);

  const createSession = (): string => {
    const newSessionId = createSessionId();
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('session', newSessionId);
    router.push(`/?${newSearchParams.toString()}`);
    return newSessionId;
  };

  const joinSession = (id: string): boolean => {
    if (!validateSessionId(id)) {
      return false;
    }
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.set('session', id.toUpperCase());
    router.push(`/?${newSearchParams.toString()}`);
    return true;
  };

  const clearSession = (): void => {
    const newSearchParams = new URLSearchParams(searchParams.toString());
    newSearchParams.delete('session');
    router.push(`/?${newSearchParams.toString()}`);
  };

  return {
    sessionId,
    isLoading,
    createSession,
    joinSession,
    clearSession,
  };
}
