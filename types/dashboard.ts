// types/dashboard.ts
// Single source of truth for every shape used across the dashboard.
// Import from here — never redefine inline.

// ─── Profile ────────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl: string | null;
  level: number;
  levelTitle: string;        // e.g. "Carbon Sentinel"
  nextLevelTitle: string;    // e.g. "Planet Guardian"
  xp: number;
  xpToNextLevel: number;
  treesRestored: number;
  greenCoins: number;
  streak: number;            // current day streak
  sustainabilityScore: number;         // 0–100
  sustainabilityPercentile: number;    // e.g. 87 → "better than 87%"
  weeklyGoalPercent: number;           // 0–100
}

// ─── Footprint ──────────────────────────────────────────────────────────────

export interface FootprintData {
  todayKg: number;
  vsLastWeekPercent: number;   // negative = improvement
  weeklyCo2SavedKg: number;
  co2SavedTodayKg: number;
  monthlyKg: number;
  breakdown: {
    transport: number;  // percentage 0-100
    food: number;
    energy: number;
    shopping: number;
  };
  weeklyHistory: DailyEntry[];
}

export interface DailyEntry {
  day: string;   // "Mon" | "Tue" …
  kg: number;
}

// ─── Timeline ───────────────────────────────────────────────────────────────

export interface TimelineItem {
  id: string;
  time: string;        // "8:30 AM"
  title: string;       // "Metro Commute"
  icon: string;        // key into iconMap — e.g. "Train"
  impactKg: number;    // positive = saved, negative = emitted
  description: string;
}

// ─── AI Insights ────────────────────────────────────────────────────────────

export type InsightTrend = "positive" | "negative";

export interface Insight {
  id: string;
  icon: string;        // key into iconMap
  title: string;
  value: string;       // e.g. "-2.3 kg CO₂" or "28%"
  description: string;
  trend: InsightTrend;
}

// ─── Coach Messages ──────────────────────────────────────────────────────────

export type MessageSender = "ai" | "user";

export interface CoachMessage {
  id: string;
  from: MessageSender;
  text: string;
  timestamp: number;
}

// ─── Habits ─────────────────────────────────────────────────────────────────

export interface Habit {
  id: string;
  title: string;
  icon: string;        // key into iconMap
  gradient: string;    // Tailwind gradient string e.g. "from-emerald-400 to-green-400"
  progress: number;    // 0–100
  streakDays: number;
}

// ─── Challenges ──────────────────────────────────────────────────────────────

export interface Challenge {
  id: string;
  title: string;
  description: string;
  icon: string;        // key into iconMap
  gradient: string;
  progress: number;    // 0–100
  xpReward: number;
  completed: boolean;
}

// ─── Community ───────────────────────────────────────────────────────────────

export interface LeaderboardEntry {
  id: string;
  name: string;
  xp: number;
  streakDays: number;
  isCurrentUser: boolean;
}

export interface CommunityGroup {
  id: string;
  title: string;
  value: string;       // e.g. "IIT Ahmedabad"
  icon: string;        // key into iconMap
  progressPercent: number;
}

// ─── Ecosystem ───────────────────────────────────────────────────────────────

export interface EcosystemStat {
  id: string;
  title: string;       // "Forest" | "River" | "Wildlife" | "Air Quality"
  icon: string;        // key into iconMap
  valuePercent: number;
  desc: string;        // "Growing" | "Healthy" …
  color: string;       // Tailwind text color e.g. "text-emerald-400"
}

// ─── Daily Missions ──────────────────────────────────────────────────────────

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  completed: boolean;
  expiresAt: number;   // unix ms
}

// ─── Green Wallet ────────────────────────────────────────────────────────────

export interface WalletTransaction {
  id: string;
  label: string;
  amount: number;      // positive = earned, negative = spent
  timestamp: number;
}

export interface GreenWallet {
  balance: number;
  transactions: WalletTransaction[];
}

// ─── Community Feed ──────────────────────────────────────────────────────────

export interface FeedItem {
  id: string;
  userName: string;
  avatarInitials: string;
  text: string;
  likesCount: number;
  timestamp: number;
}

// ─── Full Dashboard Aggregate ─────────────────────────────────────────────────

export interface DashboardData {
  profile: UserProfile;
  footprint: FootprintData;
  timeline: TimelineItem[];
  insights: Insight[];
  habits: Habit[];
  challenges: Challenge[];
  leaderboard: LeaderboardEntry[];
  communityGroups: CommunityGroup[];
  ecosystem: EcosystemStat[];
  dailyMissions: DailyMission[];
  wallet: GreenWallet;
  feed: FeedItem[];
  weekCompletion: boolean[];    // [Mon, Tue, Wed, Thu, Fri, Sat, Sun]
  cityRank: number;
  cityWeeklyMissionPercent: number;
}