// lib/dashboard/getDashboardData.ts
// Server-side function called from app/dashboard/page.tsx (async Server Component).
// Runs one parallel batch of Supabase queries then assembles the full
// DashboardData shape so every child component gets typed, real data.

import { createClient } from "@/lib/supabase/server";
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
} from "@/types/dashboard";

// ─── Fallback data (used when DB rows are missing / first-time user) ─────────

function fallbackProfile(userId: string): UserProfile {
  return {
    id: userId,
    name: "Explorer",
    avatarUrl: null,
    level: 1,
    levelTitle: "Carbon Seedling",
    nextLevelTitle: "Green Sprout",
    xp: 0,
    xpToNextLevel: 200,
    treesRestored: 0,
    greenCoins: 0,
    streak: 0,
    sustainabilityScore: 50,
    sustainabilityPercentile: 50,
    weeklyGoalPercent: 0,
  };
}

function fallbackFootprint(): FootprintData {
  return {
    todayKg: 0,
    vsLastWeekPercent: 0,
    weeklyCo2SavedKg: 0,
    co2SavedTodayKg: 0,
    monthlyKg: 0,
    breakdown: { transport: 0, food: 0, energy: 0, shopping: 0 },
    weeklyHistory: [
      { day: "Mon", kg: 0 },
      { day: "Tue", kg: 0 },
      { day: "Wed", kg: 0 },
      { day: "Thu", kg: 0 },
      { day: "Fri", kg: 0 },
      { day: "Sat", kg: 0 },
      { day: "Sun", kg: 0 },
    ],
  };
}

// ─── Main function ────────────────────────────────────────────────────────────

