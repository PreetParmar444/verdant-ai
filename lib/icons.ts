// lib/icons.ts
// Every icon used across the dashboard lives here.
// Components receive the string key from the DB and look it up here —
// this way you never store JSX in your database or context.

import {
  Train,
  Salad,
  Laptop,
  Zap,
  ShoppingBag,
  Trees,
  Fish,
  Bike,
  GraduationCap,
  Building2,
  Bird,
  CloudSun,
  Mountain,
  Leaf,
  Car,
  Flame,
  Droplets,
  Sun,
  Wind,
  Recycle,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  // Transport
  Train,
  Car,
  Bike,

  // Food
  Salad,

  // Energy / tech
  Laptop,
  Zap,
  Sun,
  Wind,

  // Shopping
  ShoppingBag,

  // Nature
  Trees,
  Fish,
  Bird,
  CloudSun,
  Mountain,
  Leaf,
  Droplets,
  Flame,
  Recycle,

  // Community / organisation
  GraduationCap,
  Building2,
};

// Helper — returns a fallback icon if the key is missing so the UI
// never crashes on an unexpected DB value.
export function getIcon(key: string): LucideIcon {
  return iconMap[key] ?? Leaf;
}