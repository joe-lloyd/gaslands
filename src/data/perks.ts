// Perk/Skill definitions from Gaslands rulebook
import type { Perk } from "../types";

// 🔧 BUILT - Durability, mass, smashy nonsense
export const BUILT_PERKS: Perk[] = [
  {
    name: "Armour Plating",
    description: "Ignore the first hit each activation. Stupidly good.",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Bullet Time",
    description: "Cancel a collision hit against you once per activation.",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Extra Crew",
    description: "+1 crew. Boring but strong.",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Improvised Sludge Thrower",
    description: "Drop oil slicks behind you (free hazards for others).",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Roll Cage",
    description: "Ignore the first flip result each game.",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Tank Tracks",
    description:
      "Ignore terrain penalties, but lose handling (chunky boy energy).",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Thick Skinned",
    description: "Ignore first point of damage from each attack.",
    cost: 0,
    perkClass: "Built",
  },
  {
    name: "Unstable Fuel",
    description: "When you wreck, nearby cars eat damage. Boom value.",
    cost: 0,
    perkClass: "Built",
  },
];

// ⚔️ AGGRESSION - Hurt them, get paid
export const AGGRESSION_PERKS: Perk[] = [
  {
    name: "Boarding Party",
    description: "Deal crew damage on collisions.",
    cost: 0,
    perkClass: "Aggression",
  },
  {
    name: "Bruiser",
    description: "+1 damage when you collide.",
    cost: 0,
    perkClass: "Aggression",
  },
  {
    name: "Dead Weight",
    description: "Enemies gain +1 hazard when colliding with you.",
    cost: 0,
    perkClass: "Aggression",
  },
  {
    name: "Murder Tractor",
    description: "You don't spin when smashing lighter vehicles.",
    cost: 0,
    perkClass: "Aggression",
  },
  {
    name: "Power Slide",
    description: "After a slide, deal collision damage.",
    cost: 0,
    perkClass: "Aggression",
  },
  {
    name: "Roadkill",
    description: "Gain audience votes when you wreck someone.",
    cost: 0,
    perkClass: "Aggression",
  },
  {
    name: "Sideswipe",
    description: "Free collision damage during slides.",
    cost: 0,
    perkClass: "Aggression",
  },
];

// 😈 BADASS - Don't die, don't flip, don't give a fuck
export const BADASS_PERKS: Perk[] = [
  {
    name: "Calm Under Fire",
    description: "Ignore first hazard gained from attacks.",
    cost: 0,
    perkClass: "Badass",
  },
  {
    name: "Hardy",
    description: "Ignore the first point of damage per activation.",
    cost: 0,
    perkClass: "Badass",
  },
  {
    name: "Iron Man",
    description: "Don't lose crew from explosions.",
    cost: 0,
    perkClass: "Badass",
  },
  {
    name: "Resilient",
    description: "Reduce explosion damage by 1.",
    cost: 0,
    perkClass: "Badass",
  },
  {
    name: "Stubborn",
    description: "Don't spin from hits (huge).",
    cost: 0,
    perkClass: "Badass",
  },
  {
    name: "Unflappable",
    description: "Ignore hazards from failed tests once per activation.",
    cost: 0,
    perkClass: "Badass",
  },
];

// 🎯 PRECISION - Accurate shooting & control
export const PRECISION_PERKS: Perk[] = [
  {
    name: "Deadeye",
    description: "Reroll 1 attack die.",
    cost: 0,
    perkClass: "Precision",
  },
  {
    name: "Eagle Eye",
    description: "+1 range to weapons.",
    cost: 0,
    perkClass: "Precision",
  },
  {
    name: "Expert Marksman",
    description: "Ignore cover.",
    cost: 0,
    perkClass: "Precision",
  },
  {
    name: "Headshot",
    description: "Convert 1 hit to 2 damage (crew murder).",
    cost: 0,
    perkClass: "Precision",
  },
  {
    name: "Micromanagement",
    description: "Change 1 skid die after rolling.",
    cost: 0,
    perkClass: "Precision",
  },
  {
    name: "Targeting Computer",
    description: "Ignore 1 hazard when attacking.",
    cost: 0,
    perkClass: "Precision",
  },
  {
    name: "Trick Shot",
    description: "Shoot through obstacles (crowd pleaser).",
    cost: 0,
    perkClass: "Precision",
  },
];

// ⚙️ TUNING - Engine nerd shit
export const TUNING_PERKS: Perk[] = [
  {
    name: "Experimental Telemetry",
    description: "Reroll skid dice once per activation.",
    cost: 0,
    perkClass: "Tuning",
  },
  {
    name: "Hydraulics",
    description: "Treat hard turns as gentle (quietly amazing).",
    cost: 0,
    perkClass: "Tuning",
  },
  {
    name: "Overdrive",
    description: "Gain extra movement template (risk = hazards).",
    cost: 0,
    perkClass: "Tuning",
  },
  {
    name: "Piston Breaker",
    description: "Enemy gains hazards when you collide.",
    cost: 0,
    perkClass: "Tuning",
  },
  {
    name: "Rapid Fire",
    description: "Fire a weapon twice (ammo pain).",
    cost: 0,
    perkClass: "Tuning",
  },
  {
    name: "Slipstream",
    description: "Gain bonus movement when tailing someone.",
    cost: 0,
    perkClass: "Tuning",
  },
  {
    name: "Supercharged",
    description: "Extra gear shift once per game.",
    cost: 0,
    perkClass: "Tuning",
  },
];

