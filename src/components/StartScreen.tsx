import { useNavigate } from "react-router-dom";
import { getTeams } from "../storage";
import "./StartScreen.css";

function StartScreen() {
  const navigate = useNavigate();
  const teams = getTeams();

  return (
    <div className="start-screen">
      <div className="wasteland-bg"></div>

      <div className="container">
        <div className="title-section fade-in">
          <h1 className="game-title">
            <span className="title-main">GASLANDS</span>
            <span className="title-sub">Refuelled</span>
          </h1>
          <p className="tagline">Death Race in the Wasteland</p>
        </div>

        <div className="menu-section fade-in">
          <button
            className="menu-btn"
            onClick={() => navigate("/team-builder")}
          >
            <span className="btn-icon">⚙</span>
            Build New Team
          </button>

          {teams.length > 0 && (
            <button
              className="menu-btn secondary"
              onClick={() => navigate("/game-setup")}
            >
              <span className="btn-icon">🏁</span>
              Start Game
            </button>
          )}

          <div className="teams-list">
            <h3>Saved Teams ({teams.length})</h3>
            {teams.length === 0 ? (
              <p className="no-teams">No teams yet. Build your first crew!</p>
            ) : (
              <div className="team-cards">
                {teams.map((team) => (
                  <div
                    key={team.id}
                    className="team-card"
                    onClick={() => navigate(`/team-builder/${team.id}`)}
                  >
                    <div className="team-card-header">
                      <h4>{team.name}</h4>
                      <span className="team-sponsor">
                        {team.sponsor?.name || "No Sponsor"}
                      </span>
                    </div>
                    <div className="team-card-body">
                      <div className="team-stat">
                        <span className="stat-label">Vehicles:</span>
                        <span className="stat-value">
                          {team.vehicles.length}
                        </span>
                      </div>
                      <div className="team-stat">
                        <span className="stat-label">Cans Used:</span>
                        <span className="stat-value">
                          {team.totalCans} / {team.canBudget}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="footer fade-in">
          <p className="credits">
            A game of vehicular mayhem in the post-apocalyptic wasteland
          </p>
        </div>
      </div>
    </div>
  );
}

export default StartScreen;
