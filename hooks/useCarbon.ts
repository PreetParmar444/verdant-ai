"use client";

import { useEffect, useState } from "react";

import {

  getCarbonProfile,

  saveCarbonProfile,

} from "@/lib/carbonStore";

import { CarbonProfile } from "@/types/carbon";

export default function useCarbon() {

  const [profile, setProfile] =

    useState<CarbonProfile | null>(null);

  useEffect(() => {

    const data = getCarbonProfile();

    if (data) {

      setProfile(data);

    }

  }, []);

  function updateProfile(

    data: CarbonProfile

  ) {

    saveCarbonProfile(data);

    setProfile(data);

  }

  return {

    profile,

    updateProfile,

  };

}