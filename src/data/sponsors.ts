// Sponsor definitions from Gaslands rulebook
import type { Sponsor } from "../types";

// Complete sponsor data with accurate perk classes and special rules
export const SPONSORS: Sponsor[] = [
  {
    name: "Rutherford",
    description:
      "Military hardware and heavy firepower. Lopsided towards big kill rigs.",
    perkClasses: ["Badass", "Built"],
    specialRules: [
      "Military Hardware – Can buy Tanks and Helicopters for your team",
      "Well Stocked – Weapons with Ammo 3 count as Ammo 4 instead",
    ],
  },
  {
    name: "Miyazaki",
    description:
      "Nimble driving and cool shit like powerslides, barrel rolls & drama. Style > punch.",
    perkClasses: ["Reckless", "Built"],
    specialRules: [
      "Focuses on nimble driving and control moves",
      "Good for speed, flips, and dramatic maneuvers",
    ],
  },
  {
    name: "Mishkin",
    description:
      "Weird science loadouts + crowd-funding via showboating. Electrical toys and whacky weapons.",
    perkClasses: ["Daring", "Precision"],
    specialRules: [
      "Thumpermonkey – Access to electrical toys and whacky weapons",
      "Dynamo – After activating in gears 4–6, add +1 Ammo to one electrical weapon/upgrade",
      "All the Toys – First time you fire a named weapon in the game, gain 1 Audience Vote",
    ],
  },
  {
    name: "Idris",
    description: "Go fast and get votes for it. Speed demon energy.",
    perkClasses: ["Precision", "Speed"],
    specialRules: [
      "N2O Addict – Nitro upgrade is half cost",
      "Speed Demon – Nitro eats fewer hazards (stop gaining them past 3 instead of 5)",
      "Cult of Speed – If you move with a long straight in early gears (1–3), gain 1 Audience Vote",
      "Limitation: No gyrocopters for this team",
    ],
  },
  {
    name: "Slime",
    description: "Slipping, sliding and doing reckless stuff. Chaos energy.",
    perkClasses: ["Tuning", "Reckless"],
    specialRules: [
      "Focus on slipping and sliding",
      "Generates audience votes by racking up hazards via gnarly moves",
    ],
  },
  {
    name: "The Warden",
    description: "Cheap hazard machines. Smash, wreck, repeat.",
    perkClasses: ["Aggression", "Badass"],
    specialRules: [
      "Get nasty bonuses for blowing up cars and causing damage",
      "Generates audience votes when your cars go boom",
    ],
  },
  {
    name: "Scarlett",
    description: "Pirate-style theme. Sneaky, close & spicy.",
    perkClasses: ["Tuning", "Aggression"],
    specialRules: [
      "More crew options and close assault bonus vibes",
      "Often linked to stealing crew/votes on wrecks",
    ],
  },
  {
    name: "Highway Patrol",
    description: "Crowd control: do cop-style road rage. Outrun and out-bump.",
    perkClasses: ["Speed", "Pursuit"],
    specialRules: [
      "Herd enemies into hazards",
      "Great for chasing and forcing mistakes",
    ],
  },
  {
    name: "Verney",
    description: "Hard hitting, tanky machines with structural benefits.",
    perkClasses: ["Built"],
    specialRules: [
      "Strong emphasis on ramming, defense and vehicle durability",
    ],
  },
  {
    name: "Maxxine",
    description:
      "Well-rounded racers with tactical options. Fine-tune performance & chase tactics.",
    perkClasses: ["Tuning", "Pursuit"],
    specialRules: [
      "Helps fine-tune performance and chase tactics",
      "Offers versatile buff benefit trees",
    ],
  },
  {
    name: "The Order of the Inferno",
    description: "Fire, fear and chaos. Aggressively spooky ride tactics.",
    perkClasses: ["Horror", "Speed"],
    specialRules: [
      "Theme of fire, fear and chaos",
      "Good for terrifying opponents and dramatic plays",
    ],
  },
  {
    name: "Beverly, The Devil on the Highway",
    description:
      "Gothic hell-on-wheels vibe. Horror-punk destruction machines.",
    perkClasses: ["Horror", "Built"],
    specialRules: ["Pushing fear & wreck combos", "Gothic hell-on-wheels vibe"],
  },
  {
    name: "Rusty's Bootleggers",
    description:
      "Reckless driving + hard-hitting combos. Booze-fuelled smash squads.",
    perkClasses: ["Reckless", "Built"],
    specialRules: [
      "Reckless driving with hard-hitting combos",
      "Often generates votes for riskier play",
    ],
  },
];

// Helper function to get sponsor by name
export const getSponsorByName = (name: string): Sponsor | undefined => {
  return SPONSORS.find((s) => s.name === name);
};
