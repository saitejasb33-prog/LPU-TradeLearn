import { 
  User, 
  Profile, 
  PaperAccount, 
  Position, 
  Order, 
  ClosedTrade, 
  JournalEntry, 
  AccountLedgerEntry,
  RoadmapLevel
} from '../types';
import { 
  loadUserLessonProgressFromDb, 
  reconcileRoadmapWithProgress 
} from './learningService';

const USERS_DIRECTORY_KEY = 'trademaster_users_directory';
const ACTIVE_SESSION_KEY = 'trademaster_active_session_userId';

export const DEFAULT_PAPER_ACCOUNT: PaperAccount = {
  startingBalance: 100000,
  availableCash: 100000,
  cashBalance: 100000,
  portfolioValue: 100000,
  equity: 100000,
  availableFunds: 100000,
  investedValue: 0,
  realizedPnL: 0,
  unrealizedPnL: 0,
  totalPnL: 0,
  totalTrades: 0,
  winningTrades: 0,
  losingTrades: 0,
  winRate: 0
};

export const DEFAULT_LEDGER_START: AccountLedgerEntry = {
  id: 'ldg_init',
  timestamp: new Date().toISOString(),
  type: 'STARTING_BALANCE',
  description: 'Initial virtual capital grant for paper trading training',
  amount: 100000,
  balance: 100000
};

/**
 * Loads user directory from storage (PRD V25.0 Section 6)
 */
export function loadUsersDirectory(): Record<string, User> {
  try {
    const raw = localStorage.getItem(USERS_DIRECTORY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.error('[UserAccountService] Failed to load users directory:', err);
    return {};
  }
}

/**
 * Saves user directory to storage
 */
export function saveUsersDirectory(directory: Record<string, User>): void {
  try {
    localStorage.setItem(USERS_DIRECTORY_KEY, JSON.stringify(directory));
  } catch (err) {
    console.error('[UserAccountService] Failed to save users directory:', err);
  }
}

/**
 * Authoritatively searches for an existing user by Google ID, email, or user ID (PRD V25.0 Section 6, 7, 8)
 */
export function findUserByIdentity(query: {
  googleId?: string;
  email?: string;
  userId?: string;
}): User | null {
  const directory = loadUsersDirectory();
  const usersList = Object.values(directory);

  // 1. Match by Google ID (stable provider identity)
  if (query.googleId) {
    const byGoogle = usersList.find(u => u.providerUserId === query.googleId);
    if (byGoogle) return byGoogle;
  }

  // 2. Match by Email (case-insensitive)
  if (query.email) {
    const targetEmail = query.email.trim().toLowerCase();
    const byEmail = usersList.find(u => u.email && u.email.trim().toLowerCase() === targetEmail);
    if (byEmail) return byEmail;
  }

  // 3. Match by User ID
  if (query.userId) {
    const byId = directory[query.userId];
    if (byId) return byId;
  }

  return null;
}

/**
 * Registers or updates a user in the authoritative directory (PRD V25.0 Section 10 & 19)
 */
export function saveUserToDirectory(user: User): void {
  const directory = loadUsersDirectory();
  directory[user.id] = {
    ...user,
    updatedAt: new Date().toISOString()
  };
  saveUsersDirectory(directory);
}

/**
 * Active Session management (PRD V25.0 Section 22)
 */
export function getActiveSessionUserId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_SESSION_KEY) || null;
  } catch {
    return null;
  }
}

export function setActiveSessionUserId(userId: string | null): void {
  try {
    if (userId) {
      localStorage.setItem(ACTIVE_SESSION_KEY, userId);
    } else {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    }
  } catch (err) {
    console.error('[UserAccountService] Error setting active session:', err);
  }
}

// User-scoped storage keys
function userKey(userId: string, component: string): string {
  return `trademaster_user_${component}_${userId}`;
}

/**
 * Saves a specific user data component to persistent storage (PRD V25.0 Section 9)
 */
export function saveUserComponent<T>(userId: string, component: string, data: T): void {
  try {
    localStorage.setItem(userKey(userId, component), JSON.stringify(data));
  } catch (err) {
    console.error(`[UserAccountService] Failed to save ${component} for user ${userId}:`, err);
  }
}

/**
 * Reads a specific user data component from persistent storage
 */
export function loadUserComponent<T>(userId: string, component: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(userKey(userId, component));
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Loads ALL persistent data for a specific user (PRD V25.0 Section 3, 9, 11, 12, 13)
 */
export function loadFullUserData(userId: string): {
  profile: Profile | null;
  paperAccount: PaperAccount;
  positions: Position[];
  orders: Order[];
  trades: ClosedTrade[];
  journal: JournalEntry[];
  ledger: AccountLedgerEntry[];
  roadmap: RoadmapLevel[];
  completedLessonsCount: number;
  totalLessonsCount: number;
  overallLearningProgress: number;
} {
  // 1. Profile
  const profile = loadUserComponent<Profile | null>(userId, 'profile', null);

  // 2. Paper Account (PRD Section 11: Preserve exact cash and P&L)
  const paperAccount = loadUserComponent<PaperAccount>(userId, 'paper', DEFAULT_PAPER_ACCOUNT);

  // 3. Trading activity
  const positions = loadUserComponent<Position[]>(userId, 'positions', []);
  const orders = loadUserComponent<Order[]>(userId, 'orders', []);
  const trades = loadUserComponent<ClosedTrade[]>(userId, 'trades', []);
  const journal = loadUserComponent<JournalEntry[]>(userId, 'journal', []);
  const ledger = loadUserComponent<AccountLedgerEntry[]>(userId, 'ledger', [DEFAULT_LEDGER_START]);

  // 4. Authoritative Learning progress (PRD Section 12)
  const userLessonProgress = loadUserLessonProgressFromDb(userId);
  const reconciled = reconcileRoadmapWithProgress(userId, userLessonProgress);

  return {
    profile,
    paperAccount,
    positions,
    orders,
    trades,
    journal,
    ledger,
    roadmap: reconciled.roadmap,
    completedLessonsCount: reconciled.completedCount,
    totalLessonsCount: reconciled.totalCount,
    overallLearningProgress: reconciled.overallProgressPercent
  };
}

/**
 * Saves all active components for a user simultaneously (PRD V25.0 Section 22)
 */
export function commitUserData(userId: string, data: {
  user?: User;
  profile?: Profile | null;
  paperAccount?: PaperAccount;
  positions?: Position[];
  orders?: Order[];
  trades?: ClosedTrade[];
  journal?: JournalEntry[];
  ledger?: AccountLedgerEntry[];
}): void {
  if (!userId) return;

  if (data.user) {
    saveUserToDirectory(data.user);
  }
  if (data.profile) {
    saveUserComponent(userId, 'profile', data.profile);
  }
  if (data.paperAccount) {
    saveUserComponent(userId, 'paper', data.paperAccount);
  }
  if (data.positions) {
    saveUserComponent(userId, 'positions', data.positions);
  }
  if (data.orders) {
    saveUserComponent(userId, 'orders', data.orders);
  }
  if (data.trades) {
    saveUserComponent(userId, 'trades', data.trades);
  }
  if (data.journal) {
    saveUserComponent(userId, 'journal', data.journal);
  }
  if (data.ledger) {
    saveUserComponent(userId, 'ledger', data.ledger);
  }
}
