// Upgrade definitions from Gaslands Refuelled rulebook
import type { Upgrade } from "../types";

// DEFENSIVE UPGRADES
export const DEFENSIVE_UPGRADES: Upgrade[] = [
  {
    name: "Armour Plating",
    description: "+2 Hull Points",
    buildSlots: 1,
    cost: 4,
  },
  {
    name: "Roll Cage",
    description: "Ignore first flip result each game",
    buildSlots: 1,
    cost: 4,
  },
];

// PERFORMANCE UPGRADES
export const PERFORMANCE_UPGRADES: Upgrade[] = [
  {
    name: "Nitro Booster",
    description: "Gain extra movement (Ammo 1)",
    buildSlots: 0,
    cost: 6,
  },
  {
    name: "Tank Tracks",
    description: "-1 Max Gear, +1 Handling. Ignore terrain penalties",
    buildSlots: 1,
    cost: 4,
  },
];

// OFFENSIVE UPGRADES
export const OFFENSIVE_UPGRADES: Upgrade[] = [
  {
    name: "Ram",
    description: "Deal extra collision damage",
    buildSlots: 1,
    cost: 4,
  },
  {
    name: "Exploding Ram",
    description: "Ram that explodes on impact (Ammo 1)",
    buildSlots: 0,
    cost: 3,
  },
  {
    name: "Improvised Sludge Thrower",
    description: "Drop oil slicks behind you",
    buildSlots: 1,
    cost: 2,
  },
];

// CREW UPGRADES
export const CREW_UPGRADES: Upgrade[] = [
  {
    name: "Extra Crewmember",
    description: "+1 Crew (max 2x starting value)",
    buildSlots: 0,
    cost: 4,
  },
];

// WEAPON MODIFICATIONS
export const WEAPON_MODIFICATIONS: Upgrade[] = [
  {
    name: "Turret Mounting",
    description: "Grants 360-degree arc of fire to one weapon",
    buildSlots: 0,
    cost: 0,
  },
];

// MISHKIN-ONLY UPGRADES (Electrical)
export const MISHKIN_UPGRADES: Upgrade[] = [
  {
    name: "Experimental Nuclear Engine",
    description: "Electrical upgrade with special movement rules",
    buildSlots: 0,
    cost: 5,
  },
  {
    name: "Experimental Teleporter",
    description: "Electrical upgrade allowing teleportation",
    buildSlots: 0,
    cost: 7,
  },
];

// All upgrades combined
export const ALL_UPGRADES: Upgrade[] = [
  ...DEFENSIVE_UPGRADES,
  ...PERFORMANCE_UPGRADES,
  ...OFFENSIVE_UPGRADES,
  ...CREW_UPGRADES,
  ...WEAPON_MODIFICATIONS,
  ...MISHKIN_UPGRADES,
];

// Helper function to get upgrade by name
export const getUpgradeByName = (name: string): Upgrade | undefined => {
  return ALL_UPGRADES.find((u) => u.name === name);
};

// Helper function to get upgrades available for a sponsor
export const getUpgradesForSponsor = (
  sponsorName: string | null
): Upgrade[] => {
  if (!sponsorName) return ALL_UPGRADES;

  if (sponsorName === "Mishkin") {
    return ALL_UPGRADES; // Mishkin can use all upgrades
  }

  // Other sponsors cannot use Mishkin-only upgrades
  return ALL_UPGRADES.filter((u) => !MISHKIN_UPGRADES.includes(u));
};

// Helper function to get upgrades by category
export const getUpgradesByCategory = (category: string): Upgrade[] => {
  switch (category) {
    case "Defensive":
      return DEFENSIVE_UPGRADES;
    case "Performance":
      return PERFORMANCE_UPGRADES;
    case "Offensive":
      return OFFENSIVE_UPGRADES;
    case "Crew":
      return CREW_UPGRADES;
    case "Weapon Modifications":
      return WEAPON_MODIFICATIONS;
    case "Mishkin Only":
      return MISHKIN_UPGRADES;
    default:
      return ALL_UPGRADES;
  }
};
