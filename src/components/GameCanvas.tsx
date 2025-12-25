import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { initGame } from "../game/main";
import type Phaser from "phaser";
import "./GameCanvas.css";

function GameCanvas() {
  const navigate = useNavigate();
  const gameRef = useRef<Phaser.Game | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="game-canvas">
      <div className="game-ui">
        <button className="exit-btn btn secondary" onClick={handleExitGame}>
          ← Exit Game
        </button>
      </div>
      <div ref={containerRef} id="phaser-game"></div>
    </div>
  );
}

export default GameCanvas;
