'use client';

import { Button } from '@/components/ui/button';
import { Coffee } from 'lucide-react';

interface BuyMeCoffeeProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export function BuyMeCoffee({ 
  variant = 'outline', 
  size = 'default',
  className 
}: BuyMeCoffeeProps) {
  // Replace with your actual Buy Me a Coffee link
  const buyMeCoffeeUrl = 'https://buymeacoffee.com/yourusername';

  return (
    <a
      href={buyMeCoffeeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Button variant={variant} size={size} className="w-full">
        <Coffee className="mr-2 h-4 w-4" />
        Buy me a coffee
      </Button>
    </a>
  );
}

export function BuyMeCoffeeFooter() {
  return (
    <div className="text-center space-y-2 py-6 border-t">
      <p className="text-xs text-muted-foreground">
        Forever free. Buy me a coffee if you liked this app...
      </p>
      <BuyMeCoffee variant="outline" size="sm" className="max-w-xs mx-auto" />
    </div>
  );
}

