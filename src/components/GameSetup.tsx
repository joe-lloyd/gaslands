import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTeams, saveGameSettings } from "../storage";
import { eventBus } from "../eventBus";
import type { Team, GameSettings } from "../types";
import "./GameSetup.css";

function GameSetup() {
  const navigate = useNavigate();
  const teams = getTeams();

  const [selectedTeams, setSelectedTeams] = useState<Team[]>([]);
  const [scenario, setScenario] = useState("Death Race");
  const [courseType, setCourseType] = useState("Desert Track");

  const handleTeamToggle = (team: Team) => {
    if (selectedTeams.find((t) => t.id === team.id)) {
      setSelectedTeams(selectedTeams.filter((t) => t.id !== team.id));
    } else {
      setSelectedTeams([...selectedTeams, team]);
    }
  };

  const handleStartGame = () => {
    if (selectedTeams.length === 0) {
      alert("Select at least one team!");
      return;
    }

    const settings: GameSettings = {
      scenario,
      teams: selectedTeams,
      courseType,
    };

    saveGameSettings(settings);
    eventBus.emit("game:start", settings);
    navigate("/game");
  };

  return (
    <div className="game-setup">
      <div className="container">
        <div className="header">
          <h1>Game Setup</h1>
          <button className="btn secondary" onClick={() => navigate("/")}>
            ← Back to Menu
          </button>
        </div>

        <div className="setup-grid">
          <div className="card">
            <h2>Select Teams</h2>
            {teams.length === 0 ? (
              <p className="empty-message">
                No teams available. Build a team first!
              </p>
            ) : (
              <div className="teams-selector">
                {teams.map((team) => (
                  <div
                    key={team.id}
                    className={`team-option ${
                      selectedTeams.find((t) => t.id === team.id)
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => handleTeamToggle(team)}
                  >
                    <div className="team-option-header">
                      <h3>{team.name}</h3>
                      <span className="checkbox">
                        {selectedTeams.find((t) => t.id === team.id) ? "✓" : ""}
                      </span>
                    </div>
                    <div className="team-option-details">
                      <span>Sponsor: {team.sponsor?.name || "None"}</span>
                      <span>{team.vehicles.length} Vehicles</span>
                      <span>{team.totalCans} Cans</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h2>Scenario</h2>
            <select
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
            >
              <option value="Death Race">Death Race</option>
              <option value="Arena Combat">Arena Combat</option>
              <option value="Checkpoint Rally">Checkpoint Rally</option>
              <option value="Survival">Survival</option>
            </select>
            <p className="scenario-description">
              {scenario === "Death Race" &&
                "Race to the finish line. First vehicle to cross wins!"}
              {scenario === "Arena Combat" &&
                "Last team standing wins in brutal arena combat."}
              {scenario === "Checkpoint Rally" &&
                "Navigate through checkpoints in order."}
              {scenario === "Survival" &&
                "Survive as long as possible against waves of enemies."}
            </p>
          </div>

          <div className="card">
            <h2>Course Type</h2>
            <select
              value={courseType}
              onChange={(e) => setCourseType(e.target.value)}
            >
              <option value="Desert Track">Desert Track</option>
              <option value="Urban Ruins">Urban Ruins</option>
              <option value="Highway">Highway</option>
              <option value="Arena">Arena</option>
            </select>
          </div>
        </div>

        <div className="summary-panel card">
          <h2>Game Summary</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="label">Teams:</span>
              <span className="value">{selectedTeams.length}</span>
            </div>
            <div className="summary-item">
              <span className="label">Scenario:</span>
              <span className="value">{scenario}</span>
            </div>
            <div className="summary-item">
              <span className="label">Course:</span>
              <span className="value">{courseType}</span>
            </div>
            <div className="summary-item">
              <span className="label">Total Vehicles:</span>
              <span className="value">
                {selectedTeams.reduce(
                  (sum, team) => sum + team.vehicles.length,
                  0
                )}
              </span>
            </div>
          </div>
        </div>

        <div className="actions">
          <button
            className="btn"
            onClick={handleStartGame}
            disabled={selectedTeams.length === 0}
          >
            Start Game →
          </button>
        </div>
      </div>
    </div>
  );
}

export default GameSetup;
