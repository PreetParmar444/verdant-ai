export interface CommunityState {
  joinedChallenges: string[];
  joinedGroups: string[];
  communityMember: boolean;
}

const KEY = "verdant-community";

export function getCommunityState(): CommunityState {
  if (typeof window === "undefined") {
    return {
      joinedChallenges: [],
      joinedGroups: [],
      communityMember: false,
    };
  }

  const saved = localStorage.getItem(KEY);

  if (!saved) {
    return {
      joinedChallenges: [],
      joinedGroups: [],
      communityMember: false,
    };
  }

  return JSON.parse(saved);
}

export function saveCommunityState(
  data: CommunityState
) {
  localStorage.setItem(
    KEY,
    JSON.stringify(data)
  );
}