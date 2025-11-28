'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';

interface ExpenseFormProps {
  participants: string[];
  onSubmit: (
    amount: number,
    payer: string,
    description: string,
    beneficiaries: string[]
  ) => Promise<boolean>;
}

export function ExpenseForm({ participants, onSubmit }: ExpenseFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [payer, setPayer] = useState('');
  const [description, setDescription] = useState('');
  const [selectedBeneficiaries, setSelectedBeneficiaries] = useState<Set<string>>(
    new Set()
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');

    // Validation
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!payer) {
      setError('Please select who paid');
      return;
    }

    if (selectedBeneficiaries.size === 0) {
      setError('Please select at least one beneficiary');
      return;
    }

    setIsSubmitting(true);
    const success = await onSubmit(
      amountNum,
      payer,
      description.trim() || 'Expense',
      Array.from(selectedBeneficiaries)
    );

    if (success) {
      // Reset form
      setAmount('');
      setPayer('');
      setDescription('');
      setSelectedBeneficiaries(new Set());
      setIsOpen(false);
    } else {
      setError('Failed to add expense. Please try again.');
    }
    setIsSubmitting(false);
  };

  const toggleBeneficiary = (name: string) => {
    const newSet = new Set(selectedBeneficiaries);
    if (newSet.has(name)) {
      newSet.delete(name);
    } else {
      newSet.add(name);
    }
    setSelectedBeneficiaries(newSet);
  };

  const selectAll = () => {
    setSelectedBeneficiaries(new Set(participants));
  };

  const deselectAll = () => {
    setSelectedBeneficiaries(new Set());
  };

  if (participants.length === 0) {
    return (
      <Button disabled className="w-full">
        <Plus className="mr-2 h-4 w-4" />
        Add participants first
      </Button>
    );
  }

  const allSelected = selectedBeneficiaries.size === participants.length;
  const someSelected = selectedBeneficiaries.size > 0 && !allSelected;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" size="default">
          <Plus className="mr-2 h-4 w-4" />
          Add Expense
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Expense</DialogTitle>
          <DialogDescription>
            Record a new expense for the group
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="expense-amount" className="text-sm font-medium">Amount (Nu.)</label>
            <Input
              id="expense-amount"
              name="expense-amount"
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="expense-payer" className="text-sm font-medium">Who Paid?</label>
            <select
              id="expense-payer"
              name="expense-payer"
              value={payer}
              onChange={(e) => setPayer(e.target.value)}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select payer</option>
              {participants.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="expense-description" className="text-sm font-medium">Description (Optional)</label>
            <Input
              id="expense-description"
              name="expense-description"
              placeholder="e.g., Cab fare to Thimphu"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Split Between</label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={selectAll}
                  className="h-7 text-xs"
                >
                  Include All
                </Button>
                {someSelected && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={deselectAll}
                    className="h-7 text-xs"
                  >
                    Clear
                  </Button>
                )}
              </div>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {participants.map((participant) => (
                <label
                  key={participant}
                  className="flex items-center space-x-2 cursor-pointer hover:bg-accent p-2 rounded"
                >
                  <input
                    type="checkbox"
                    checked={selectedBeneficiaries.has(participant)}
                    onChange={() => toggleBeneficiary(participant)}
                    className="h-4 w-4 rounded border-gray-300"
                  />
                  <span className="text-sm">{participant}</span>
                </label>
              ))}
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Adding...' : 'Add Expense'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
