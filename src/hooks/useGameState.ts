import { useState, useEffect } from "react";
import { eventBus } from "../eventBus";
import type { GameState, GamePhase, VehicleGameState, Action } from "../types";

// Initial game state
const createInitialGameState = (): GameState => ({
  currentPhase: "setup",
  turnNumber: 0,
  teams: [],
  vehicles: [],
  activeVehicleId: null,
  activeTeamId: null,
  currentGear: 0,
  hazardTokens: 0,
  availableActions: [],
  isPaused: false,
  showingMenu: false,
  selectedTargetId: null,
  settings: {
    scenario: "",
    teams: [],
    courseType: "",
  },
});

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(
    createInitialGameState()
  );

  useEffect(() => {
    // Listen for game initialization
    const handleGameInit = (state: GameState) => {
      setGameState(state);
    };

    // Listen for state updates from Phaser
    const handleStateUpdate = (update: Partial<GameState>) => {
      setGameState((prev) => ({ ...prev, ...update }));
    };

    // Listen for vehicle-specific updates
    const handleVehicleMoved = ({
      vehicleId,
      position,
      rotation,
    }: {
      vehicleId: string;
      position: { x: number; y: number };
      rotation: number;
    }) => {
      setGameState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.id === vehicleId ? { ...v, position, rotation } : v
        ),
      }));
    };

    const handleDamageTaken = ({
      vehicleId,
      damage,
      remainingHull,
    }: {
      vehicleId: string;
      damage: number;
      remainingHull: number;
    }) => {
      setGameState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.id === vehicleId ? { ...v, currentHull: remainingHull } : v
        ),
      }));
    };

    const handleGearChanged = ({
      vehicleId,
      newGear,
    }: {
      vehicleId: string;
      newGear: number;
    }) => {
      setGameState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.id === vehicleId ? { ...v, currentGear: newGear } : v
        ),
        currentGear:
          vehicleId === prev.activeVehicleId ? newGear : prev.currentGear,
      }));
    };

    const handleHazardAdded = ({
      vehicleId,
      count,
    }: {
      vehicleId: string;
      count: number;
    }) => {
      setGameState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.id === vehicleId
            ? { ...v, hazardTokens: v.hazardTokens + count }
            : v
        ),
        hazardTokens:
          vehicleId === prev.activeVehicleId
            ? prev.hazardTokens + count
            : prev.hazardTokens,
      }));
    };

    const handleTurnChanged = ({
      phase,
      turnNumber,
    }: {
      phase: GamePhase;
      turnNumber: number;
    }) => {
      setGameState((prev) => ({
        ...prev,
        currentPhase: phase,
        turnNumber,
      }));
    };

    const handleVehicleActivated = ({ vehicleId }: { vehicleId: string }) => {
      setGameState((prev) => {
        const activeVehicle = prev.vehicles.find((v) => v.id === vehicleId);
        return {
          ...prev,
          activeVehicleId: vehicleId,
          activeTeamId: activeVehicle?.teamId || null,
          currentGear: activeVehicle?.currentGear || 0,
          hazardTokens: activeVehicle?.hazardTokens || 0,
          vehicles: prev.vehicles.map((v) => ({
            ...v,
            isActive: v.id === vehicleId,
          })),
        };
      });
    };

    const handleVehicleDestroyed = ({ vehicleId }: { vehicleId: string }) => {
      setGameState((prev) => ({
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.id === vehicleId ? { ...v, isDestroyed: true, currentHull: 0 } : v
        ),
      }));
    };

    // Register event listeners
    eventBus.on("game:initialized", handleGameInit);
    eventBus.on("game:state-update", handleStateUpdate);
    eventBus.on("game:vehicle-moved", handleVehicleMoved);
    eventBus.on("game:damage-taken", handleDamageTaken);
    eventBus.on("game:gear-changed", handleGearChanged);
    eventBus.on("game:hazard-added", handleHazardAdded);
    eventBus.on("game:turn-changed", handleTurnChanged);
    eventBus.on("game:vehicle-activated", handleVehicleActivated);
    eventBus.on("game:vehicle-destroyed", handleVehicleDestroyed);

    // Cleanup
    return () => {
      eventBus.off("game:initialized", handleGameInit);
      eventBus.off("game:state-update", handleStateUpdate);
      eventBus.off("game:vehicle-moved", handleVehicleMoved);
      eventBus.off("game:damage-taken", handleDamageTaken);
      eventBus.off("game:gear-changed", handleGearChanged);
      eventBus.off("game:hazard-added", handleHazardAdded);
      eventBus.off("game:turn-changed", handleTurnChanged);
      eventBus.off("game:vehicle-activated", handleVehicleActivated);
      eventBus.off("game:vehicle-destroyed", handleVehicleDestroyed);
    };
  }, []);

  // Helper functions
  const getActiveVehicle = (): VehicleGameState | null => {
    return (
      gameState.vehicles.find((v) => v.id === gameState.activeVehicleId) || null
    );
  };

  const selectVehicle = (vehicleId: string) => {
    eventBus.emit("player:select-vehicle", vehicleId);
  };

  const executeAction = (action: Action) => {
    eventBus.emit("player:action", action);
  };

  const shiftGear = (direction: "up" | "down") => {
    if (gameState.activeVehicleId) {
      eventBus.emit("player:shift-gear", {
        vehicleId: gameState.activeVehicleId,
        direction,
      });
    }
  };

  const endTurn = () => {
    eventBus.emit("player:end-turn");
  };

  const togglePause = () => {
    if (gameState.isPaused) {
      eventBus.emit("game:resume");
    } else {
      eventBus.emit("game:pause");
    }
    setGameState((prev) => ({ ...prev, isPaused: !prev.isPaused }));
  };

  return {
    gameState,
    getActiveVehicle,
    selectVehicle,
    executeAction,
    shiftGear,
    endTurn,
    togglePause,
  };
}
