import Phaser from "phaser";
import { eventBus } from "../../eventBus";
import { getGameSettings } from "../../storage";
import type {
  GameSettings,
  GameState,
  VehicleGameState,
  Action,
} from "../../types";

export default class RaceScene extends Phaser.Scene {
  private gameSettings: GameSettings | null = null;
  private vehicles: Map<string, Phaser.GameObjects.Rectangle> = new Map();
  private gameState: GameState | null = null;

  constructor() {
    super({ key: "RaceScene" });
  }

  create() {
    // Listen for game start event
    eventBus.on("game:start", this.handleGameStart.bind(this));

    // Listen for player actions
    eventBus.on("player:select-vehicle", this.handleSelectVehicle.bind(this));
    eventBus.on("player:shift-gear", this.handleShiftGear.bind(this));
    eventBus.on("player:action", this.handlePlayerAction.bind(this));
    eventBus.on("game:pause", this.handlePause.bind(this));
    eventBus.on("game:resume", this.handleResume.bind(this));

    // Load settings from storage
    this.gameSettings = getGameSettings();

    if (!this.gameSettings) {
      this.showNoSettingsMessage();
      return;
    }

    this.setupScene();
    this.initializeGameState();
  }

  private handleGameStart(settings: GameSettings) {
    this.gameSettings = settings;
    this.scene.restart();
  }

