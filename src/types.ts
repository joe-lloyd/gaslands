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

// Game runtime types
export type GamePhase = "setup" | "gear" | "activation" | "cleanup" | "ended";

export type ActionType =
  | "move"
  | "fire-weapon"
  | "shift-gear"
  | "hazard-check"
  | "special-maneuver"
  | "end-turn";

export interface Action {
  id: string;
  type: ActionType;
  name: string;
  description: string;
  cost?: number; // Hazard tokens or other cost
  available: boolean;
}

export interface Position {
  x: number;
  y: number;
}

export interface VehicleGameState extends Vehicle {
  // Runtime state
  currentHull: number;
  currentGear: number;
  position: Position;
  rotation: number; // degrees
  hazardTokens: number;
  isActive: boolean;
  isDestroyed: boolean;
  teamId: string;

  // Status flags
  hasMoved: boolean;
  hasFired: boolean;
  canActivate: boolean;
}

export interface GameState {
  // Phase management
  currentPhase: GamePhase;
  turnNumber: number;

  // Teams and vehicles
  teams: Team[];
  vehicles: VehicleGameState[];
  activeVehicleId: string | null;
  activeTeamId: string | null;

  // Current vehicle details (for HUD)
  currentGear: number;
  hazardTokens: number;
  availableActions: Action[];

  // UI state
  isPaused: boolean;
  showingMenu: boolean;
  selectedTargetId: string | null;

  // Game settings
  settings: GameSettings;
}

// Event bus event types
export type EventBusEvents = {
  // Team management
  "team:created": Team;
  "team:updated": Team;

  // Game lifecycle
  "game:start": GameSettings;
  "game:initialized": GameState;
  "game:end": { winner: string };
  "game:pause": void;
  "game:resume": void;

  // Scene management
  "scene:change": { scene: string };

  // Game state updates (Phaser → React)
  "game:state-update": Partial<GameState>;
  "game:vehicle-moved": {
    vehicleId: string;
    position: Position;
    rotation: number;
  };
  "game:damage-taken": {
    vehicleId: string;
    damage: number;
    remainingHull: number;
  };
  "game:gear-changed": { vehicleId: string; newGear: number };
  "game:hazard-added": { vehicleId: string; count: number };
  "game:turn-changed": { phase: GamePhase; turnNumber: number };
  "game:vehicle-activated": { vehicleId: string };
  "game:vehicle-destroyed": { vehicleId: string };

  // Player actions (React → Phaser)
  "player:select-vehicle": string; // vehicleId
  "player:action": Action;
  "player:move-vehicle": { vehicleId: string; template: string };
  "player:fire-weapon": {
    vehicleId: string;
    weaponIndex: number;
    targetId: string;
  };
  "player:shift-gear": { vehicleId: string; direction: "up" | "down" };
  "player:end-turn": void;
};
