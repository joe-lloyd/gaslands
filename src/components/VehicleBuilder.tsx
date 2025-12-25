import { useState, useEffect } from "react";
import { ALL_VEHICLES } from "../data/vehicles";
import { ALL_WEAPONS } from "../data/weapons";
import type {
  Vehicle,
  VehicleType,
  WeaponMount,
  Sponsor,
  WeaponFacing,
} from "../types";
import "./VehicleBuilder.css";

interface VehicleBuilderProps {
  vehicle: Vehicle | null;
  sponsor: Sponsor | null;
  remainingCans: number;
  onSave: (vehicle: Vehicle) => void;
  onCancel: () => void;
}

function VehicleBuilder({
  vehicle,
  sponsor,
  remainingCans,
  onSave,
  onCancel,
}: VehicleBuilderProps) {
  const [name, setName] = useState(vehicle?.name || "");
  const [selectedType, setSelectedType] = useState<VehicleType | null>(
    vehicle?.type || null
  );
  const [weapons, setWeapons] = useState<WeaponMount[]>(vehicle?.weapons || []);
  const [showWeaponSelector, setShowWeaponSelector] = useState(false);

  const calculateUsedSlots = (): number => {
    return weapons.reduce((sum, wm) => sum + wm.weapon.buildSlots, 0);
  };

  const calculateTotalCost = (): number => {
    const typeCost = selectedType?.cost || 0;
    const weaponsCost = weapons.reduce((sum, wm) => sum + wm.weapon.cost, 0);
    return typeCost + weaponsCost;
  };

  const usedBuildSlots = calculateUsedSlots();
  const totalCost = calculateTotalCost();
  const availableSlots = (selectedType?.buildSlots || 0) - usedBuildSlots;
  const isOverSlots = availableSlots < 0;
  const isOverBudget = totalCost > remainingCans + (vehicle?.totalCost || 0);

  const handleAddWeapon = (weaponName: string, facing: WeaponFacing) => {
    const weapon = ALL_WEAPONS.find((w) => w.name === weaponName);
    if (!weapon) return;

    if (weapon.buildSlots > availableSlots) {
      alert("Not enough build slots!");
      return;
    }

    setWeapons([...weapons, { weapon, facing }]);
    setShowWeaponSelector(false);
  };

  const handleRemoveWeapon = (index: number) => {
    setWeapons(weapons.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (!name.trim()) {
      alert("Please enter a vehicle name!");
      return;
    }

    if (!selectedType) {
      alert("Please select a vehicle type!");
      return;
    }

    if (isOverSlots) {
      alert("Too many build slots used!");
      return;
    }

    if (isOverBudget) {
      alert("Vehicle exceeds remaining budget!");
      return;
    }

    const newVehicle: Vehicle = {
      id: vehicle?.id || crypto.randomUUID(),
      name,
      type: selectedType,
      weapons,
      upgrades: vehicle?.upgrades || [],
      perks: vehicle?.perks || [],
      totalCost,
      usedBuildSlots,
    };

    onSave(newVehicle);
  };

  return (
    <div className="vehicle-builder">
      <div className="container">
        <div className="header">
          <h1>{vehicle ? "Edit Vehicle" : "Build Vehicle"}</h1>
          <button className="btn secondary" onClick={onCancel}>
            ← Cancel
          </button>
        </div>

        <div className="builder-grid">
          {/* Left Column - Configuration */}
          <div className="config-section">
            <div className="card">
              <h2>Basic Info</h2>

              <div className="form-group">
                <label htmlFor="vehicle-name">Vehicle Name</label>
                <input
                  id="vehicle-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter vehicle name..."
                />
              </div>

              <div className="form-group">
                <label htmlFor="vehicle-type">Vehicle Type</label>
                <select
                  id="vehicle-type"
                  value={selectedType?.name || ""}
                  onChange={(e) => {
                    const type = ALL_VEHICLES.find(
                      (v) => v.name === e.target.value
                    );
                    setSelectedType(type || null);
                  }}
                >
                  <option value="">Select Type...</option>
                  {ALL_VEHICLES.map((type) => (
                    <option key={type.name} value={type.name}>
                      {type.name} ({type.cost} Cans)
                    </option>
                  ))}
                </select>
              </div>

              {selectedType && (
                <div className="type-stats">
                  <h3>Stats</h3>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <span className="label">Weight:</span>
                      <span className="value">{selectedType.weight}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Hull:</span>
                      <span className="value">{selectedType.hull}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Handling:</span>
                      <span className="value">{selectedType.handling}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Max Gear:</span>
                      <span className="value">{selectedType.maxGear}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Crew:</span>
                      <span className="value">{selectedType.crew}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Build Slots:</span>
                      <span className="value">{selectedType.buildSlots}</span>
                    </div>
                  </div>
                  {selectedType.specialRules &&
                    selectedType.specialRules.length > 0 && (
                      <div className="special-rules">
                        <h4>Special Rules:</h4>
                        <ul>
                          {selectedType.specialRules.map((rule, i) => (
                            <li key={i}>{rule}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>
              )}
            </div>

            <div className="card">
              <h2>Weapons</h2>

              {weapons.length === 0 ? (
                <p className="empty-message">No weapons mounted</p>
              ) : (
                <div className="weapons-list">
                  {weapons.map((wm, index) => (
                    <div key={index} className="weapon-item">
                      <div className="weapon-info">
                        <span className="weapon-name">{wm.weapon.name}</span>
                        <span className="weapon-facing">{wm.facing}</span>
                      </div>
                      <div className="weapon-stats">
                        <span>
                          {wm.weapon.attackDice} @ {wm.weapon.range}
                        </span>
                        <span>{wm.weapon.cost} Cans</span>
                      </div>
                      <button
                        className="btn-remove"
                        onClick={() => handleRemoveWeapon(index)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {!showWeaponSelector ? (
                <button
                  className="btn secondary"
                  onClick={() => setShowWeaponSelector(true)}
                  disabled={!selectedType || availableSlots <= 0}
                >
                  + Add Weapon
                </button>
              ) : (
                <div className="weapon-selector">
                  <h4>Select Weapon & Facing</h4>
                  {ALL_WEAPONS.map((weapon) => (
                    <div key={weapon.name} className="weapon-option">
                      <div className="weapon-details">
                        <strong>{weapon.name}</strong>
                        <span>
                          {weapon.attackDice} @ {weapon.range}
                        </span>
                        <span>
                          {weapon.buildSlots} slots, {weapon.cost} Cans
                        </span>
                      </div>
                      <div className="facing-buttons">
                        {weapon.specialRules?.includes("Crew Fired") ? (
                          <button
                            className="btn-facing"
                            onClick={() =>
                              handleAddWeapon(weapon.name, "crew-fired")
                            }
                          >
                            360°
                          </button>
                        ) : (
                          <>
                            <button
                              className="btn-facing"
                              onClick={() =>
                                handleAddWeapon(weapon.name, "front")
                              }
                            >
                              Front
                            </button>
                            <button
                              className="btn-facing"
                              onClick={() =>
                                handleAddWeapon(weapon.name, "rear")
                              }
                            >
                              Rear
                            </button>
                            <button
                              className="btn-facing"
                              onClick={() =>
                                handleAddWeapon(weapon.name, "side-mounted")
                              }
                            >
                              Sides
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    className="btn secondary"
                    onClick={() => setShowWeaponSelector(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="summary-section">
            <div className="card summary-card">
              <h2>Summary</h2>

              <div className="summary-item">
                <span className="label">Build Slots Used:</span>
                <span className={`value ${isOverSlots ? "error" : ""}`}>
                  {usedBuildSlots} / {selectedType?.buildSlots || 0}
                </span>
              </div>

              <div className="summary-item">
                <span className="label">Total Cost:</span>
                <span className={`value ${isOverBudget ? "error" : ""}`}>
                  {totalCost} Cans
                </span>
              </div>

              <div className="summary-item">
                <span className="label">Remaining Budget:</span>
                <span className={`value ${isOverBudget ? "error" : ""}`}>
                  {remainingCans + (vehicle?.totalCost || 0) - totalCost} Cans
                </span>
              </div>

              <button
                className="btn save-btn"
                onClick={handleSave}
                disabled={
                  !name.trim() || !selectedType || isOverSlots || isOverBudget
                }
              >
                Save Vehicle
              </button>
            </div>

            {sponsor && (
              <div className="card sponsor-info">
                <h3>Sponsor: {sponsor.name}</h3>
                <p>{sponsor.description}</p>
                <div className="perk-classes">
                  <strong>Available Perk Classes:</strong>
                  <ul>
                    {sponsor.perkClasses.map((pc) => (
                      <li key={pc}>{pc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VehicleBuilder;