  private showNoSettingsMessage() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    this.add
      .text(
        width / 2,
        height / 2,
        "No game settings found.\\nReturn to menu and set up a game.",
        {
          font: "24px monospace",
          color: "#ff6b35",
          align: "center",
        }
      )
      .setOrigin(0.5);
  }

  private setupScene() {
    if (!this.gameSettings) return;

    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Create wasteland background
    this.cameras.main.setBackgroundColor("#2a1810");

    // Add sand texture effect
    const graphics = this.add.graphics();
    graphics.fillStyle(0x8b7355, 0.3);
    for (let i = 0; i < 100; i++) {
      const x = Phaser.Math.Between(0, width);
      const y = Phaser.Math.Between(0, height);
      const size = Phaser.Math.Between(2, 8);
      graphics.fillRect(x, y, size, size);
    }

    // Create simple track/arena
    this.createTrack();

    // Spawn vehicles
    this.spawnVehicles();
  }

  private createTrack() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Create simple race track outline
    const trackGraphics = this.add.graphics();
    trackGraphics.lineStyle(4, 0x8b4513, 1);

    // Outer boundary
    trackGraphics.strokeRect(100, 100, width - 200, height - 200);

    // Starting line
    trackGraphics.lineStyle(3, 0xffffff, 1);
    trackGraphics.lineBetween(150, 150, 150, 200);

    this.add.text(160, 165, "START", {
      font: "bold 16px Arial",
      color: "#ffffff",
    });
  }

  private spawnVehicles() {
    if (!this.gameSettings) return;

    let yOffset = 150;
    const xStart = 200;

    this.gameSettings.teams.forEach((team) => {
      team.vehicles.forEach((vehicle) => {
        // Create simple rectangle to represent vehicle
        const vehicleSprite = this.add.rectangle(
          xStart,
          yOffset,
          40,
          20,
          this.getRandomColor()
        );

        vehicleSprite.setStrokeStyle(2, 0x000000);

        // Add vehicle name
        this.add.text(
          xStart + 50,
          yOffset - 5,
          `${vehicle.name} (${vehicle.type.name})`,
          {
            font: "12px Arial",
            color: "#ffffff",
          }
        );

        this.vehicles.set(vehicle.id, vehicleSprite);
        yOffset += 40;
      });
    });
  }

  private initializeGameState() {
    if (!this.gameSettings) return;

    // Convert team vehicles to game state vehicles
    const vehicleStates: VehicleGameState[] = [];

    this.gameSettings.teams.forEach((team, teamIndex) => {
      team.vehicles.forEach((vehicle) => {
        const sprite = this.vehicles.get(vehicle.id);
        vehicleStates.push({
          ...vehicle,
          currentHull: vehicle.type.hull,
          currentGear: 1,
          position: { x: sprite?.x || 0, y: sprite?.y || 0 },
          rotation: 0,
          hazardTokens: 0,
          isActive: false,
          isDestroyed: false,
          teamId: team.id,
          hasMoved: false,
          hasFired: false,
          canActivate: true,
        });
      });
    });

    // Create initial game state
    this.gameState = {
      currentPhase: "gear",
      turnNumber: 1,
      teams: this.gameSettings.teams,
      vehicles: vehicleStates,
      activeVehicleId: vehicleStates[0]?.id || null,
      activeTeamId: this.gameSettings.teams[0]?.id || null,
      currentGear: 1,
      hazardTokens: 0,
      availableActions: this.getAvailableActions(),
      isPaused: false,
      showingMenu: false,
      selectedTargetId: null,
      settings: this.gameSettings,
    };

    // Emit initial state to React
    eventBus.emit("game:initialized", this.gameState);

    // Activate first vehicle
    if (this.gameState.activeVehicleId) {
      eventBus.emit("game:vehicle-activated", {
        vehicleId: this.gameState.activeVehicleId,
      });
    }
  }

  private getAvailableActions(): Action[] {
    // Return some basic actions for now
    return [
      {
        id: "move-straight",
        type: "move",
        name: "Move Straight",
        description: "Move forward in current gear",
        available: true,
      },
      {
        id: "move-left",
        type: "move",
        name: "Turn Left",
        description: "Turn left and move",
        available: true,
      },
      {
        id: "move-right",
        type: "move",
        name: "Turn Right",
        description: "Turn right and move",
        available: true,
      },
      {
        id: "end-activation",
        type: "end-turn",
        name: "End Activation",
        description: "Finish this vehicle's turn",
        available: true,
      },
    ];
  }

  private handleSelectVehicle(vehicleId: string) {
    if (!this.gameState) return;

    const vehicle = this.gameState.vehicles.find((v) => v.id === vehicleId);
    if (!vehicle || vehicle.isDestroyed) return;

    this.gameState.activeVehicleId = vehicleId;
    this.gameState.currentGear = vehicle.currentGear;
    this.gameState.hazardTokens = vehicle.hazardTokens;
    this.gameState.availableActions = this.getAvailableActions();

    eventBus.emit("game:vehicle-activated", { vehicleId });
    eventBus.emit("game:state-update", {
      activeVehicleId: vehicleId,
      currentGear: vehicle.currentGear,
      hazardTokens: vehicle.hazardTokens,
      availableActions: this.gameState.availableActions,
    });
  }

  private handleShiftGear({
    vehicleId,
    direction,
  }: {
    vehicleId: string;
    direction: "up" | "down";
  }) {
    if (!this.gameState) return;

    const vehicle = this.gameState.vehicles.find((v) => v.id === vehicleId);
    if (!vehicle) return;

    const newGear =
      direction === "up"
        ? Math.min(vehicle.currentGear + 1, vehicle.type.maxGear)
        : Math.max(vehicle.currentGear - 1, 1);

    vehicle.currentGear = newGear;
    this.gameState.currentGear = newGear;

    eventBus.emit("game:gear-changed", { vehicleId, newGear });
  }

  private handlePlayerAction(action: Action) {
    if (!this.gameState || !this.gameState.activeVehicleId) return;

    const activeVehicle = this.gameState.vehicles.find(
      (v) => v.id === this.gameState!.activeVehicleId
    );
    if (!activeVehicle) return;

    const sprite = this.vehicles.get(activeVehicle.id);
    if (!sprite) return;

    // Handle different action types
    switch (action.type) {
      case "move":
        this.handleMoveAction(activeVehicle, sprite, action);
        break;
      case "end-turn":
        this.handleEndTurn();
        break;
    }
  }

  private handleMoveAction(
    vehicle: VehicleGameState,
    sprite: Phaser.GameObjects.Rectangle,
    action: Action
  ) {
    // Simple movement based on action
    const moveDistance = vehicle.currentGear * 20;

    if (action.id === "move-straight") {
      sprite.x += moveDistance;
    } else if (action.id === "move-left") {
      sprite.x += moveDistance * 0.7;
      sprite.y -= moveDistance * 0.5;
      sprite.rotation -= 15 * (Math.PI / 180);
    } else if (action.id === "move-right") {
      sprite.x += moveDistance * 0.7;
      sprite.y += moveDistance * 0.5;
      sprite.rotation += 15 * (Math.PI / 180);
    }

    // Update vehicle state
    vehicle.position = { x: sprite.x, y: sprite.y };
    vehicle.rotation = sprite.rotation * (180 / Math.PI);
    vehicle.hasMoved = true;

    // Emit movement event
    eventBus.emit("game:vehicle-moved", {
      vehicleId: vehicle.id,
      position: vehicle.position,
      rotation: vehicle.rotation,
    });
  }

  private handleEndTurn() {
    // For now, just log
    console.log("End turn requested");
  }

  private handlePause() {
    this.scene.pause();
  }

  private handleResume() {
    this.scene.resume();
  }

  private getRandomColor(): number {
    const colors = [0xff6b35, 0x8b0000, 0x4a7c59, 0x8b4513, 0xd2b48c];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    // Game loop - currently just placeholder
    // Real game logic will go here
  }

  destroy() {
    // Clean up event listeners
    eventBus.off("game:start", this.handleGameStart);
    eventBus.off("player:select-vehicle", this.handleSelectVehicle);
    eventBus.off("player:shift-gear", this.handleShiftGear);
    eventBus.off("player:action", this.handlePlayerAction);
    eventBus.off("game:pause", this.handlePause);
    eventBus.off("game:resume", this.handleResume);
  }
}
