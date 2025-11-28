# Fair Pay - Project Report

**Version:** 0.1.0  
**Generated:** 2024  
**Project Type:** Expense Splitting & Bill Settlement Application

---

## 📋 Executive Summary

Fair Pay is a modern web application designed to help groups split expenses fairly and settle debts efficiently. The application allows users to create events (sessions), add participants, record expenses, and automatically calculate who owes whom with optimized settlement suggestions.

**Key Highlights:**
- Client-side application with IndexedDB for local storage
- No backend required - all data stored in browser
- Real-time balance calculations
- Debt simplification algorithm to minimize transactions
- Shareable event links with 6-8 character session codes
- Modern UI built with Next.js 16, React 19, and Tailwind CSS

---

## 🏗️ Architecture & Technology Stack

### Core Technologies
- **Framework:** Next.js 16.0.5 (App Router)
- **React Version:** 19.2.0
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Database:** IndexedDB (Browser-native)
- **UI Components:** Radix UI primitives (Dialog, Separator, Slot)

### Key Libraries
- `nanoid` - Unique ID generation for sessions and transactions
- `lucide-react` - Icon library
- `class-variance-authority` & `clsx` - Styling utilities
- `tailwind-merge` - Tailwind class merging

### Development Tools
- ESLint 9
- TypeScript 5
- Tailwind CSS PostCSS plugin

---

## 📁 Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main application page
│   ├── globals.css        # Global styles
│   └── favicon.ico
│
├── components/            # React components
│   ├── ui/               # Shadcn/ui base components
│   │   ├── alert.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   └── separator.tsx
│   │
│   ├── balance-display.tsx
│   ├── buy-me-coffee.tsx
│   ├── event-header.tsx
│   ├── expense-form.tsx
│   ├── group-reset.tsx
│   ├── participant-manager.tsx
│   ├── participants-balances.tsx
│   ├── session-manager.tsx
│   ├── settlement-display.tsx
│   └── transaction-list.tsx
│
├── hooks/                # Custom React hooks
│   ├── use-balances.ts
│   ├── use-event-name.ts
│   ├── use-group-session.ts
│   ├── use-session.ts
│   ├── use-settlements.ts
│   └── use-transactions.ts
│
└── lib/                  # Core libraries & utilities
    ├── api/
    │   └── session-api.ts      # REST-like API wrapper
    │
    ├── db/
    │   ├── indexeddb.ts        # IndexedDB wrapper
    │   ├── storage-keys.ts     # Storage key constants
    │   └── types.ts            # TypeScript type definitions
    │
    ├── debt-simplifier.ts      # Debt minimization algorithm
    ├── expense-calculator.ts   # Balance calculation logic
    ├── session.ts              # Session ID utilities
    └── utils.ts                # General utilities
