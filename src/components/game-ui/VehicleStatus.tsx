import type { VehicleGameState } from "../../types";
import "../game-ui/GameUI.css";

interface VehicleStatusProps {
  vehicle: VehicleGameState | null;
}

function VehicleStatus({ vehicle }: VehicleStatusProps) {
  if (!vehicle) {
    return (
      <div className="hud-panel vehicle-status">
        <h3>No Vehicle Selected</h3>
        <p style={{ color: "var(--steel-light)", fontSize: "0.9rem" }}>
          Select a vehicle to begin
        </p>
      </div>
    );
  }

  const hullPercentage = (vehicle.currentHull / vehicle.type.hull) * 100;
  const isLowHull = hullPercentage < 30;

  return (
    <div className="hud-panel vehicle-status">
      <div className="vehicle-status-header">
        <div>
          <div className="vehicle-name">{vehicle.name}</div>
          <div className="vehicle-type">{vehicle.type.name}</div>
        </div>
      </div>

      {/* Hull */}
      <div className="hull-bar">
        <div className="stat-row">
          <span className="stat-label">Hull:</span>
          <span className={`stat-value ${isLowHull ? "critical" : ""}`}>
            {vehicle.currentHull} / {vehicle.type.hull}
          </span>
        </div>
        <div className="hull-bar-container">
          <div
            className={`hull-bar-fill ${isLowHull ? "low" : ""}`}
            style={{ width: `${hullPercentage}%` }}
          />
          <div className="hull-bar-text">{Math.round(hullPercentage)}%</div>
        </div>
      </div>

      {/* Other Stats */}
      <div className="stat-row">
        <span className="stat-label">Handling:</span>
        <span className="stat-value">{vehicle.type.handling}+</span>
      </div>

      <div className="stat-row">
        <span className="stat-label">Max Gear:</span>
        <span className="stat-value">{vehicle.type.maxGear}</span>
      </div>

      <div className="stat-row">
        <span className="stat-label">Crew:</span>
        <span className="stat-value">{vehicle.type.crew}</span>
      </div>

      {/* Weapons */}
      {vehicle.weapons.length > 0 && (
        <div
          style={{
            marginTop: "var(--spacing-sm)",
            paddingTop: "var(--spacing-sm)",
            borderTop: "1px solid var(--steel)",
          }}
        >
          <div
            className="stat-label"
            style={{ marginBottom: "var(--spacing-xs)" }}
          >
            Weapons:
          </div>
          {vehicle.weapons.map((wm, index) => (
            <div
              key={index}
              style={{
                fontSize: "0.8rem",
                color: "var(--sand-dark)",
                marginBottom: "2px",
              }}
            >
              • {wm.weapon.name} ({wm.facing})
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VehicleStatus;
