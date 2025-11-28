'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';

interface ParticipantManagerProps {
  participants: string[];
  onAdd: (name: string) => Promise<boolean>;
  onRemove: (name: string) => Promise<boolean>;
}

export function ParticipantManager({
  participants,
  onAdd,
  onRemove,
}: ParticipantManagerProps) {
  const [name, setName] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedName = name.trim();
    if (!trimmedName || isAdding) return;

    setIsAdding(true);
    const success = await onAdd(trimmedName);
    if (success) {
      setName('');
    }
    setIsAdding(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Participants</CardTitle>
        <CardDescription>Add or remove people from the group</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            id="participant-name"
            name="participant-name"
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isAdding}
          />
          <Button type="submit" disabled={isAdding || !name.trim()}>
            Add
          </Button>
        </form>

        {participants.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {participants.map((participant) => (
              <Badge
                key={participant}
                variant="secondary"
                className="flex items-center gap-1 px-3 py-1 text-sm"
              >
                {participant}
                <button
                  onClick={() => onRemove(participant)}
                  className="ml-1 rounded-full hover:bg-destructive/20 p-0.5"
                  aria-label={`Remove ${participant}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No participants yet. Add someone to get started!
          </p>
        )}
      </CardContent>
    </Card>
  );
}
