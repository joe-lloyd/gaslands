import VehicleStatus from "./VehicleStatus";
import GearIndicator from "./GearIndicator";
import HazardDisplay from "./HazardDisplay";
import TurnPhaseIndicator from "./TurnPhaseIndicator";
import type { VehicleGameState, GamePhase } from "../../types";
import "../game-ui/GameUI.css";

interface GameHUDProps {
  currentVehicle: VehicleGameState | null;
  currentGear: number;
  maxGear: number;
  hazardTokens: number;
  turnPhase: GamePhase;
  turnNumber: number;
  onShiftGear?: (direction: "up" | "down") => void;
}

function GameHUD({
  currentVehicle,
  currentGear,
  maxGear,
  hazardTokens,
  turnPhase,
  turnNumber,
  onShiftGear,
}: GameHUDProps) {
  return (
    <>
      <TurnPhaseIndicator phase={turnPhase} turnNumber={turnNumber} />

      <div className="game-hud">
        <VehicleStatus vehicle={currentVehicle} />

        {currentVehicle && (
          <>
            <GearIndicator
              currentGear={currentGear}
              maxGear={maxGear}
              onShiftGear={onShiftGear}
            />
            <HazardDisplay hazardTokens={hazardTokens} />
          </>
        )}
      </div>
    </>
  );
}

export default GameHUD;
