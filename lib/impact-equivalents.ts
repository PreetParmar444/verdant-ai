// lib/impact-equivalents.ts
// Pure functions that translate abstract kg CO₂ numbers into
// vivid real-world analogies. Used across the awareness engine,
// AI coach, carbon story, and dashboard hero.
//
// Sources for emission factors:
//  - Smartphone charge:      0.0142 kg CO₂ per full charge (US EPA)
//  - Laptop day:             0.013  kg CO₂ per hour × 8h = 0.104/day
//  - LED bulb day (60W):     60W × 24h / 1000 × 0.233 kgCO₂/kWh ≈ 0.336 kg
//  - Tree absorption month:  ~1.83 kg/month (22 kg/year, mature oak)
//  - Driving km (petrol):    0.18 kg/km
//  - Hot shower:             0.12 kg per 8-min shower (gas water heater)

// ─── Smartphone charges ───────────────────────────────────────────────────

const KG_PER_SMARTPHONE_CHARGE = 0.0142;

/** How many smartphones could be fully charged with this CO₂ saved */
export function toSmartphoneCharges(kgCO2: number): number {
  return Math.round(kgCO2 / KG_PER_SMARTPHONE_CHARGE);
}

// ─── Laptop days ─────────────────────────────────────────────────────────

const KG_PER_LAPTOP_DAY = 0.104; // 8 h @ 13 W

/** How many days a laptop could run on this CO₂ saved */
export function toLaptopDays(kgCO2: number): number {
  return Math.round(kgCO2 / KG_PER_LAPTOP_DAY);
}

// ─── LED bulb days ────────────────────────────────────────────────────────

const KG_PER_LED_BULB_DAY = 0.336; // 60W × 24h

/** Days a 60W LED bulb could run on this CO₂ */
export function toLedBulbDays(kgCO2: number): number {
  return Math.round(kgCO2 / KG_PER_LED_BULB_DAY);
}

// ─── Tree absorption ─────────────────────────────────────────────────────

const KG_PER_TREE_MONTH = 1.83;
const KG_PER_TREE_WEEK  = KG_PER_TREE_MONTH / 4.33;

/** Weeks a mature tree needs to absorb this CO₂ */
export function toTreeAbsorptionWeeks(kgCO2: number): number {
  const weeks = kgCO2 / KG_PER_TREE_WEEK;
  return Math.max(1, Math.round(weeks));
}

/** Months a mature tree needs to absorb this CO₂ */
export function toTreeAbsorptionMonths(kgCO2: number): number {
  return Math.max(1, Math.round(kgCO2 / KG_PER_TREE_MONTH));
}

// ─── Driving ─────────────────────────────────────────────────────────────

const KG_PER_KM_CAR = 0.18;

/** How many km of petrol car driving equals this CO₂ */
export function toCarKm(kgCO2: number): number {
  return Math.round(kgCO2 / KG_PER_KM_CAR);
}

// ─── Showers ─────────────────────────────────────────────────────────────

const KG_PER_SHOWER = 0.12;

/** How many hot showers equal this CO₂ */
export function toHotShowers(kgCO2: number): number {
  return Math.round(kgCO2 / KG_PER_SHOWER);
}

// ─── Composite story string ────────────────────────────────────────────────

/**
 * Returns a short, vivid 1-sentence story for a given kg CO₂ amount.
 * Used in the awareness engine and AI coach responses.
 */
export function toImpactStory(kgCO2: number): string {
  const charges = toSmartphoneCharges(kgCO2);
  const bulbDays = toLedBulbDays(kgCO2);
  const treeWeeks = toTreeAbsorptionWeeks(kgCO2);

  return (
    `${kgCO2.toFixed(1)} kg CO₂ — enough to charge ` +
    `${charges.toLocaleString()} smartphones, ` +
    `keep a bulb on for ${bulbDays} days, ` +
    `or what a tree absorbs in ${treeWeeks} week${treeWeeks !== 1 ? "s" : ""}.`
  );
}

// ─── Annual projection ────────────────────────────────────────────────────

/**
 * Given weekly savings, projects annual CO₂ reduction in tonnes.
 */
export function toAnnualTonnes(weeklyKg: number): number {
  return parseFloat(((weeklyKg * 52) / 1000).toFixed(2));
}

// ─── Percentage formatting helper ─────────────────────────────────────────

export function formatPercent(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "↓" : "↑";
  return `${sign} ${abs}%`;
}