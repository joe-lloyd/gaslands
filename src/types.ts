// Type definitions for Gaslands game

export type WeightClass = "Lightweight" | "Middleweight" | "Heavyweight";

export type WeaponFacing =
  | "front"
  | "rear"
  | "left"
  | "right"
  | "side-mounted"
  | "crew-fired";

export interface VehicleType {
  name: string;
  weight: WeightClass;
  hull: number;
  handling: number;
  maxGear: number;
  crew: number;
  buildSlots: number;
  cost: number;
  specialRules?: string[];
}

export interface Weapon {
  name: string;
  range: string;
  attackDice: string;
  buildSlots: number;
  cost: number;
  specialRules?: string[];
}

export interface WeaponMount {
  weapon: Weapon;
  facing: WeaponFacing;
}

export interface Upgrade {
  name: string;
  description: string;
  buildSlots: number;
  cost: number;
}

export interface Perk {
  name: string;
  description: string;
  cost: number;
  perkClass: string;
}

export interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  weapons: WeaponMount[];
  upgrades: Upgrade[];
  perks: Perk[];
  totalCost: number;
  usedBuildSlots: number;
}

export interface Sponsor {
  name: string;
  description: string;
  perkClasses: string[];
  specialRules?: string[];
}

export interface Team {
  id: string;
  name: string;
  sponsor: Sponsor | null;
  vehicles: Vehicle[];
  totalCans: number;
  canBudget: number;
}

export interface GameSettings {
  scenario: string;
  teams: Team[];
  courseType: string;
  customRules?: string[];
}

// Event bus event types
export type EventBusEvents = {
  "team:created": Team;
  "team:updated": Team;
  "game:start": GameSettings;
  "game:end": { winner: string };
  "scene:change": { scene: string };
};
