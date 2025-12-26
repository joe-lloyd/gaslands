import { useState } from "react";
import { ALL_VEHICLES } from "../data/vehicles";
import { getWeaponsForSponsor } from "../data/weapons";
import { getUpgradesForSponsor } from "../data/upgrades";
import { getPerksByClasses } from "../data/perks";
import type {
  Vehicle,
  VehicleType,
  WeaponMount,
  Sponsor,
  WeaponFacing,
  Perk,
  Upgrade,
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
  const [upgrades, setUpgrades] = useState<Upgrade[]>(vehicle?.upgrades || []);
  const [perks, setPerks] = useState<Perk[]>(vehicle?.perks || []);
  const [showWeaponSelector, setShowWeaponSelector] = useState(false);
  const [showUpgradeSelector, setShowUpgradeSelector] = useState(false);
  const [showPerkSelector, setShowPerkSelector] = useState(false);

  const calculateUsedSlots = (): number => {
    const weaponSlots = weapons.reduce(
      (sum, wm) => sum + wm.weapon.buildSlots,
      0
    );
    const upgradeSlots = upgrades.reduce((sum, u) => sum + u.buildSlots, 0);
    return weaponSlots + upgradeSlots;
  };

  const calculateTotalCost = (): number => {
    const typeCost = selectedType?.cost || 0;
    const weaponsCost = weapons.reduce((sum, wm) => sum + wm.weapon.cost, 0);
    const upgradesCost = upgrades.reduce((sum, u) => sum + u.cost, 0);
    return typeCost + weaponsCost + upgradesCost;
  };

  const usedBuildSlots = calculateUsedSlots();
  const totalCost = calculateTotalCost();
  const availableSlots = (selectedType?.buildSlots || 0) - usedBuildSlots;
  const isOverSlots = availableSlots < 0;
  const isOverBudget = totalCost > remainingCans + (vehicle?.totalCost || 0);

  const handleAddWeapon = (weaponName: string, facing: WeaponFacing) => {
    const weapon = availableWeapons.find((w) => w.name === weaponName);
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

  const handleAddPerk = (perk: Perk) => {
    if (perks.length >= 3) {
      alert("Maximum 3 perks per vehicle!");
      return;
    }

    if (perks.some((p) => p.name === perk.name)) {
      alert("This perk is already selected!");
      return;
    }

    setPerks([...perks, perk]);
    setShowPerkSelector(false);
  };

  const handleRemovePerk = (index: number) => {
    setPerks(perks.filter((_, i) => i !== index));
  };

  const handleAddUpgrade = (upgrade: Upgrade) => {
    if (upgrade.buildSlots > availableSlots) {
      alert("Not enough build slots!");
      return;
    }

    setUpgrades([...upgrades, upgrade]);
    setShowUpgradeSelector(false);
  };

  const handleRemoveUpgrade = (index: number) => {
    setUpgrades(upgrades.filter((_, i) => i !== index));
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
      upgrades,
      perks,
      totalCost,
      usedBuildSlots,
    };

    onSave(newVehicle);
  };

  // Get available items based on sponsor
  const availablePerks = sponsor ? getPerksByClasses(sponsor.perkClasses) : [];
  const availableWeapons = getWeaponsForSponsor(sponsor?.name || null);
  const availableUpgrades = getUpgradesForSponsor(sponsor?.name || null);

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
                  {availableWeapons.map((weapon) => (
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

            <div className="card">
              <h2>Perks</h2>

              {!sponsor ? (
                <p className="empty-message warning">
                  Select a sponsor to unlock perks
                </p>
              ) : (
                <>
                  {perks.length === 0 ? (
                    <p className="empty-message">No perks selected</p>
                  ) : (
                    <div className="perks-list">
                      {perks.map((perk, index) => (
                        <div key={index} className="perk-item">
                          <div className="perk-info">
                            <span className="perk-name">{perk.name}</span>
                            <span className="perk-class">{perk.perkClass}</span>
                          </div>
                          <p className="perk-description">{perk.description}</p>
                          <button
                            className="btn-remove"
                            onClick={() => handleRemovePerk(index)}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="perk-count">
                    {perks.length} / 3 perks selected
                  </div>
                  {!showPerkSelector ? (
                    <button
                      className="btn secondary"
                      onClick={() => setShowPerkSelector(true)}
                      disabled={perks.length >= 3}
                    >
                      + Add Perk
                    </button>
                  ) : (
                    <div className="perk-selector">
                      <h4>Select Perk</h4>
                      <p className="perk-selector-info">
                        Available from: {sponsor.perkClasses.join(", ")}
                      </p>
                      <div className="perk-options">
                        {availablePerks.map((perk) => {
                          const isSelected = perks.some(
                            (p) => p.name === perk.name
                          );
                          return (
                            <div
                              key={perk.name}
                              className={`perk-option ${
                                isSelected ? "disabled" : ""
                              }`}
                            >
                              <div className="perk-option-header">
                                <strong>{perk.name}</strong>
                                <span className="perk-class-badge">
                                  {perk.perkClass}
                                </span>
                              </div>
                              <p className="perk-option-description">
                                {perk.description}
                              </p>
                              <button
                                className="btn-select"
                                onClick={() => handleAddPerk(perk)}
                                disabled={isSelected}
                              >
                                {isSelected ? "Selected" : "Select"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                      <button
                        className="btn secondary"
                        onClick={() => setShowPerkSelector(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                  \
                </>
              )}
            </div>

            <div className="card">
              <h2>Upgrades</h2>

              {upgrades.length === 0 ? (
                <p className="empty-message">No upgrades installed</p>
              ) : (
                <div className="upgrades-list">
                  {upgrades.map((upgrade, index) => (
                    <div key={index} className="upgrade-item">
                      <div className="upgrade-info">
                        <span className="upgrade-name">{upgrade.name}</span>
                        <span className="upgrade-cost">
                          {upgrade.buildSlots} slots, {upgrade.cost} cans
                        </span>
                      </div>
                      <p className="upgrade-description">
                        {upgrade.description}
                      </p>
                      <button
                        className="btn-remove"
                        onClick={() => handleRemoveUpgrade(index)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {!showUpgradeSelector ? (
                <button
                  className="btn secondary"
                  onClick={() => setShowUpgradeSelector(true)}
                  disabled={!selectedType}
                >
                  + Add Upgrade
                </button>
              ) : (
                <div className="upgrade-selector">
                  <h4>Select Upgrade</h4>
                  {sponsor?.name === "Mishkin" && (
                    <p className="upgrade-selector-info">
                      ⚡ Electrical upgrades available
                    </p>
                  )}
                  <div className="upgrade-options">
                    {availableUpgrades.map((upgrade) => (
                      <div key={upgrade.name} className="upgrade-option">
                        <div className="upgrade-option-header">
                          <strong>{upgrade.name}</strong>
                          <span className="upgrade-cost-badge">
                            {upgrade.buildSlots} slots, {upgrade.cost} cans
                          </span>
                        </div>
                        <p className="upgrade-option-description">
                          {upgrade.description}
                        </p>
                        <button
                          className="btn-select"
                          onClick={() => handleAddUpgrade(upgrade)}
                          disabled={upgrade.buildSlots > availableSlots}
                        >
                          {upgrade.buildSlots > availableSlots
                            ? "Not enough slots"
                            : "Select"}
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    className="btn secondary"
                    onClick={() => setShowUpgradeSelector(false)}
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
