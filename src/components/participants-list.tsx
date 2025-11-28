'use client';

import { X, Plus } from 'lucide-react';
import { getParticipantAvatar } from '@/lib/utils/participant';

interface ParticipantsListProps {
  participants: string[];
  onRemoveParticipant: (name: string) => Promise<boolean>;
  onAddMore: () => void;
}

export function ParticipantsList({
  participants,
  onRemoveParticipant,
  onAddMore,
}: ParticipantsListProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {/* Add button as first item */}
      <button
        onClick={onAddMore}
        className="flex items-center gap-1.5 rounded-full bg-muted/50 border border-dashed border-border/50 pr-1.5 pl-1 py-0.5 hover:border-border hover:bg-muted transition-colors"
      >
        <div className="flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 bg-muted">
          <Plus className="h-3 w-3 text-muted-foreground" />
        </div>
        <span className="text-xs font-medium text-muted-foreground">Add</span>
      </button>

      {/* Participants with emoji avatars */}
      {participants.map((participant) => {
        const avatar = getParticipantAvatar(participant, true); // Always use emoji

        return (
          <div
            key={participant}
            className="group relative flex items-center gap-1.5 rounded-full bg-background border border-border/50 pr-1.5 pl-0.5 py-0.5 hover:border-border transition-colors"
          >
            {/* Emoji Avatar */}
            <div className="flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 text-sm">
              {avatar}
            </div>
            {/* Name */}
            <span className="text-xs font-medium pr-1">{participant}</span>
            {/* Remove button */}
            <button
              onClick={() => onRemoveParticipant(participant)}
              className="opacity-0 group-hover:opacity-100 rounded-full hover:bg-destructive/20 p-0.5 flex-shrink-0 transition-opacity"
              aria-label={`Remove ${participant}`}
            >
              <X className="h-2.5 w-2.5 text-muted-foreground" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

