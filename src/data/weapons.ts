// Weapon definitions from Gaslands Refuelled rulebook
import type { Weapon } from "../types";

// BASIC WEAPONS - Machine Guns
export const BASIC_WEAPONS: Weapon[] = [
  {
    name: "Handgun",
    range: "Medium",
    attackDice: "1D6",
    buildSlots: 0,
    cost: 0,
    specialRules: ["Crew Fired"],
  },
  {
    name: "Machine Gun",
    range: "Double",
    attackDice: "2D6",
    buildSlots: 1,
    cost: 2,
  },
  {
    name: "Heavy Machine Gun",
    range: "Double",
    attackDice: "3D6",
    buildSlots: 1,
    cost: 3,
  },
  {
    name: "Minigun",
    range: "Double",
    attackDice: "4D6",
    buildSlots: 1,
    cost: 5,
  },
];

// CREW-FIRED WEAPONS (0 build slots, require crew)
export const CREW_WEAPONS: Weapon[] = [
  {
    name: "Magnum",
    range: "Medium",
    attackDice: "2D6",
    buildSlots: 0,
    cost: 3,
    specialRules: ["Crew Fired", "Blast"],
  },
  {
    name: "Shotgun",
    range: "Short",
    attackDice: "3D6",
    buildSlots: 0,
    cost: 4,
    specialRules: ["Crew Fired"],
  },
  {
    name: "Submachine Gun",
    range: "Medium",
    attackDice: "2D6",
    buildSlots: 0,
    cost: 5,
    specialRules: ["Crew Fired"],
  },
  {
    name: "Blunderbuss",
    range: "Short",
    attackDice: "3D6",
    buildSlots: 0,
    cost: 2,
    specialRules: ["Crew Fired", "Small Burst", "Splash"],
  },
  {
    name: "Grenades",
    range: "Short",
    attackDice: "3D6",
    buildSlots: 0,
    cost: 1,
    specialRules: ["Crew Fired", "Ammo 5", "Blast", "Indirect", "Blitz"],
  },
  {
    name: "Molotov Cocktails",
    range: "Short",
    attackDice: "3D6",
    buildSlots: 0,
    cost: 1,
    specialRules: ["Crew Fired", "Ammo 5", "Fire", "Blitz"],
  },
  {
    name: "Gas Grenades",
    range: "Short",
    attackDice: "2D6",
    buildSlots: 0,
    cost: 1,
    specialRules: ["Crew Fired", "Ammo 5", "Indirect", "Blitz"],
  },
  {
    name: "Steel Nets",
    range: "Short",
    attackDice: "2D6",
    buildSlots: 0,
    cost: 2,
    specialRules: ["Crew Fired", "Blast"],
  },
];

// HEAVY WEAPONS (2-4 build slots)
export const HEAVY_WEAPONS: Weapon[] = [
  {
    name: "Rockets",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 2,
    cost: 5,
    specialRules: ["Ammo 3"],
  },
  {
    name: "Bazooka",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 2,
    cost: 4,
    specialRules: ["Ammo 3", "Blast"],
  },
  {
    name: "Flamethrower",
    range: "Short",
    attackDice: "4D6",
    buildSlots: 2,
    cost: 4,
    specialRules: ["Ammo 3", "Splash", "Fire", "Indirect", "Large Burst"],
  },
  {
    name: "Mortar",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 1,
    cost: 4,
    specialRules: ["Ammo 3", "Indirect"],
  },
  {
    name: "125mm Cannon",
    range: "Long",
    attackDice: "4D6",
    buildSlots: 3,
    cost: 6,
    specialRules: ["Ammo 3", "Blast"],
  },
  {
    name: "BFG",
    range: "Long",
    attackDice: "6D6",
    buildSlots: 3,
    cost: 1,
    specialRules: ["Ammo 1"],
  },
  {
    name: "Wall of Amplifiers",
    range: "Medium",
    attackDice: "3D6",
    buildSlots: 3,
    cost: 4,
    specialRules: ["360-degree Arc of Fire"],
  },
  {
    name: "Wreck Lobber",
    range: "Long",
    attackDice: "4D6",
    buildSlots: 4,
    cost: 4,
    specialRules: ["Ammo 3"],
  },
  {
    name: "Wrecking Ball",
    range: "Short",
    attackDice: "4D6",
    buildSlots: 3,
    cost: 2,
  },
];

