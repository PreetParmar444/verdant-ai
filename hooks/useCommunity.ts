"use client";

import { useEffect, useState } from "react";

import {
  getCommunityState,
  saveCommunityState,
} from "@/lib/communityStore";

export default function useCommunity() {

  const [community, setCommunity] =
    useState(getCommunityState());

  useEffect(() => {

    saveCommunityState(community);

  }, [community]);

  function joinChallenge(id: string) {

    if (
      community.joinedChallenges.includes(id)
    )
      return;

    setCommunity({

      ...community,

      joinedChallenges: [

        ...community.joinedChallenges,

        id,

      ],

    });

  }

  function joinGroup(id: string) {

    if (
      community.joinedGroups.includes(id)
    )
      return;

    setCommunity({

      ...community,

      joinedGroups: [

        ...community.joinedGroups,

        id,

      ],

    });

  }

  function joinCommunity() {

    setCommunity({

      ...community,

      communityMember: true,

    });

  }

  return {

    community,

    joinChallenge,

    joinGroup,

    joinCommunity,

  };

}