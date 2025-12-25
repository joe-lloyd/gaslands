// Weapon definitions from Gaslands rulebook
import type { Weapon } from "../types";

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

// Placeholder for advanced weapons - can be expanded later
export const ADVANCED_WEAPONS: Weapon[] = [
  {
    name: "Rocket Launcher",
    range: "Long",
    attackDice: "3D6",
    buildSlots: 2,
    cost: 8,
    specialRules: ["Blast", "One Shot"],
  },
  {
    name: "Flamethrower",
    range: "Short",
    attackDice: "4D6",
    buildSlots: 2,
    cost: 6,
    specialRules: ["Fire"],
  },
];

export const ALL_WEAPONS = [...BASIC_WEAPONS, ...ADVANCED_WEAPONS];

// Helper function to get weapon by name
export const getWeaponByName = (name: string): Weapon | undefined => {
  return ALL_WEAPONS.find((w) => w.name === name);
};
