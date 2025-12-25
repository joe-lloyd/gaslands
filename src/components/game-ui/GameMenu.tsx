import "../game-ui/GameUI.css";

interface GameMenuProps {
  isPaused: boolean;
  onResume: () => void;
  onQuit: () => void;
}

function GameMenu({ isPaused, onResume, onQuit }: GameMenuProps) {
  if (!isPaused) {
    return null;
  }

  return (
    <div className="game-menu-overlay">
      <div className="game-menu">
        <h2>Game Paused</h2>
        <button className="btn" onClick={onResume}>
          Resume Game
        </button>
        <button className="btn secondary" onClick={onQuit}>
          Quit to Menu
        </button>
      </div>
    </div>
  );
}

export default GameMenu;
