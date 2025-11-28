'use client';

import { useState, useEffect } from 'react';
import { SessionAPI } from '@/lib/api/session-api';

export function useGroupSession(sessionId: string | null) {
  const [participants, setParticipants] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load participants once on mount
  useEffect(() => {
    if (!sessionId) {
      setParticipants([]);
      setIsLoading(false);
      return;
    }

    const api = new SessionAPI(sessionId);
    api.getParticipants()
      .then((data) => {
        setParticipants(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load participants:', err);
        setIsLoading(false);
      });
  }, [sessionId]);

  const addParticipant = async (name: string): Promise<boolean> => {
    if (!sessionId) return false;
    
    const trimmedName = name.trim();
    if (!trimmedName) return false;

    try {
      const api = new SessionAPI(sessionId);
      const updated = await api.addParticipant(trimmedName);
      setParticipants(updated);
      return true;
    } catch (err) {
      console.error('Failed to add participant:', err);
      return false;
    }
  };

  const removeParticipant = async (name: string): Promise<boolean> => {
    if (!sessionId) return false;

    try {
      const api = new SessionAPI(sessionId);
      const updated = await api.removeParticipant(name);
      setParticipants(updated);
      return true;
    } catch (err) {
      console.error('Failed to remove participant:', err);
      return false;
    }
  };

  const resetGroup = async (): Promise<boolean> => {
    if (!sessionId) return false;

    try {
      const api = new SessionAPI(sessionId);
      await api.resetParticipants();
      setParticipants([]);
      return true;
    } catch (err) {
      console.error('Failed to reset group:', err);
      return false;
    }
  };

  return {
    participants,
    isLoading,
    addParticipant,
    removeParticipant,
    resetGroup,
  };
}
