import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { saveTeam, getTeamById, setCurrentTeam, deleteTeam } from "../storage";
import { SPONSORS } from "../data/sponsors";
import type { Team, Vehicle } from "../types";
import VehicleBuilder from "./VehicleBuilder";
import "./TeamBuilder.css";

function TeamBuilder() {
  const navigate = useNavigate();
  const { teamId } = useParams();

  const [team, setTeam] = useState<Team>({
    id: crypto.randomUUID(),
    name: "",
    sponsor: null,
    vehicles: [],
    totalCans: 0,
    canBudget: 50,
  });

  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [showVehicleBuilder, setShowVehicleBuilder] = useState(false);

  useEffect(() => {
    if (teamId) {
      const existingTeam = getTeamById(teamId);
      if (existingTeam) {
        setTeam(existingTeam);
      }
    }
  }, [teamId]);

  const handleSponsorChange = (sponsorName: string) => {
    const sponsor = SPONSORS.find((s) => s.name === sponsorName) || null;
    setTeam({ ...team, sponsor });
  };

  const handleBudgetChange = (budget: number) => {
    setTeam({ ...team, canBudget: budget });
  };

  const handleAddVehicle = () => {
    setEditingVehicle(null);
    setShowVehicleBuilder(true);
  };

  const handleEditVehicle = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle);
    setShowVehicleBuilder(true);
  };

  const handleSaveVehicle = (vehicle: Vehicle) => {
    let updatedVehicles: Vehicle[];

    if (editingVehicle) {
      // Update existing vehicle
      updatedVehicles = team.vehicles.map((v) =>
        v.id === vehicle.id ? vehicle : v
      );
    } else {
      // Add new vehicle
      updatedVehicles = [...team.vehicles, vehicle];
    }

    const totalCans = updatedVehicles.reduce((sum, v) => sum + v.totalCost, 0);

    setTeam({
      ...team,
      vehicles: updatedVehicles,
      totalCans,
    });

    setShowVehicleBuilder(false);
    setEditingVehicle(null);
  };

  const handleDeleteVehicle = (vehicleId: string) => {
    const updatedVehicles = team.vehicles.filter((v) => v.id !== vehicleId);
    const totalCans = updatedVehicles.reduce((sum, v) => sum + v.totalCost, 0);

    setTeam({
      ...team,
      vehicles: updatedVehicles,
      totalCans,
    });
  };

  const handleSaveTeam = () => {
    if (!team.name.trim()) {
      alert("Please enter a team name!");
      return;
    }

    if (team.vehicles.length === 0) {
      alert("Add at least one vehicle to your team!");
      return;
    }

    if (team.totalCans > team.canBudget) {
      alert("Your team exceeds the Can budget!");
      return;
    }

    saveTeam(team);
    setCurrentTeam(null);
    navigate("/");
  };

  const handleDeleteTeam = () => {
    if (confirm("Are you sure you want to delete this team?")) {
      deleteTeam(team.id);
      navigate("/");
    }
  };

  const remainingCans = team.canBudget - team.totalCans;
  const isOverBudget = remainingCans < 0;

  if (showVehicleBuilder) {
    return (
      <VehicleBuilder
        vehicle={editingVehicle}
        sponsor={team.sponsor}
        remainingCans={remainingCans}
        onSave={handleSaveVehicle}
        onCancel={() => {
          setShowVehicleBuilder(false);
          setEditingVehicle(null);
        }}
      />
    );
  }

  return (
    <div className="team-builder">
      <div className="container">
        <div className="header">
          <h1>Team Builder</h1>
          <button className="btn secondary" onClick={() => navigate("/")}>
            ← Back to Menu
          </button>
        </div>

        <div className="team-config card">
          <h2>Team Configuration</h2>

          <div className="form-group">
            <label htmlFor="team-name">Team Name</label>
            <input
              id="team-name"
              type="text"
              value={team.name}
              onChange={(e) => setTeam({ ...team, name: e.target.value })}
              placeholder="Enter team name..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="sponsor">Sponsor</label>
            <select
              id="sponsor"
              value={team.sponsor?.name || ""}
              onChange={(e) => handleSponsorChange(e.target.value)}
            >
              <option value="">No Sponsor</option>
              {SPONSORS.map((sponsor) => (
                <option key={sponsor.name} value={sponsor.name}>
                  {sponsor.name}
                </option>
              ))}
            </select>
            {team.sponsor && (
              <p className="sponsor-description">{team.sponsor.description}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="budget">Can Budget</label>
            <input
              id="budget"
              type="number"
              min="10"
              max="200"
              value={team.canBudget}
              onChange={(e) =>
                handleBudgetChange(parseInt(e.target.value) || 50)
              }
            />
          </div>

          <div className="budget-display">
            <div className="budget-stat">
              <span className="label">Total Cans Used:</span>
              <span className={`value ${isOverBudget ? "over-budget" : ""}`}>
                {team.totalCans} / {team.canBudget}
              </span>
            </div>
            <div className="budget-stat">
              <span className="label">Remaining:</span>
              <span
                className={`value ${
                  isOverBudget ? "over-budget" : "remaining"
                }`}
              >
                {remainingCans}
              </span>
            </div>
          </div>
        </div>

        <div className="vehicles-section">
          <div className="section-header">
            <h2>Vehicles ({team.vehicles.length})</h2>
            <button onClick={handleAddVehicle}>+ Add Vehicle</button>
          </div>

          {team.vehicles.length === 0 ? (
            <div className="empty-state card">
              <p>No vehicles yet. Start building your crew!</p>
            </div>
          ) : (
            <div className="vehicles-grid">
              {team.vehicles.map((vehicle) => (
                <div key={vehicle.id} className="vehicle-card card">
                  <div className="vehicle-header">
                    <h3>{vehicle.name}</h3>
                    <span className="vehicle-type">{vehicle.type.name}</span>
                  </div>

                  <div className="vehicle-stats">
                    <div className="stat">
                      <span className="stat-label">Hull:</span>
                      <span className="stat-value">{vehicle.type.hull}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Handling:</span>
                      <span className="stat-value">
                        {vehicle.type.handling}
                      </span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Max Gear:</span>
                      <span className="stat-value">{vehicle.type.maxGear}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Crew:</span>
                      <span className="stat-value">{vehicle.type.crew}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-label">Weight:</span>
                      <span className="stat-value">{vehicle.type.weight}</span>
                    </div>
                  </div>

                  {vehicle.type.specialRules &&
                    vehicle.type.specialRules.length > 0 && (
                      <div className="vehicle-special-rules">
                        <span className="special-rules-label">
                          Special Rules:
                        </span>
                        <div className="special-rules-list">
                          {vehicle.type.specialRules.map((rule, idx) => (
                            <span key={idx} className="special-rule-tag">
                              {rule}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  {vehicle.weapons.length > 0 && (
                    <div className="vehicle-weapons-detail">
                      <span className="weapons-label">Weapons:</span>
                      <div className="weapons-detail-list">
                        {vehicle.weapons.map((wm, idx) => (
                          <div key={idx} className="weapon-detail-item">
                            <div className="weapon-detail-header">
                              <span className="weapon-detail-name">
                                {wm.weapon.name}
                              </span>
                              <span className="weapon-detail-facing">
                                {wm.facing}
                              </span>
                            </div>
                            <div className="weapon-detail-stats">
                              <span>
                                {wm.weapon.attackDice} @ {wm.weapon.range}
                              </span>
                              {wm.weapon.specialRules &&
                                wm.weapon.specialRules.length > 0 && (
                                  <span className="weapon-special-rules">
                                    {wm.weapon.specialRules.join(", ")}
                                  </span>
                                )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {vehicle.upgrades.length > 0 && (
                    <div className="vehicle-upgrades">
                      <span className="upgrades-label">Upgrades:</span>
                      <div className="upgrades-tags">
                        {vehicle.upgrades.map((upgrade, idx) => (
                          <span
                            key={idx}
                            className="upgrade-tag"
                            title={upgrade.description}
                          >
                            {upgrade.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {vehicle.perks.length > 0 && (
                    <div className="vehicle-perks">
                      <span className="perks-label">Perks:</span>
                      <div className="perks-tags">
                        {vehicle.perks.map((perk, idx) => (
                          <span
                            key={idx}
                            className="perk-tag"
                            title={perk.description}
                          >
                            {perk.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="vehicle-cost">
                    <div className="cost-item">
                      <span className="label">Build Slots:</span>
                      <span className="value">
                        {vehicle.usedBuildSlots} / {vehicle.type.buildSlots}
                      </span>
                    </div>
                    <div className="cost-item">
                      <span className="label">Total Cost:</span>
                      <span className="value cost">
                        {vehicle.totalCost} Cans
                      </span>
                    </div>
                  </div>

                  <div className="vehicle-actions">
                    <button
                      className="btn secondary"
                      onClick={() => handleEditVehicle(vehicle)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn danger"
                      onClick={() => handleDeleteVehicle(vehicle.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="actions">
          <button
            className="btn"
            onClick={handleSaveTeam}
            disabled={
              isOverBudget || !team.name.trim() || team.vehicles.length === 0
            }
          >
            Save Team
          </button>

          {teamId && (
            <button className="btn danger" onClick={handleDeleteTeam}>
              Delete Team
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default TeamBuilder;
