'use client';

interface EventHeaderProps {
  eventName: string | null;
  createdAt: Date | null;
}

export function EventHeader({ eventName, createdAt }: EventHeaderProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const toTitleCase = (str: string | null): string => {
    if (!str) return 'Event';
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <div className="border-0 bg-muted/30 rounded-lg p-3 mb-3">
      <h1 className="text-lg font-semibold">{toTitleCase(eventName)}</h1>
      {createdAt && (
        <p className="text-xs text-muted-foreground mt-0.5">
          Created {formatDate(createdAt)}
        </p>
      )}
    </div>
  );
}

