"use client";

// context/DashboardContext.tsx
// Wraps the dashboard subtree so every client component can access
// data and actions without prop-drilling.
//
// Pattern:
//   1. app/dashboard/page.tsx (Server Component) fetches data
//   2. Passes it to <DashboardProvider initialData={data}>
//   3. Every child calls useDashboard() to read/update state

import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
} from "react";
import type {
  DashboardData,
  UserProfile,
  FootprintData,
  TimelineItem,
  Insight,
  Habit,
  Challenge,
  LeaderboardEntry,
  CommunityGroup,
  EcosystemStat,
  DailyMission,
  GreenWallet,
  FeedItem,
  CoachMessage,
} from "@/types/dashboard";

// ─── State ────────────────────────────────────────────────────────────────────

interface DashboardState extends DashboardData {
  coachMessages: CoachMessage[];
}

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: "SEND_COACH_MESSAGE"; payload: CoachMessage }
  | { type: "TOGGLE_HABIT_DAY"; payload: number }
  | { type: "COMPLETE_CHALLENGE_STEP"; payload: string }
  | { type: "COMPLETE_MISSION"; payload: string }
  | { type: "LIKE_FEED_ITEM"; payload: string };

function reducer(state: DashboardState, action: Action): DashboardState {
  switch (action.type) {
    case "SEND_COACH_MESSAGE":
      return {
        ...state,
        coachMessages: [...state.coachMessages, action.payload],
      };

    case "TOGGLE_HABIT_DAY": {
      const next = [...state.weekCompletion];
      next[action.payload] = !next[action.payload];
      return { ...state, weekCompletion: next };
    }

    case "COMPLETE_CHALLENGE_STEP":
      return {
        ...state,
        challenges: state.challenges.map((c) =>
          c.id === action.payload
            ? { ...c, progress: Math.min(100, c.progress + 20) }
            : c
        ),
      };

    case "COMPLETE_MISSION":
      return {
        ...state,
        dailyMissions: state.dailyMissions.map((m) =>
          m.id === action.payload ? { ...m, completed: true } : m
        ),
        profile: {
          ...state.profile,
          xp: state.profile.xp + (state.dailyMissions.find((m) => m.id === action.payload)?.xpReward ?? 0),
          greenCoins: state.profile.greenCoins + (state.dailyMissions.find((m) => m.id === action.payload)?.coinReward ?? 0),
        },
      };

    case "LIKE_FEED_ITEM":
      return {
        ...state,
        feed: state.feed.map((f) =>
          f.id === action.payload
            ? { ...f, likesCount: f.likesCount + 1 }
            : f
        ),
      };

    default:
      return state;
  }
}

// ─── Context shape ────────────────────────────────────────────────────────────

interface DashboardContextValue {
  // Data slices (mirrors DashboardData)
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
  weekCompletion: boolean[];
  cityRank: number;
  cityWeeklyMissionPercent: number;

  // Derived values (computed here so components stay dumb)
  xpToNextLevel: number;
  isLeader: boolean;
  xpToCatchUpToLeader: number;
  coachMessages: CoachMessage[];

  // Actions
  sendCoachMessage: (text: string) => void;
  toggleHabitDay: (dayIndex: number) => void;
  completeChallengeStep: (challengeId: string) => void;
  completeMission: (missionId: string) => void;
  likeFeedItem: (feedId: string) => void;
}

// ─── Initial coach messages ───────────────────────────────────────────────────

const INITIAL_COACH_MESSAGES: CoachMessage[] = [
  {
    id: "cm0",
    from: "ai",
    text: "Good morning! Your footprint is already lower than last week — fantastic progress! 🌿",
    timestamp: Date.now() - 60000,
  },
];

// ─── AI reply pool (offline fallback) ────────────────────────────────────────

const AI_REPLIES = [
  "Based on your patterns, the highest-ROI action right now is reducing red meat twice a week — that alone could cut 0.4 kg/day.",
  "Your transport score is excellent. Keep zero-emission commutes through Friday to hit your personal best.",
  "Your biggest home consumer is likely AC or water heating. Setting it 2°C differently saves ~6% per degree.",
  "Compared to others in your city, you're already in the top 20%. Want to set a stretch goal for top 10% next month?",
  "Batching your deliveries to once a week instead of three times could save 0.9 kg CO₂ per week.",
  "Great question! Your food choices are your biggest untapped lever — 28% of your footprint lives here.",
];

let aiReplyIndex = 0;

// ─── Context ──────────────────────────────────────────────────────────────────

const DashboardContext = createContext<DashboardContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

interface DashboardProviderProps {
  initialData: DashboardData;
  children: ReactNode;
}

export function DashboardProvider({
  initialData,
  children,
}: DashboardProviderProps) {
  const [state, dispatch] = useReducer(reducer, {
    ...initialData,
    coachMessages: INITIAL_COACH_MESSAGES,
  });

  // ── Derived values ──────────────────────────────────────────────────────────
  const leader = state.leaderboard[0];
  const currentUser = state.leaderboard.find((e) => e.isCurrentUser);
  const isLeader = leader?.isCurrentUser ?? false;
  const xpToCatchUpToLeader = isLeader
    ? 0
    : Math.max(0, (leader?.xp ?? 0) - (currentUser?.xp ?? 0));

  // ── Actions ─────────────────────────────────────────────────────────────────

  const sendCoachMessage = useCallback((text: string) => {
    const userMsg: CoachMessage = {
      id: `user-${Date.now()}`,
      from: "user",
      text,
      timestamp: Date.now(),
    };
    dispatch({ type: "SEND_COACH_MESSAGE", payload: userMsg });

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiMsg: CoachMessage = {
        id: `ai-${Date.now()}`,
        from: "ai",
        text: AI_REPLIES[aiReplyIndex % AI_REPLIES.length],
        timestamp: Date.now(),
      };
      aiReplyIndex++;
      dispatch({ type: "SEND_COACH_MESSAGE", payload: aiMsg });
    }, 900);
  }, []);

  const toggleHabitDay = useCallback((dayIndex: number) => {
    dispatch({ type: "TOGGLE_HABIT_DAY", payload: dayIndex });
  }, []);

  const completeChallengeStep = useCallback((challengeId: string) => {
    dispatch({ type: "COMPLETE_CHALLENGE_STEP", payload: challengeId });
  }, []);

  const completeMission = useCallback((missionId: string) => {
    dispatch({ type: "COMPLETE_MISSION", payload: missionId });
  }, []);

  const likeFeedItem = useCallback((feedId: string) => {
    dispatch({ type: "LIKE_FEED_ITEM", payload: feedId });
  }, []);

  const value: DashboardContextValue = {
    profile: state.profile,
    footprint: state.footprint,
    timeline: state.timeline,
    insights: state.insights,
    habits: state.habits,
    challenges: state.challenges,
    leaderboard: state.leaderboard,
    communityGroups: state.communityGroups,
    ecosystem: state.ecosystem,
    dailyMissions: state.dailyMissions,
    wallet: state.wallet,
    feed: state.feed,
    weekCompletion: state.weekCompletion,
    cityRank: state.cityRank,
    cityWeeklyMissionPercent: state.cityWeeklyMissionPercent,
    coachMessages: state.coachMessages,
    xpToNextLevel: state.profile.xpToNextLevel,
    isLeader,
    xpToCatchUpToLeader,
    sendCoachMessage,
    toggleHabitDay,
    completeChallengeStep,
    completeMission,
    likeFeedItem,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useDashboard(): DashboardContextValue {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error("useDashboard must be used inside <DashboardProvider>");
  }
  return ctx;
}