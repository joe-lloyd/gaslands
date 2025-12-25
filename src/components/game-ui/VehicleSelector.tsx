import type { VehicleGameState } from "../../types";
import "../game-ui/GameUI.css";

interface VehicleSelectorProps {
  vehicles: VehicleGameState[];
  activeVehicleId: string | null;
  onVehicleSelect: (vehicleId: string) => void;
}

function VehicleSelector({
  vehicles,
  activeVehicleId,
  onVehicleSelect,
}: VehicleSelectorProps) {
  if (vehicles.length === 0) {
    return null;
  }

  return (
    <div className="hud-panel vehicle-selector">
      <h3>Your Vehicles</h3>
      <div className="vehicle-cards">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className={`vehicle-card-mini ${
              vehicle.id === activeVehicleId ? "active" : ""
            } ${vehicle.isDestroyed ? "destroyed" : ""}`}
            onClick={() => !vehicle.isDestroyed && onVehicleSelect(vehicle.id)}
          >
            <h4>{vehicle.name}</h4>
            <div className="vehicle-mini-stats">
              <span>
                Hull: {vehicle.currentHull}/{vehicle.type.hull}
              </span>
              <span>Gear: {vehicle.currentGear}</span>
            </div>
            {vehicle.hazardTokens > 0 && (
              <div
                style={{
                  fontSize: "0.7rem",
                  color: "var(--blood-red-bright)",
                  marginTop: "4px",
                }}
              >
                {vehicle.hazardTokens} hazard
                {vehicle.hazardTokens > 1 ? "s" : ""}
              </div>
            )}
            {vehicle.isDestroyed && (
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "var(--steel-light)",
                  marginTop: "4px",
                }}
              >
                WRECKED
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default VehicleSelector;