// 💥 RECKLESS - High risk, high audience votes
export const RECKLESS_PERKS: Perk[] = [
  {
    name: "Adrenaline Junkie",
    description: "Gain votes for gaining hazards.",
    cost: 0,
    perkClass: "Reckless",
  },
  {
    name: "Daredevil",
    description: "Long straight gives votes.",
    cost: 0,
    perkClass: "Reckless",
  },
  {
    name: "Handbrake Hero",
    description: "Slides are safer and score votes.",
    cost: 0,
    perkClass: "Reckless",
  },
  {
    name: "Powerslide King",
    description: "Extra slide template.",
    cost: 0,
    perkClass: "Reckless",
  },
  {
    name: "Skid Freak",
    description: "Gain bonus movement after skidding.",
    cost: 0,
    perkClass: "Reckless",
  },
  {
    name: "Unhinged",
    description: "Convert hazards into speed.",
    cost: 0,
    perkClass: "Reckless",
  },
];

// 🏎 SPEED - Go fast, get famous
export const SPEED_PERKS: Perk[] = [
  {
    name: "Afterburner",
    description: "Nitro gives extra movement.",
    cost: 0,
    perkClass: "Speed",
  },
  {
    name: "Blitz",
    description: "Start game in higher gear.",
    cost: 0,
    perkClass: "Speed",
  },
  {
    name: "Drafting",
    description: "Slipstream gives votes.",
    cost: 0,
    perkClass: "Speed",
  },
  {
    name: "Full Throttle",
    description: "Ignore shift hazards once per race.",
    cost: 0,
    perkClass: "Speed",
  },
  {
    name: "Momentum",
    description: "Gain movement when shifting up.",
    cost: 0,
    perkClass: "Speed",
  },
  {
    name: "Speed Demon",
    description: "Gain votes for long straights.",
    cost: 0,
    perkClass: "Speed",
  },
];

// 🎭 DARING - Stunts, flips, style
export const DARING_PERKS: Perk[] = [
  {
    name: "Barrel Roll",
    description: "Flip without damage (chef's kiss).",
    cost: 0,
    perkClass: "Daring",
  },
  {
    name: "Crowd Pleaser",
    description: "Gain votes for stunts.",
    cost: 0,
    perkClass: "Daring",
  },
  {
    name: "Hollywood Turn",
    description: "Spin 180° for free.",
    cost: 0,
    perkClass: "Daring",
  },
  {
    name: "Showboat",
    description: "First stunt per game = votes.",
    cost: 0,
    perkClass: "Daring",
  },
  {
    name: "Spin Doctor",
    description: "Cancel a spin.",
    cost: 0,
    perkClass: "Daring",
  },
  {
    name: "Up and Over",
    description: "Jump obstacles cleanly.",
    cost: 0,
    perkClass: "Daring",
  },
];

// 👻 HORROR - Fear, fire, psychological warfare
export const HORROR_PERKS: Perk[] = [
  {
    name: "Burning Bright",
    description: "Fire weapons give extra effects.",
    cost: 0,
    perkClass: "Horror",
  },
  {
    name: "Fear Incarnate",
    description: "Nearby enemies gain hazards.",
    cost: 0,
    perkClass: "Horror",
  },
  {
    name: "Hell for Leather",
    description: "Ignore fire terrain penalties.",
    cost: 0,
    perkClass: "Horror",
  },
  {
    name: "Intimidating Presence",
    description: "Enemies suffer handling penalties.",
    cost: 0,
    perkClass: "Horror",
  },
  {
    name: "Pyromaniac",
    description: "Gain votes from fire damage.",
    cost: 0,
    perkClass: "Horror",
  },
  {
    name: "Terror Tactics",
    description: "Panic enemies on wrecks.",
    cost: 0,
    perkClass: "Horror",
  },
];

// 🛑 PURSUIT - Cop shit, control play
export const PURSUIT_PERKS: Perk[] = [
  {
    name: "Box Them In",
    description: "Enemies can't disengage easily.",
    cost: 0,
    perkClass: "Pursuit",
  },
  {
    name: "Hot Pursuit",
    description: "Gain movement when chasing.",
    cost: 0,
    perkClass: "Pursuit",
  },
  {
    name: "Intercept",
    description: "React to enemy movement.",
    cost: 0,
    perkClass: "Pursuit",
  },
  {
    name: "Pit Maneuver",
    description: "Force spins on contact.",
    cost: 0,
    perkClass: "Pursuit",
  },
  {
    name: "Roadblock",
    description: "Make terrain worse for enemies.",
    cost: 0,
    perkClass: "Pursuit",
  },
  {
    name: "Suppressing Fire",
    description: "Shooting adds hazards.",
    cost: 0,
    perkClass: "Pursuit",
  },
];

// All perks combined
export const ALL_PERKS: Perk[] = [
  ...BUILT_PERKS,
  ...AGGRESSION_PERKS,
  ...BADASS_PERKS,
  ...PRECISION_PERKS,
  ...TUNING_PERKS,
  ...RECKLESS_PERKS,
  ...SPEED_PERKS,
  ...DARING_PERKS,
  ...HORROR_PERKS,
  ...PURSUIT_PERKS,
];

// Helper function to get perks by class
export const getPerksByClass = (perkClass: string): Perk[] => {
  return ALL_PERKS.filter((p) => p.perkClass === perkClass);
};

// Helper function to get perks by multiple classes (for sponsor filtering)
export const getPerksByClasses = (perkClasses: string[]): Perk[] => {
  return ALL_PERKS.filter((p) => perkClasses.includes(p.perkClass));
};

// Helper function to get perk by name
export const getPerkByName = (name: string): Perk | undefined => {
  return ALL_PERKS.find((p) => p.name === name);
};
