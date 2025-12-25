import type { GamePhase } from "../../types";
import "../game-ui/GameUI.css";

interface TurnPhaseIndicatorProps {
  phase: GamePhase;
  turnNumber: number;
}

function TurnPhaseIndicator({ phase, turnNumber }: TurnPhaseIndicatorProps) {
  const getPhaseDisplay = (phase: GamePhase): string => {
    switch (phase) {
      case "setup":
        return "Setup";
      case "gear":
        return "Gear Phase";
      case "activation":
        return "Activation";
      case "cleanup":
        return "Cleanup";
      case "ended":
        return "Game Over";
      default:
        return phase;
    }
  };

  return (
    <div className="turn-phase-indicator hud-panel">
      <div className="phase-display">{getPhaseDisplay(phase)}</div>
      {turnNumber > 0 && <div className="turn-number">Turn {turnNumber}</div>}
    </div>
  );
}

export default TurnPhaseIndicator;
