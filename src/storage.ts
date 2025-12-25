// Local storage utilities for persisting game data
import type { Team, GameSettings } from "./types";

const STORAGE_KEYS = {
  TEAMS: "gaslands_teams",
  CURRENT_TEAM: "gaslands_current_team",
  GAME_SETTINGS: "gaslands_game_settings",
} as const;

// Team storage
export const saveTeam = (team: Team): void => {
  const teams = getTeams();
  const existingIndex = teams.findIndex((t) => t.id === team.id);

  if (existingIndex >= 0) {
    teams[existingIndex] = team;
  } else {
    teams.push(team);
  }

  localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
};

export const getTeams = (): Team[] => {
  const data = localStorage.getItem(STORAGE_KEYS.TEAMS);
  return data ? JSON.parse(data) : [];
};

export const getTeamById = (id: string): Team | null => {
  const teams = getTeams();
  return teams.find((t) => t.id === id) || null;
};

export const deleteTeam = (id: string): void => {
  const teams = getTeams().filter((t) => t.id !== id);
  localStorage.setItem(STORAGE_KEYS.TEAMS, JSON.stringify(teams));
};

// Current team (for team builder)
export const setCurrentTeam = (team: Team | null): void => {
  if (team) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_TEAM, JSON.stringify(team));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_TEAM);
  }
};

export const getCurrentTeam = (): Team | null => {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_TEAM);
  return data ? JSON.parse(data) : null;
};

// Game settings
export const saveGameSettings = (settings: GameSettings): void => {
  localStorage.setItem(STORAGE_KEYS.GAME_SETTINGS, JSON.stringify(settings));
};

export const getGameSettings = (): GameSettings | null => {
  const data = localStorage.getItem(STORAGE_KEYS.GAME_SETTINGS);
  return data ? JSON.parse(data) : null;
};

export const clearGameSettings = (): void => {
  localStorage.removeItem(STORAGE_KEYS.GAME_SETTINGS);
};

// Utility to clear all data
export const clearAllData = (): void => {
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
};
