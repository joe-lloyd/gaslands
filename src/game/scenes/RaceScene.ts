import Phaser from "phaser";
import { eventBus } from "../../eventBus";
import { getGameSettings } from "../../storage";
import type { GameSettings } from "../../types";

export default class RaceScene extends Phaser.Scene {
  private gameSettings: GameSettings | null = null;
  private vehicles: Phaser.GameObjects.Rectangle[] = [];

  constructor() {
    super({ key: "RaceScene" });
  }

  create() {
    // Listen for game start event
    eventBus.on("game:start", this.handleGameStart.bind(this));

    // Load settings from storage
    this.gameSettings = getGameSettings();

    if (!this.gameSettings) {
      this.showNoSettingsMessage();
      return;
    }

    this.setupScene();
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
        "No game settings found.\nReturn to menu and set up a game.",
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

    // Add title
    this.add
      .text(
        width / 2,
        40,
        `${this.gameSettings.scenario} - ${this.gameSettings.courseType}`,
        {
          font: "bold 32px Arial",
          color: "#ff6b35",
        }
      )
      .setOrigin(0.5);

    // Create simple track/arena
    this.createTrack();

    // Spawn vehicles
    this.spawnVehicles();

    // Add instructions
    this.add
      .text(
        width / 2,
        height - 40,
        "Game Scene - Vehicle spawning and basic rendering implemented",
        {
          font: "16px monospace",
          color: "#d2b48c",
          align: "center",
        }
      )
      .setOrigin(0.5);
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

        this.vehicles.push(vehicleSprite);
        yOffset += 40;
      });
    });
  }

  private getRandomColor(): number {
    const colors = [0xff6b35, 0x8b0000, 0x4a7c59, 0x8b4513, 0xd2b48c];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    // Basic animation - vehicles slowly move forward
    this.vehicles.forEach((vehicle) => {
      vehicle.x += 0.5;

      // Reset position if off screen
      if (vehicle.x > this.cameras.main.width - 100) {
        vehicle.x = 200;
      }
    });
  }
}
