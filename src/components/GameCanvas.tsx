import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { initGame } from "../game/main";
import { useGameState } from "../hooks/useGameState";
import GameHUD from "./game-ui/GameHUD";
import ActionMenu from "./game-ui/ActionMenu";
import VehicleSelector from "./game-ui/VehicleSelector";
import GameMenu from "./game-ui/GameMenu";
import type Phaser from "phaser";
import "./GameCanvas.css";

function GameCanvas() {
  const navigate = useNavigate();
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    gameState,
    getActiveVehicle,
    selectVehicle,
    executeAction,
    shiftGear,
    endTurn,
    togglePause,
  } = useGameState();

  useEffect(() => {
    if (containerRef.current && !gameRef.current) {
      gameRef.current = initGame(containerRef.current);
    }

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  const handleExitGame = () => {
    if (confirm("Exit game and return to menu?")) {
      navigate("/");
    }
  };

  const handleQuit = () => {
    togglePause(); // Unpause first
    navigate("/");
  };

  const activeVehicle = getActiveVehicle();
  const maxGear = activeVehicle?.type.maxGear || 6;

  // Filter vehicles for current player's team
  const playerVehicles = gameState.vehicles.filter(
    (v) => v.teamId === gameState.activeTeamId
  );

  return (
    <div className="game-canvas">
      {/* Phaser Canvas Layer */}
      <div ref={containerRef} id="phaser-game"></div>

      {/* React UI Overlay Layer */}
      <div className="react-ui-overlay">
        {/* Top UI Bar with Exit Button */}
        <div className="game-ui">
          <button className="exit-btn btn secondary" onClick={togglePause}>
            {gameState.isPaused ? "▶ Resume" : "⏸ Pause"}
          </button>
          <button
            className="exit-btn btn secondary"
            onClick={handleExitGame}
            style={{ marginLeft: "var(--spacing-xs)" }}
          >
            ← Exit Game
          </button>
        </div>

        {/* Main HUD */}
        <GameHUD
          currentVehicle={activeVehicle}
          currentGear={gameState.currentGear}
          maxGear={maxGear}
          hazardTokens={gameState.hazardTokens}
          turnPhase={gameState.currentPhase}
          turnNumber={gameState.turnNumber}
          onShiftGear={shiftGear}
        />

        {/* Action Menu */}
        {!gameState.isPaused && gameState.availableActions.length > 0 && (
          <ActionMenu
            actions={gameState.availableActions}
            onActionSelect={executeAction}
          />
        )}

        {/* Vehicle Selector */}
        {!gameState.isPaused && playerVehicles.length > 0 && (
          <VehicleSelector
            vehicles={playerVehicles}
            activeVehicleId={gameState.activeVehicleId}
            onVehicleSelect={selectVehicle}
          />
        )}

        {/* Pause Menu */}
        <GameMenu
          isPaused={gameState.isPaused}
          onResume={togglePause}
          onQuit={handleQuit}
        />
      </div>
    </div>
  );
}

export default GameCanvas;