```

---

## 🎯 Core Features

### 1. Event Management
- **Create Events:** Users can create named events (e.g., "Friends Dinner", "Ludo Night")
- **Join Events:** Users can join existing events using 6-8 character session codes
- **Event Naming:** Each event can have a custom name and creation date
- **Shareable Links:** Generate and copy shareable links for events

### 2. Participant Management
- Add/remove participants dynamically
- Participant names are case-sensitive strings
- Validation to prevent duplicate participants

### 3. Expense Tracking
- Record expenses with:
  - Amount (currency)
  - Description
  - Payer (who paid)
  - Beneficiaries (who the expense is split among)
  - Automatic timestamp
- Equal split among beneficiaries
- Delete individual transactions
- Delete all transactions (reset)

### 4. Balance Calculation
- Real-time balance calculation based on all transactions
- Positive balance = owed money (should receive)
- Negative balance = in debt (should pay)
- Rounded to 2 decimal places

### 5. Debt Simplification
- Optimized algorithm to minimize number of transactions needed
- Greedy approach matching largest creditors with largest debtors
- Generates settlement suggestions showing who should pay whom

### 6. Settlement Display
- Visual representation of simplified debts
- Clear indication of payment direction and amounts
- Only shows when there are outstanding balances

---

## 📊 Data Models

### GroupSession Interface
```typescript
interface GroupSession {
  name?: string;           // Event/Group name
  createdAt?: Date;        // Timestamp of event creation
  participants: string[];  // List of participant names
}
```

### Transaction Interface
```typescript
interface Transaction {
  id: string;             // Unique identifier (nanoid)
  amount: number;         // Transaction amount
  description: string;    // Transaction description
  payer: string;         // Who paid
  for: string[];         // Array of beneficiaries
  timestamp: Date;       // When transaction was created
}
```

### Balance Interface
```typescript
interface Balance {
  participant: string;    // Participant name
  balance: number;        // Net balance
                         // Positive = owed money
                         // Negative = in debt
}
```

### Settlement Interface
```typescript
interface Settlement {
  from: string;          // Person who should pay
  to: string;            // Person who should receive
  amount: number;        // Amount to transfer
}
```

---

## 🧩 Components Overview

### UI Components (Shadcn/ui)
Located in `src/components/ui/`:
- **Alert** - Error and info messages
- **Badge** - Status indicators
- **Button** - Action buttons with variants
- **Card** - Container components
- **Dialog** - Modal dialogs
- **Input** - Form input fields
- **Separator** - Visual dividers

### Feature Components

#### `SessionManager`
- Landing page component when no session is active
- Displays use cases and features
- Handles event creation and joining
- Contains dialog for event name input
- Shows session code input for joining

#### `SessionHeader`
- Sticky header with app branding
- Displays current session code
- Copy link functionality
- Always visible during active session

#### `EventHeader`
- Displays event name at top of page
- Shows creation date in readable format
- Borderless card design with subtle background
- Hidden if no event name is set

#### `ParticipantsBalances`
- Combined view of participants and their balances
- Add/remove participant functionality
- Visual balance display with color coding
- Borderless card design

#### `ExpenseForm`
- Form to add new expenses
- Dropdowns for payer and beneficiaries
- Multi-select for beneficiaries
- Amount and description inputs
- Validation before submission

#### `SettlementDisplay`
- Shows optimized settlement suggestions
- Clear payment directions
- Only visible when settlements exist
- Uses badges for visual clarity

#### `TransactionList`
- Lists all recorded transactions
- Shows transaction details (amount, payer, beneficiaries, date)
- Delete individual transactions
- Chronological ordering

#### `GroupReset`
- Allows complete reset of event data
- Confirmation dialog before reset
- Clears all participants and transactions
- Maintains session ID

#### `BuyMeCoffee`
- Optional donation/contribution component
- External link integration

---

## 🎣 Custom Hooks

### `useSession`
**Location:** `src/hooks/use-session.ts`

Manages session state and navigation:
- Reads session ID from URL query parameters
- Validates session IDs (6-8 alphanumeric characters)
- Creates new sessions
- Joins existing sessions
- Clears current session
- Uses Next.js router for navigation

**Returns:**
```typescript
{
  sessionId: string | null;
  isLoading: boolean;
  createSession: () => string;
  joinSession: (id: string) => boolean;
  clearSession: () => void;
}
```

### `useEventName`
**Location:** `src/hooks/use-event-name.ts`

Manages event name and creation date:
- Loads event name from IndexedDB
- Checks URL parameters for new event names
- Updates event name in database
- Handles creation timestamp
- Automatically cleans up URL parameters after saving

**Returns:**
```typescript
{
  eventName: string | null;
  createdAt: Date | null;
  isLoading: boolean;
  updateEventName: (name: string) => Promise<boolean>;
}
```

### `useGroupSession`
**Location:** `src/hooks/use-group-session.ts`

Manages participant list:
- Loads participants from IndexedDB
- Adds/removes participants
- Resets participant list
- Reactive updates when data changes

**Returns:**
```typescript
{
  participants: string[];
  addParticipant: (name: string) => Promise<void>;
  removeParticipant: (name: string) => Promise<void>;
  resetGroup: () => Promise<void>;
}
```

### `useTransactions`
**Location:** `src/hooks/use-transactions.ts`

Manages expense transactions:
- Loads transactions from IndexedDB
- Adds new transactions
- Deletes individual transactions
- Deletes all transactions
- Reactive updates

**Returns:**
```typescript
{
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id' | 'timestamp'>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  deleteAllTransactions: () => Promise<void>;
}
```

### `useBalances`
**Location:** `src/hooks/use-balances.ts`

Calculates balances from transactions:
- Takes participants and transactions as input
- Uses `expense-calculator.ts` logic
- Reactive calculation on transaction changes
- Returns array of Balance objects

**Returns:**
```typescript
Balance[]
```

### `useSettlements`
**Location:** `src/hooks/use-settlements.ts`

Generates settlement suggestions:
- Takes balances as input
- Uses `debt-simplifier.ts` algorithm
- Returns optimized Settlement array
- Reactive updates on balance changes

**Returns:**
```typescript
Settlement[]
```

---

## 🗄️ Database Layer

### IndexedDB Implementation
**Location:** `src/lib/db/indexeddb.ts`

**Database Name:** `fair-pay-db`  
**Version:** 1

**Object Stores:**

1. **groupSessions**
   - Key: `sessionId` (string)
   - Index: `sessionId` (unique)
   - Stores: `{ sessionId: string, data: GroupSession }`

2. **transactions**
   - Key: `id` (string)
   - Index: `sessionId` (non-unique)
   - Stores: `{ id: string, sessionId: string, data: Transaction }`

**Operations:**
- Initialize database
- Get/save group sessions
- Add/get/delete transactions
- Delete all transactions for a session
- Delete entire group session

### Storage Keys
**Location:** `src/lib/db/storage-keys.ts`

Centralized constants for storage keys to avoid typos and maintain consistency.

---

## 🔌 API Layer

### SessionAPI Class
**Location:** `src/lib/api/session-api.ts`

REST-like API wrapper around IndexedDB operations. Provides a clean, promise-based interface for all session-related operations.

**Methods:**

#### Event Operations
- `getEventName(): Promise<string | null>`
- `setEventName(name: string): Promise<void>`
- `getCreatedAt(): Promise<Date | null>`

#### Participant Operations
- `getParticipants(): Promise<string[]>`
- `addParticipant(name: string): Promise<string[]>`
- `removeParticipant(name: string): Promise<string[]>`
- `resetParticipants(): Promise<void>`

#### Transaction Operations
- `getTransactions(): Promise<Transaction[]>`
- `addTransaction(amount, payer, description, beneficiaries): Promise<Transaction>`
- `deleteTransaction(transactionId: string): Promise<void>`
- `deleteAllTransactions(): Promise<void>`

#### Utility Operations
- `resetAll(): Promise<void>` - Deletes session and all transactions

---

## 🧮 Algorithms

### Expense Calculator
**Location:** `src/lib/expense-calculator.ts`

**Function:** `calculateBalances(participants, transactions): Balance[]`

**Algorithm:**
1. Initialize all participant balances to 0
2. For each transaction:
   - Payer's balance += full amount (they paid)
   - Each beneficiary's balance -= split amount (they owe)
3. Round all balances to 2 decimal places
4. Return array of Balance objects

**Complexity:** O(n × m) where n = transactions, m = beneficiaries per transaction

### Debt Simplifier
**Location:** `src/lib/debt-simplifier.ts`

**Function:** `simplifyDebts(balances): Settlement[]`

**Algorithm (Greedy Approach):**
1. Filter out zero balances (< 0.01)
2. Separate creditors (positive) and debtors (negative)
3. Sort creditors descending by balance
4. Sort debtors ascending by balance (most negative first)
5. While creditors and debtors exist:
   - Match largest creditor with largest debtor
   - Create settlement for minimum of creditor balance and absolute debtor balance
   - Update balances
   - Remove settled parties
6. Return array of Settlement objects

**Complexity:** O(k log k) where k = number of non-zero balances

**Result:** Minimizes number of transactions needed to settle all debts

---

## 🎨 UI/UX Features

### Design Philosophy
- **Minimal Cards:** Borderless cards with subtle backgrounds
- **Clean Layout:** Clear separation between sections using separators
- **Responsive:** Works on desktop and mobile devices
- **Modern:** Uses Tailwind CSS with shadcn/ui components
- **Accessible:** Built on Radix UI primitives

### Visual Elements
- Color-coded balances (positive/negative)
- Badges for status indicators
- Icons from Lucide React
- Consistent spacing and typography
- Smooth transitions and interactions

### User Flow
1. **Landing:** User sees session manager with create/join options
2. **Create Event:** Dialog prompts for event name
3. **Event View:** Event name and date shown at top
4. **Add Participants:** Add people to the event
5. **Add Expenses:** Record transactions
6. **View Balances:** See who owes what
7. **View Settlements:** See optimized payment suggestions
8. **Reset:** Option to clear all data

---

## 🔐 Session Management

### Session ID Format
- 6-8 alphanumeric characters
- Uppercase letters and numbers only
- Validated using regex: `/^[A-Z0-9]{6,8}$/i`
- Generated using `nanoid` with custom alphabet

### Session Storage
- Session ID stored in URL query parameter: `?session=XXXXXX`
- Persists across page refreshes
- Can be shared via URL
- No authentication required

### Data Isolation
- Each session has isolated data in IndexedDB
- Session ID used as key for all data
- No cross-session data leakage

---

## 🚀 Key Workflows

### Creating a New Event
1. User clicks "Create New Event"
2. Dialog opens requesting event name
3. User enters name and submits
4. System generates 6-8 character session ID
5. Navigates to event page with session ID in URL
6. Event name saved to IndexedDB
7. URL cleaned up after save

### Adding an Expense
1. User fills expense form:
   - Selects payer
   - Selects beneficiaries
   - Enters amount
   - Adds description
2. Form validates inputs
3. Transaction saved to IndexedDB with auto-generated ID
4. Balances recalculated automatically
5. Settlements regenerated if needed

### Calculating Settlements
1. Balances calculated from all transactions
2. Debt simplifier algorithm runs
3. Optimal settlement paths generated
4. UI displays who should pay whom
5. Updates automatically when transactions change

---

## 📈 Performance Considerations

### Client-Side Only
- All data stored locally in browser
- No network latency for operations
- Works offline after initial load
- Fast read/write operations

### IndexedDB Benefits
- Structured storage with indexing
- Asynchronous operations
- Large storage capacity
- Persistent across browser sessions

### React Optimizations
- Hooks provide reactive updates
- Efficient re-renders
- Minimal state management
- Component composition

---

## 🔄 State Management

### Approach
- **No Global State:** Uses React hooks and local state
- **IndexedDB as Source of Truth:** All data persisted in database
- **Reactive Updates:** Hooks automatically reload when data changes
- **Optimistic UI:** Updates happen immediately

### Data Flow
```
User Action → Hook → SessionAPI → IndexedDB
                              ↓
