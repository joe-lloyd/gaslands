// Sponsor definitions - placeholder for now
import type { Sponsor } from "../types";

// Basic sponsors - will be expanded with full data from rulebook
export const SPONSORS: Sponsor[] = [
  {
    name: "Mishkin",
    description: "Russian military surplus and heavy weapons",
    perkClasses: ["Military", "Heavy"],
    specialRules: ["Access to military-grade weapons"],
  },
  {
    name: "Rutherford",
    description: "High-tech racing and performance upgrades",
    perkClasses: ["Racing", "Tech"],
    specialRules: ["Improved handling"],
  },
  {
    name: "Idris",
    description: "Scavenger specialists with makeshift weapons",
    perkClasses: ["Scavenger", "Improvised"],
    specialRules: ["Reduced costs on certain items"],
  },
  {
    name: "Miyazaki",
    description: "Precision engineering and discipline",
    perkClasses: ["Precision", "Discipline"],
    specialRules: ["Bonus to accuracy"],
  },
];

// Helper function to get sponsor by name
export const getSponsorByName = (name: string): Sponsor | undefined => {
  return SPONSORS.find((s) => s.name === name);
};
