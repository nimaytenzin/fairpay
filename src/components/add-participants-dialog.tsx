'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';
import { getParticipantAvatar } from '@/lib/utils/participant';

interface AddParticipantsDialogProps {
  open: boolean;
  onClose: () => void;
  onAddParticipant: (name: string) => Promise<boolean>;
  existingParticipants: string[];
}

export function AddParticipantsDialog({
  open,
  onClose,
  onAddParticipant,
  existingParticipants,
}: AddParticipantsDialogProps) {
  const [name, setName] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [participants, setParticipants] = useState<string[]>([]);

  // Reset when dialog closes
  useEffect(() => {
    if (!open) {
      setParticipants([]);
      setName('');
    }
  }, [open]);

  const handleAdd = async () => {
    const trimmedName = name.trim();
    if (!trimmedName || isAdding) return;
    if (participants.includes(trimmedName) || existingParticipants.includes(trimmedName)) {
      setName('');
      return;
    }

    setIsAdding(true);
    const success = await onAddParticipant(trimmedName);
    if (success) {
      setParticipants([...participants, trimmedName]);
      setName('');
    }
    setIsAdding(false);
  };

  const handleRemove = (nameToRemove: string) => {
    setParticipants(participants.filter(p => p !== nameToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-lg">Add Participants</DialogTitle>
          <DialogDescription className="text-sm">
            Add people to your event. You can add more later.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="flex gap-2">
            <Input
              placeholder="Enter name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isAdding}
              className="flex-1 text-sm h-9"
            />
            <Button
              onClick={handleAdd}
              disabled={isAdding || !name.trim()}
              size="sm"
              className="h-9"
            >
              Add
            </Button>
          </div>

          {(participants.length > 0 || existingParticipants.length > 0) && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground">Added participants:</p>
              <div className="flex flex-wrap gap-2">
                {existingParticipants.map((p) => {
                  const avatar = getParticipantAvatar(p, true); // Always use emoji
                  return (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 px-2 py-1 bg-muted rounded-full text-xs"
                    >
                      <div className="flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 text-sm">
                        {avatar}
                      </div>
                      {p}
                    </span>
                  );
                })}
                {participants.map((p) => {
                  const avatar = getParticipantAvatar(p, true); // Always use emoji
                  return (
                    <span
                      key={p}
                      className="inline-flex items-center gap-1.5 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs"
                    >
                      <div className="flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 text-sm">
                        {avatar}
                      </div>
                      {p}
                      <button
                        onClick={() => handleRemove(p)}
                        className="hover:bg-primary/20 rounded-full p-0.5"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              size="sm"
              className="h-9"
            >
              Done
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