User Action → Hook ← IndexedDB (reactive update)
```

---

## 🐛 Known Limitations

1. **Browser Storage Only:** Data is local to browser, not synced across devices
2. **No Backend:** Cannot persist data to cloud
3. **No Authentication:** Anyone with session ID can access event
4. **No Real-time Sync:** Multiple tabs don't sync automatically
5. **No Currency Conversion:** Assumes single currency
6. **Equal Split Only:** Cannot specify custom split ratios
7. **No Payment Tracking:** Doesn't track if settlements were paid
8. **No History:** Cannot view historical events after reset

---

## 🔮 Potential Enhancements

### Short-term
- [ ] Currency selection and formatting
- [ ] Custom split ratios per expense
- [ ] Export data as CSV/JSON
- [ ] Print-friendly settlement view
- [ ] Dark mode support
- [ ] Better mobile responsiveness

### Medium-term
- [ ] Backend integration for cloud sync
- [ ] User authentication
- [ ] Email sharing of events
- [ ] Payment tracking
- [ ] Recurring expenses
- [ ] Expense categories/tags

### Long-term
- [ ] Multi-currency support
- [ ] Integration with payment apps
- [ ] Mobile app (React Native)
- [ ] Historical event archive
- [ ] Analytics and insights
- [ ] Group management features

---

## 📝 Code Quality

### TypeScript
- Full type coverage
- Interfaces for all data models
- Type-safe API calls
- No `any` types (where possible)

### Structure
- Clear separation of concerns
- Reusable components
- DRY principle followed
- Consistent naming conventions

### Best Practices
- Async/await for async operations
- Error handling in hooks
- Loading states managed
- Clean component composition

---

## 🧪 Testing Considerations

**Current Status:** No test suite implemented

**Recommended Tests:**
- Unit tests for algorithms (debt simplifier, balance calculator)
- Component tests for UI components
- Hook tests for custom hooks
- Integration tests for workflows
- E2E tests for user journeys

---

## 📦 Build & Deployment

### Build Commands
```bash
npm run dev    # Development server
npm run build  # Production build
npm run start  # Production server
npm run lint   # Lint code
```

### Build Output
- Static assets optimized
- TypeScript compiled to JavaScript
- CSS processed and optimized
- Next.js optimized bundle

### Deployment
- Ready for Vercel deployment
- Can be deployed to any static hosting
- No server required
- Environment variables not used

---

## 📚 Dependencies Breakdown

### Production Dependencies
- **next** - React framework
- **react/react-dom** - UI library
- **nanoid** - ID generation
- **lucide-react** - Icons
- **@radix-ui/*** - UI primitives
- **tailwind-merge** - Style utilities
- **clsx** - Class name utilities

### Development Dependencies
- **typescript** - Type checking
- **tailwindcss** - CSS framework
- **eslint** - Code linting
- **@types/*** - TypeScript definitions

---

## 🎓 Learning Resources

This project demonstrates:
- Next.js App Router usage
- IndexedDB integration
- React hooks patterns
- TypeScript in React
- Component composition
- Algorithm implementation
- State management patterns

---

## 📄 License

Private project - no license specified

---

## 👥 Contributors

- Initial development and maintenance

---

## 📞 Support

For issues or questions, refer to the project repository or documentation.

---

**Report Generated:** $(date)  
**Project Version:** 0.1.0  
**Lines of Code:** ~2,000+ (estimated)  
**Components:** 17  
**Hooks:** 6  
**Library Files:** 8