// SPECIAL WEAPONS
export const SPECIAL_WEAPONS: Weapon[] = [
  {
    name: "Combat Laser",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 1,
    cost: 5,
    specialRules: ["Splash"],
  },
  {
    name: "Harpoon",
    range: "Medium",
    attackDice: "2D6",
    buildSlots: 1,
    cost: 2,
  },
  {
    name: "Grabber Arm",
    range: "Short",
    attackDice: "2D6",
    buildSlots: 1,
    cost: 6,
  },
];

// DROPPED WEAPONS (Mines, Droppers)
export const DROPPED_WEAPONS: Weapon[] = [
  {
    name: "Caltrop Dropper",
    range: "Dropped",
    attackDice: "2D6",
    buildSlots: 1,
    cost: 1,
    specialRules: ["Dropped", "Ammo 3", "Small Burst"],
  },
  {
    name: "Mine Dropper",
    range: "Dropped",
    attackDice: "4D6",
    buildSlots: 1,
    cost: 1,
    specialRules: ["Dropped", "Ammo 3", "Small Burst", "Blast"],
  },
  {
    name: "Napalm Dropper",
    range: "Dropped",
    attackDice: "3D6",
    buildSlots: 1,
    cost: 1,
    specialRules: ["Dropped", "Ammo 3", "Small Burst", "Fire"],
  },
  {
    name: "Oil Slick Dropper",
    range: "Dropped",
    attackDice: "N/A",
    buildSlots: 0,
    cost: 2,
    specialRules: ["Dropped", "Ammo 3"],
  },
  {
    name: "Smoke Dropper",
    range: "Dropped",
    attackDice: "N/A",
    buildSlots: 0,
    cost: 1,
    specialRules: ["Dropped", "Ammo 3"],
  },
  {
    name: "Glue Dropper",
    range: "Dropped",
    attackDice: "N/A",
    buildSlots: 1,
    cost: 1,
    specialRules: ["Ammo 1"],
  },
  {
    name: "RC Car Bombs",
    range: "Dropped",
    attackDice: "4D6",
    buildSlots: 0,
    cost: 3,
    specialRules: ["Dropped", "Ammo 3"],
  },
  {
    name: "Sentry Gun",
    range: "Dropped",
    attackDice: "2D6",
    buildSlots: 0,
    cost: 3,
    specialRules: ["Dropped", "Ammo 3"],
  },
];

// MISHKIN-ONLY WEAPONS (Electrical/Thumpermonkey)
export const MISHKIN_WEAPONS: Weapon[] = [
  {
    name: "Arc Lightning Projector",
    range: "Medium",
    attackDice: "3D6",
    buildSlots: 2,
    cost: 6,
    specialRules: ["Ammo 1", "Electrical", "Mishkin Only"],
  },
  {
    name: "Death Ray",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 1,
    cost: 3,
    specialRules: ["Ammo 1", "Electrical", "Mishkin Only"],
  },
  {
    name: "Grav Gun",
    range: "Medium",
    attackDice: "2D6",
    buildSlots: 1,
    cost: 2,
    specialRules: ["Ammo 1", "Electrical", "Mishkin Only"],
  },
  {
    name: "Kinetic Super Booster",
    range: "Medium",
    attackDice: "4D6",
    buildSlots: 2,
    cost: 6,
    specialRules: ["Ammo 1", "Electrical", "Mishkin Only"],
  },
  {
    name: "Magnetic Jammer",
    range: "Medium",
    attackDice: "2D6",
    buildSlots: 0,
    cost: 2,
    specialRules: ["Electrical", "Mishkin Only"],
  },
  {
    name: "Thumper",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 2,
    cost: 4,
    specialRules: [
      "Ammo 1",
      "Electrical",
      "Indirect",
      "360-degree Arc",
      "Mishkin Only",
    ],
  },
];

// All weapons combined
export const ALL_WEAPONS: Weapon[] = [
  ...BASIC_WEAPONS,
  ...CREW_WEAPONS,
  ...HEAVY_WEAPONS,
  ...SPECIAL_WEAPONS,
  ...DROPPED_WEAPONS,
  ...MISHKIN_WEAPONS,
];

// Helper function to get weapon by name
export const getWeaponByName = (name: string): Weapon | undefined => {
  return ALL_WEAPONS.find((w) => w.name === name);
};

// Helper function to get weapons available for a sponsor
export const getWeaponsForSponsor = (sponsorName: string | null): Weapon[] => {
  if (!sponsorName) return ALL_WEAPONS;

  if (sponsorName === "Mishkin") {
    return ALL_WEAPONS; // Mishkin can use all weapons
  }

  // Other sponsors cannot use Mishkin-only weapons
  return ALL_WEAPONS.filter((w) => !w.specialRules?.includes("Mishkin Only"));
};
