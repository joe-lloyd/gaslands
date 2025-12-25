import "../game-ui/GameUI.css";

interface HazardDisplayProps {
  hazardTokens: number;
}

function HazardDisplay({ hazardTokens }: HazardDisplayProps) {
  const tokens = Array.from({ length: hazardTokens }, (_, i) => i);

  return (
    <div className="hud-panel hazard-display">
      <h3>Hazard Tokens</h3>
      <div className="hazard-tokens">
        {tokens.length === 0 ? (
          <div style={{ color: "var(--toxic-green)", fontSize: "0.9rem" }}>
            No Hazards
          </div>
        ) : (
          tokens.map((_, index) => (
            <div key={index} className="hazard-token">
              !
            </div>
          ))
        )}
      </div>
      {hazardTokens > 0 && (
        <div
          style={{
            marginTop: "var(--spacing-xs)",
            fontSize: "0.8rem",
            color: "var(--blood-red-bright)",
          }}
        >
          Risk of losing control!
        </div>
      )}
    </div>
  );
}

export default HazardDisplay;
