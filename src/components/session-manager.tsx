'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useRouter } from 'next/navigation';
import { createSessionId, validateSessionId, generateShareableLink, copyToClipboard } from '@/lib/session';
import { Copy, Link as LinkIcon, Home as HomeIcon, Users, UtensilsCrossed, Gamepad2, Plus } from 'lucide-react';
import { BuyMeCoffee } from '@/components/buy-me-coffee';
import { Separator } from '@/components/ui/separator';

const useCases = [
  {
    icon: Users,
    title: 'Friends Dinner',
    description: 'Are you going out for a friends dinner and paying separately? This can help you split bills fairly and settle up at the end.',
  },
  {
    icon: Gamepad2,
    title: 'Ludo & Card Games',
    description: 'Are you playing Ludo or Marriage and don\'t want to transact every game? Track all your games and settle the final amount once.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Group Outings',
    description: 'Split expenses for group trips, parties, or any shared activities. Record who paid for what and calculate who owes whom.',
  },
];

export function SessionManager() {
  const router = useRouter();
  const [sessionCode, setSessionCode] = useState('');
  const [eventName, setEventName] = useState('');
  const [error, setError] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreateEvent = () => {
    if (!eventName.trim()) {
      setError('Please enter an event name');
      return;
    }
    const trimmedName = eventName.trim();
    setIsDialogOpen(false);
    setEventName('');
    
    // Create session and navigate to event management page
    const newSessionId = createSessionId();
    const newSearchParams = new URLSearchParams();
    newSearchParams.set('session', newSessionId);
    newSearchParams.set('eventName', trimmedName);
    router.push(`/event?${newSearchParams.toString()}`);
  };

  const handleJoinSession = () => {
    const code = sessionCode.toUpperCase();
    if (!validateSessionId(code)) {
      setError('Invalid event code. Please enter a 6-8 character code.');
      return;
    }
    setError('');
    setSessionCode('');
    router.push(`/event?session=${code}`);
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Main Card */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          <Card className="w-full lg:w-1/2">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Fair Pay</CardTitle>
              <CardDescription>
                Split expenses fairly with friends and settle up easily
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="w-full"
                size="lg"
              >
                <Plus className="mr-2 h-4 w-4" />
                Create New Event
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Event</DialogTitle>
                <DialogDescription>
                  Give your expense tracking event a name (e.g., "Weekend Trip", "Dinner Party")
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="event-name" className="text-sm font-medium">Event Name</label>
                  <Input
                    id="event-name"
                    name="event-name"
                    placeholder="e.g., Weekend Trip, Dinner Party"
                    value={eventName}
                    onChange={(e) => {
                      setEventName(e.target.value);
                      setError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleCreateEvent();
                      }
                    }}
                    autoFocus
                  />
                  {error && (
                    <p className="text-sm text-destructive">{error}</p>
                  )}
                </div>
                <Button onClick={handleCreateEvent} className="w-full" disabled={!eventName.trim()}>
                  Create Event
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <p className="text-xs text-center text-muted-foreground">
            Start a new expense tracking event
          </p>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Input
              id="session-code"
              name="session-code"
              placeholder="Enter event code"
              value={sessionCode}
              onChange={(e) => {
                setSessionCode(e.target.value);
                setError('');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleJoinSession();
                }
              }}
              className="text-center uppercase"
              maxLength={8}
            />
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
            <Button
              onClick={handleJoinSession}
              variant="outline"
              className="w-full"
            >
              Join Event
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex-col space-y-2 border-t pt-6">
          <p className="text-xs text-center text-muted-foreground">
            Forever free. Buy me a coffee if you liked this app...
          </p>
          <BuyMeCoffee variant="outline" size="sm" className="w-full max-w-xs" />
        </CardFooter>
          </Card>

          {/* Use Cases Card */}
          <Card className="w-full lg:w-1/2">
            <CardHeader>
              <CardTitle className="text-xl">Use Cases</CardTitle>
              <CardDescription>
                When to use Fair Pay
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {useCases.map((useCase, index) => {
                const Icon = useCase.icon;
                return (
                  <div key={index} className="space-y-2">
                    {index > 0 && <Separator />}
                    <div className="flex gap-3">
                      <div className="shrink-0 mt-1">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-semibold text-sm">{useCase.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {useCase.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function SessionHeader({ sessionId }: { sessionId: string }) {
  const shareableLink = generateShareableLink(sessionId);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const handleCopyLink = async () => {
    try {
      await copyToClipboard(shareableLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleGoHome = () => {
    router.push('/');
  };

  return (
    <div className="sticky top-0 z-10 bg-background border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between max-w-4xl">
        <div className="flex items-center gap-3">
          
          <span className="text-sm text-muted-foreground">•</span>
          <div className="font-semibold" onClick={handleGoHome} >Fair Pay</div>
          <span className="text-sm text-muted-foreground">•</span>
          <span className="text-xs font-mono bg-muted px-2 py-1 rounded">{sessionId}</span>
        </div>
        <Button
          onClick={handleCopyLink}
          variant="outline"
          size="sm"
        >
          <Copy className="h-4 w-4 mr-2" />
          {copied ? 'Copied!' : 'Copy Link'}
        </Button>
      </div>
    </div>
  );
}

