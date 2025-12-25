import "../game-ui/GameUI.css";

interface GearIndicatorProps {
  currentGear: number;
  maxGear: number;
  onShiftGear?: (direction: "up" | "down") => void;
}

function GearIndicator({
  currentGear,
  maxGear,
  onShiftGear,
}: GearIndicatorProps) {
  const gears = Array.from({ length: maxGear }, (_, i) => i + 1);

  return (
    <div className="hud-panel gear-indicator">
      <h3>Gear</h3>
      <div className="gear-display">
        {gears.map((gear) => (
          <div
            key={gear}
            className={`gear-box ${
              gear === currentGear
                ? "active"
                : gear <= maxGear
                ? "available"
                : ""
            }`}
          >
            {gear}
          </div>
        ))}
      </div>
      {onShiftGear && (
        <div
          style={{
            display: "flex",
            gap: "var(--spacing-xs)",
            marginTop: "var(--spacing-sm)",
          }}
        >
          <button
            className="btn secondary"
            style={{
              flex: 1,
              fontSize: "0.9rem",
              padding: "var(--spacing-xs)",
            }}
            onClick={() => onShiftGear("down")}
            disabled={currentGear <= 1}
          >
            ↓ Shift Down
          </button>
          <button
            className="btn secondary"
            style={{
              flex: 1,
              fontSize: "0.9rem",
              padding: "var(--spacing-xs)",
            }}
            onClick={() => onShiftGear("up")}
            disabled={currentGear >= maxGear}
          >
            ↑ Shift Up
          </button>
        </div>
      )}
    </div>
  );
}

export default GearIndicator;