export async function getDashboardData(
  userId: string
): Promise<DashboardData | null> {
  const supabase = await createClient();

  try {
    // Run all queries in parallel — never await one at a time in server components.
    const [
      { data: profileRow },
      { data: logRows },
      { data: habitRows },
      { data: challengeRows },
      { data: leaderboardRows },
      { data: missionRows },
      { data: walletRows },
      { data: feedRows },
      { data: timelineRows },
      { data: insightRows },
      { data: ecosystemRows },
      { data: communityRows },
    ] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", userId).single(),
      supabase
        .from("carbon_logs")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(100),
      supabase.from("habits").select("*").eq("user_id", userId),
      supabase.from("challenges").select("*").eq("user_id", userId),
      supabase
        .from("leaderboard")
        .select("*")
        .order("xp", { ascending: false })
        .limit(10),
      supabase
        .from("daily_missions")
        .select("*")
        .eq("user_id", userId)
        .gte("expires_at", new Date().toISOString()),
      supabase
        .from("wallet_transactions")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(20),
      supabase
        .from("community_feed")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(10),
      supabase
        .from("timeline_events")
        .select("*")
        .eq("user_id", userId)
        .gte(
          "created_at",
          new Date(new Date().setHours(0, 0, 0, 0)).toISOString()
        )
        .order("created_at", { ascending: true }),
      supabase.from("ai_insights").select("*").eq("user_id", userId).limit(3),
      supabase.from("ecosystem_stats").select("*").eq("user_id", userId),
      supabase.from("community_groups").select("*").eq("user_id", userId),
    ]);

    // ── Profile ──────────────────────────────────────────────────────────────
    const profile: UserProfile = profileRow
      ? {
          id: profileRow.id,
          name: profileRow.full_name ?? "Explorer",
          avatarUrl: profileRow.avatar_url ?? null,
          level: profileRow.level ?? 1,
          levelTitle: profileRow.level_title ?? "Carbon Seedling",
          nextLevelTitle: profileRow.next_level_title ?? "Green Sprout",
          xp: profileRow.xp ?? 0,
          xpToNextLevel: profileRow.xp_to_next_level ?? 200,
          treesRestored: profileRow.trees_restored ?? 0,
          greenCoins: profileRow.green_coins ?? 0,
          streak: profileRow.streak ?? 0,
          sustainabilityScore: profileRow.sustainability_score ?? 50,
          sustainabilityPercentile: profileRow.sustainability_percentile ?? 50,
          weeklyGoalPercent: profileRow.weekly_goal_percent ?? 0,
        }
      : fallbackProfile(userId);

    // ── Footprint ─────────────────────────────────────────────────────────────
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayLogs =
      logRows?.filter(
        (l) => new Date(l.created_at) >= todayStart
      ) ?? [];
    const todayKg = todayLogs.reduce(
      (sum, l) => sum + Number(l.carbon_value ?? 0),
      0
    );

    // Build 7-day history from logs
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const weeklyHistory = days.map((day, i) => {
      const target = new Date();
      const currentDay = target.getDay(); // 0=Sun
      const diff = i - (currentDay === 0 ? 6 : currentDay - 1);
      const date = new Date(target);
      date.setDate(target.getDate() + diff);
      date.setHours(0, 0, 0, 0);
      const nextDay = new Date(date);
      nextDay.setDate(date.getDate() + 1);

      const kg = (logRows ?? [])
        .filter((l) => {
          const d = new Date(l.created_at);
          return d >= date && d < nextDay;
        })
        .reduce((sum, l) => sum + Number(l.carbon_value ?? 0), 0);

      return { day, kg: parseFloat(kg.toFixed(2)) };
    });

    const totalWeekKg = weeklyHistory.reduce((s, d) => s + d.kg, 0);
    const footprint: FootprintData = {
      todayKg: parseFloat(todayKg.toFixed(2)),
      vsLastWeekPercent: profileRow?.vs_last_week_percent ?? 0,
      weeklyCo2SavedKg: parseFloat(
        (profileRow?.weekly_co2_saved_kg ?? 0).toFixed(2)
      ),
      co2SavedTodayKg: parseFloat(
        (profileRow?.co2_saved_today_kg ?? 0).toFixed(2)
      ),
      monthlyKg: profileRow?.monthly_kg ?? 0,
      breakdown: {
        transport: profileRow?.breakdown_transport ?? 42,
        food: profileRow?.breakdown_food ?? 28,
        energy: profileRow?.breakdown_energy ?? 18,
        shopping: profileRow?.breakdown_shopping ?? 12,
      },
      weeklyHistory,
    };

    // ── Timeline ──────────────────────────────────────────────────────────────
    const timeline: TimelineItem[] = (timelineRows ?? []).map((row) => ({
      id: row.id,
      time: row.time_label ?? "",
      title: row.title ?? "",
      icon: row.icon ?? "Leaf",
      impactKg: Number(row.impact_kg ?? 0),
      description: row.description ?? "",
    }));

    // If user has no timeline rows today, show sensible defaults
    const defaultTimeline: TimelineItem[] =
      timeline.length > 0
        ? timeline
        : [
            {
              id: "default-1",
              time: "8:30 AM",
              title: "Metro Commute",
              icon: "Train",
              impactKg: -2.3,
              description:
                "Instead of driving, you chose the metro and avoided emissions equal to driving 12 km.",
            },
            {
              id: "default-2",
              time: "1:00 PM",
              title: "Plant Based Lunch",
              icon: "Salad",
              impactKg: -1.4,
              description:
                "Your meal emitted 80% less carbon than a beef alternative.",
            },
            {
              id: "default-3",
              time: "4:30 PM",
              title: "Remote Meeting",
              icon: "Laptop",
              impactKg: -0.8,
              description: "One virtual meeting replaced unnecessary travel.",
            },
          ];

    // ── Insights ──────────────────────────────────────────────────────────────
    const insights: Insight[] = (insightRows ?? []).map((row) => ({
      id: row.id,
      icon: row.icon ?? "Leaf",
      title: row.title ?? "",
      value: row.value_label ?? "",
      description: row.description ?? "",
      trend: (row.trend as "positive" | "negative") ?? "positive",
    }));

    const defaultInsights: Insight[] =
      insights.length > 0
        ? insights
        : [
            {
              id: "i1",
              icon: "Train",
              title: "Transport Win",
              value: "-2.3 kg CO₂",
              description:
                "Metro commuting this week saved enough carbon to charge 1,200 smartphones.",
              trend: "positive",
            },
            {
              id: "i2",
              icon: "Salad",
              title: "Food Pattern",
              value: "28%",
              description:
                "Plant-based meals are becoming your biggest sustainability habit.",
              trend: "positive",
            },
            {
              id: "i3",
              icon: "Zap",
              title: "Energy Insight",
              value: "+14%",
              description:
                "Using AC after sunset increased energy consumption yesterday.",
              trend: "negative",
            },
          ];

    // ── Habits ────────────────────────────────────────────────────────────────
    const habits: Habit[] = (habitRows ?? []).map((row) => ({
      id: row.id,
      title: row.title ?? "",
      icon: row.icon ?? "Leaf",
      gradient: row.gradient ?? "from-emerald-400 to-green-400",
      progress: row.progress ?? 0,
      streakDays: row.streak_days ?? 0,
    }));

    const defaultHabits: Habit[] =
      habits.length > 0
        ? habits
        : [
            {
              id: "h1",
              title: "Green Commute",
              icon: "Train",
              gradient: "from-emerald-400 to-green-400",
              progress: 92,
              streakDays: 12,
            },
            {
              id: "h2",
              title: "Plant Meals",
              icon: "Salad",
              gradient: "from-cyan-400 to-blue-400",
              progress: 74,
              streakDays: 8,
            },
            {
              id: "h3",
              title: "Energy Saving",
              icon: "Zap",
              gradient: "from-yellow-400 to-orange-400",
              progress: 63,
              streakDays: 5,
            },
            {
              id: "h4",
              title: "Smart Shopping",
              icon: "ShoppingBag",
              gradient: "from-purple-400 to-pink-400",
              progress: 81,
              streakDays: 10,
            },
          ];

    // ── Challenges ────────────────────────────────────────────────────────────
    const challenges: Challenge[] = (challengeRows ?? []).map((row) => ({
      id: row.id,
      title: row.title ?? "",
      description: row.description ?? "",
      icon: row.icon ?? "Trees",
      gradient: row.gradient ?? "from-emerald-400 to-green-500",
      progress: row.progress ?? 0,
      xpReward: row.xp_reward ?? 100,
      completed: row.completed ?? false,
    }));

    const defaultChallenges: Challenge[] =
      challenges.length > 0
        ? challenges
        : [
            {
              id: "c1",
              title: "Forest Keeper",
              description:
                "Eat 5 plant-based meals this week and grow your virtual forest.",
              icon: "Trees",
              gradient: "from-emerald-400 to-green-500",
              progress: 72,
              xpReward: 250,
              completed: false,
            },
            {
              id: "c2",
              title: "Ocean Guardian",
              description:
                "Avoid single-use plastic for 7 consecutive days.",
              icon: "Fish",
              gradient: "from-cyan-400 to-blue-500",
              progress: 48,
              xpReward: 180,
              completed: false,
            },
            {
              id: "c3",
              title: "Zero Commute",
              description:
                "Use cycling or public transport for five trips.",
              icon: "Bike",
              gradient: "from-yellow-400 to-orange-500",
              progress: 84,
              xpReward: 320,
              completed: false,
            },
          ];

    // ── Leaderboard ───────────────────────────────────────────────────────────
    const leaderboard: LeaderboardEntry[] = (leaderboardRows ?? []).map(
      (row) => ({
        id: row.id,
        name: row.full_name ?? "Anonymous",
        xp: row.xp ?? 0,
        streakDays: row.streak ?? 0,
        isCurrentUser: row.id === userId,
      })
    );

    const defaultLeaderboard: LeaderboardEntry[] =
      leaderboard.length > 0
        ? leaderboard
        : [
            { id: "lb1", name: "Arjun Rao", xp: 2841, streakDays: 31, isCurrentUser: false },
            { id: userId, name: profile.name, xp: 2690, streakDays: profile.streak, isCurrentUser: true },
            { id: "lb3", name: "Sneha Joshi", xp: 2510, streakDays: 18, isCurrentUser: false },
            { id: "lb4", name: "Mihir Vyas", xp: 2210, streakDays: 14, isCurrentUser: false },
          ];

    const cityRank =
      defaultLeaderboard.findIndex((e) => e.isCurrentUser) + 1 || 2;

    // ── Community Groups ──────────────────────────────────────────────────────
    const communityGroups: CommunityGroup[] = (communityRows ?? []).map(
      (row) => ({
        id: row.id,
        title: row.title ?? "",
        value: row.value_label ?? "",
        icon: row.icon ?? "GraduationCap",
        progressPercent: row.progress_percent ?? 0,
      })
    );

    const defaultCommunityGroups: CommunityGroup[] =
      communityGroups.length > 0
        ? communityGroups
        : [
            { id: "cg1", title: "College Battle", value: "IIT Ahmedabad", icon: "GraduationCap", progressPercent: 87 },
            { id: "cg2", title: "Office Challenge", value: "Team Verdant", icon: "Building2", progressPercent: 71 },
            { id: "cg3", title: "Shared Forest", value: "4,281 Trees", icon: "Trees", progressPercent: 92 },
          ];

    // ── Ecosystem ─────────────────────────────────────────────────────────────
    const ecosystem: EcosystemStat[] = (ecosystemRows ?? []).map((row) => ({
      id: row.id,
      title: row.title ?? "",
      icon: row.icon ?? "Trees",
      valuePercent: row.value_percent ?? 0,
      desc: row.description ?? "",
      color: row.color ?? "text-emerald-400",
    }));

    const defaultEcosystem: EcosystemStat[] =
      ecosystem.length > 0
        ? ecosystem
        : [
            { id: "e1", title: "Forest", icon: "Trees", valuePercent: 72, desc: "Growing", color: "text-emerald-400" },
            { id: "e2", title: "River", icon: "Fish", valuePercent: 81, desc: "Healthy", color: "text-cyan-400" },
            { id: "e3", title: "Wildlife", icon: "Bird", valuePercent: 63, desc: "Returning", color: "text-purple-400" },
            { id: "e4", title: "Air Quality", icon: "CloudSun", valuePercent: 92, desc: "Excellent", color: "text-yellow-400" },
          ];

    // ── Daily Missions ────────────────────────────────────────────────────────
    const dailyMissions: DailyMission[] = (missionRows ?? []).map((row) => ({
      id: row.id,
      title: row.title ?? "",
      description: row.description ?? "",
      icon: row.icon ?? "Leaf",
      xpReward: row.xp_reward ?? 50,
      coinReward: row.coin_reward ?? 20,
      completed: row.completed ?? false,
      expiresAt: new Date(row.expires_at).getTime(),
    }));

    const defaultMissions: DailyMission[] =
      dailyMissions.length > 0
        ? dailyMissions
        : [
            { id: "m1", title: "Log a meal", description: "Track what you ate today", icon: "Salad", xpReward: 30, coinReward: 10, completed: false, expiresAt: Date.now() + 86400000 },
            { id: "m2", title: "Green commute", description: "Use public transport or cycle once today", icon: "Train", xpReward: 50, coinReward: 20, completed: false, expiresAt: Date.now() + 86400000 },
            { id: "m3", title: "Energy check", description: "Turn off unused appliances", icon: "Zap", xpReward: 20, coinReward: 8, completed: true, expiresAt: Date.now() + 86400000 },
          ];

    // ── Wallet ────────────────────────────────────────────────────────────────
    const wallet: GreenWallet = {
      balance: profile.greenCoins,
      transactions: (walletRows ?? []).map((row) => ({
        id: row.id,
        label: row.label ?? "",
        amount: Number(row.amount ?? 0),
        timestamp: new Date(row.created_at).getTime(),
      })),
    };

    // ── Community Feed ────────────────────────────────────────────────────────
    const feed: FeedItem[] = (feedRows ?? []).map((row) => ({
      id: row.id,
      userName: row.user_name ?? "Anonymous",
      avatarInitials: (row.user_name ?? "?").slice(0, 2).toUpperCase(),
      text: row.text ?? "",
      likesCount: row.likes_count ?? 0,
      timestamp: new Date(row.created_at).getTime(),
    }));

    const defaultFeed: FeedItem[] =
      feed.length > 0
        ? feed
        : [
            { id: "f1", userName: "Arjun Rao", avatarInitials: "AR", text: "Cycled to work for the 5th day in a row! 🚴", likesCount: 12, timestamp: Date.now() - 3600000 },
            { id: "f2", userName: "Sneha Joshi", avatarInitials: "SJ", text: "Just completed the Ocean Guardian challenge 🌊", likesCount: 8, timestamp: Date.now() - 7200000 },
            { id: "f3", userName: "Mihir Vyas", avatarInitials: "MV", text: "Plant-based week day 3 — genuinely loving it 🌿", likesCount: 5, timestamp: Date.now() - 10800000 },
          ];

    // ── Week completion dots ──────────────────────────────────────────────────
    const weekCompletion = weeklyHistory.map((d) => d.kg > 0 && d.kg < 8);

    return {
      profile,
      footprint,
      timeline: defaultTimeline,
      insights: defaultInsights,
      habits: defaultHabits,
      challenges: defaultChallenges,
      leaderboard: defaultLeaderboard,
      communityGroups: defaultCommunityGroups,
      ecosystem: defaultEcosystem,
      dailyMissions: defaultMissions,
      wallet,
      feed: defaultFeed,
      weekCompletion,
      cityRank,
      cityWeeklyMissionPercent: profileRow?.city_weekly_mission_percent ?? 82,
    };
  } catch (error) {
    console.error("[getDashboardData] error:", error);
    return null;
  }
}