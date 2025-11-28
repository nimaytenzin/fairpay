// TypeScript interfaces matching ERD structure

export interface Participant {
  name: string;
  color?: string; // Hex color for avatar/display
  avatar?: string; // Initials or emoji
}

export interface GroupSession {
  name?: string; // Event/Group name
  createdAt?: Date; // When the event was created
  participants: string[]; // Legacy: kept for backward compatibility
  participantData?: Record<string, Participant>; // Enhanced participant data
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  payer: string;
  for: string[]; // beneficiaries
  timestamp: Date;
}

export interface Balance {
  participant: string;
  balance: number; // positive = owed money, negative = in debt
}

export interface Settlement {
  from: string;
  to: string;
  amount: number;
}

