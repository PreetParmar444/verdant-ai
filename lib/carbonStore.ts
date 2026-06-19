import { CarbonProfile } from "@/types/carbon";

const STORAGE_KEY = "verdant-carbon-profile";

export function saveCarbonProfile(
  profile: CarbonProfile
) {

  localStorage.setItem(

    STORAGE_KEY,

    JSON.stringify(profile)

  );

}

export function getCarbonProfile():

  CarbonProfile | null {

  const data = localStorage.getItem(

    STORAGE_KEY

  );

  if (!data) return null;

  return JSON.parse(data);

}

export function clearCarbonProfile() {

  localStorage.removeItem(

    STORAGE_KEY

  );

}