'use client';

import { useState, useEffect } from 'react';
import { SessionAPI } from '@/lib/api/session-api';

export function useEventName(sessionId: string | null) {
  const [eventName, setEventName] = useState<string | null>(null);
  const [createdAt, setCreatedAt] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setEventName(null);
      setCreatedAt(null);
      setIsLoading(false);
      return;
    }

    // Check URL first for event name (when creating new event)
    const urlParams = new URLSearchParams(window.location.search);
    const urlEventName = urlParams.get('eventName');

    const api = new SessionAPI(sessionId);
    Promise.all([
      api.getEventName(),
      api.getCreatedAt(),
    ])
      .then(([name, date]) => {
        // If URL has event name and DB doesn't, use URL value
        const finalName = urlEventName?.trim() || name;
        const finalDate = date || (urlEventName ? new Date() : null);
        
        setEventName(finalName);
        setCreatedAt(finalDate);
        setIsLoading(false);

        // If URL has event name but DB doesn't, save it
        if (urlEventName?.trim() && !name) {
          api.setEventName(urlEventName.trim()).then(() => {
            // Update state after saving
            const savedDate = new Date();
            setCreatedAt(savedDate);
            // Clean up URL
            const cleanParams = new URLSearchParams(window.location.search);
            cleanParams.delete('eventName');
            window.history.replaceState({}, '', `${window.location.pathname}?${cleanParams.toString()}`);
          });
        }
      })
      .catch((err) => {
        console.error('Failed to load event info:', err);
        setIsLoading(false);
      });
  }, [sessionId]);

  const updateEventName = async (name: string): Promise<boolean> => {
    if (!sessionId) return false;

    try {
      const api = new SessionAPI(sessionId);
      await api.setEventName(name);
      setEventName(name);
      // Set createdAt if it wasn't set before
      if (!createdAt) {
        const date = await api.getCreatedAt();
        setCreatedAt(date || new Date());
      }
      return true;
    } catch (err) {
      console.error('Failed to update event name:', err);
      return false;
    }
  };

  return {
    eventName,
    createdAt,
    isLoading,
    updateEventName,
  };
}
