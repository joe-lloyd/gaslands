# Gaslands - Refuelled

A digital implementation of the Gaslands board game featuring React-based UI for team building and Phaser-powered gameplay for vehicular combat racing in a post-apocalyptic wasteland.

![Mad Max Theme](https://img.shields.io/badge/Theme-Mad%20Max-orange)
![React](https://img.shields.io/badge/React-18.3-blue)
![Phaser](https://img.shields.io/badge/Phaser-3.87-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)

## 🎮 Features

### Current Implementation

- **Start Screen**: Main menu with saved team display
- **Team Builder**: Full team creation following Gaslands rulebook
  - Configurable Can budget (default 50)
  - Sponsor selection
  - Vehicle building with type selection
  - Weapon mounting with facing (front, rear, side-mounted, crew-fired)
  - Real-time build slot and cost tracking
  - Local storage persistence
- **Game Setup**: Pre-game configuration
  - Team selection
  - Scenario selection (Death Race, Arena Combat, etc.)
  - Course type selection
- **Phaser Game Canvas**: Basic race scene
  - Vehicle spawning from team data
  - Simple track rendering
  - Basic animation loop

### Planned Features

- Advanced weapons and upgrades
- Perk system implementation
- Full game mechanics (movement, combat, hazards)
- Multiple scenarios and courses
- AI opponents
- Multiplayer support

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- pnpm (or npm/yarn)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

The app will be available at `http://localhost:3000`

## 🏗️ Project Structure

```
gaslands/
├── src/
│   ├── components/          # React UI components
│   │   ├── StartScreen.tsx      # Main menu
│   │   ├── TeamBuilder.tsx      # Team creation interface
│   │   ├── VehicleBuilder.tsx   # Individual vehicle builder
│   │   ├── GameSetup.tsx        # Pre-game configuration
│   │   └── GameCanvas.tsx       # Phaser game wrapper
│   ├── game/                # Phaser game code
│   │   ├── main.ts              # Game initialization
│   │   └── scenes/
│   │       ├── PreloadScene.ts  # Asset loading
│   │       └── RaceScene.ts     # Main game scene
│   ├── data/                # Game data from rulebook
│   │   ├── vehicles.ts          # Vehicle types and stats
│   │   ├── weapons.ts           # Weapon definitions
│   │   └── sponsors.ts          # Sponsor data
│   ├── eventBus.ts          # React-Phaser communication
│   ├── storage.ts           # Local storage utilities
│   ├── types.ts             # TypeScript definitions
│   ├── index.css            # Global Mad Max theme
│   ├── App.tsx              # Main app with routing
│   └── main.tsx             # Entry point
├── resources/               # Rulebook PDFs
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Design System

The app uses a gritty Mad Max wasteland aesthetic:

### Color Palette

- **Rust**: `#8B4513` - Primary accent
- **Sand**: `#D2B48C` - Text color
- **Blood Red**: `#8B0000` - Danger/warnings
- **Warning Orange**: `#FF6B35` - Highlights
- **Charcoal/Black**: Background colors

### Typography

- **Display**: Bebas Neue (titles, buttons)
- **Body**: Rajdhani (content)

### Effects

- Gritty texture overlay
- Distressed borders
- Glowing hover effects
- Weathered appearance

## 🔧 Architecture

### React-Phaser Integration

The app uses an **event bus pattern** to communicate between React UI and Phaser game:

```typescript
// React emits game start event
eventBus.emit('game:start', gameSettings);

// Phaser listens for the event
eventBus.on('game:start', (settings) => {
  // Initialize game with settings
});
```

### State Management

- **React State**: UI state (forms, selections)
- **Local Storage**: Persistent data (teams, settings)
- **Event Bus**: Cross-boundary communication

### Data Flow

1. **Team Building**: React UI → Local Storage
2. **Game Setup**: Local Storage → React UI → Event Bus
3. **Game Play**: Event Bus → Phaser Game

## 📚 Game Rules Implementation

Based on **Gaslands: Refuelled** rulebook (pages 63-70):

### Team Creation

- **Can Budget**: Configurable (default 50)
- **Sponsor**: Optional, grants perk classes
- **Vehicles**: Multiple vehicles per team

### Vehicle Building

- **Type Selection**: 16 vehicle types (Buggy, Car, Tank, etc.)
- **Stats**: Hull, Handling, Max Gear, Crew, Build Slots
- **Weapons**: Mounted with facing declaration
- **Build Slots**: Limited by vehicle type
- **Cost**: Tracked in Cans

### Weapon Facing

- **Front**: Forward arc
- **Rear**: Backward arc
- **Side-mounted**: Both left and right
- **Crew-fired**: 360° (handguns only)

## 🗺️ Roadmap

### Phase 1: Foundation ✅

- [x] Project setup
- [x] React UI components
- [x] Team builder
- [x] Vehicle builder
- [x] Local storage
- [x] Phaser integration

### Phase 2: Game Mechanics (Next)

- [ ] Movement system (gear templates)
- [ ] Combat system (attack dice, damage)
- [ ] Hazard tokens
- [ ] Collision detection
- [ ] Turn management

### Phase 3: Content Expansion

- [ ] All weapons from rulebook
- [ ] Upgrades system
- [ ] Perks implementation
- [ ] Multiple scenarios
- [ ] Course generation

### Phase 4: Polish

- [ ] Vehicle sprites/assets
- [ ] Sound effects
- [ ] Animations
- [ ] Tutorial mode
- [ ] Save/load game states

## 🎯 Usage Guide

### Building a Team

1. Click **"Build New Team"** from start screen
2. Enter team name and select sponsor
3. Set Can budget (default 50)
4. Click **"+ Add Vehicle"**
5. Choose vehicle type
6. Add weapons with facing
7. Save vehicle
8. Repeat for more vehicles
9. Save team

### Starting a Game

1. Click **"Start Game"** from start screen
2. Select teams to participate
3. Choose scenario and course type
4. Click **"Start Game →"**
5. Game loads in Phaser canvas

### Vehicle Stats Guide

- **Hull**: Hit points
- **Handling**: Maneuverability
- **Max Gear**: Top speed
- **Crew**: Number of crew members
- **Build Slots**: Equipment capacity

## 🤝 Contributing

This is a personal project, but suggestions and feedback are welcome!

## 📄 License

This is a fan-made digital implementation. Gaslands is created by Mike Hutchinson and published by Osprey Games.

## 🙏 Credits

- **Game Design**: Mike Hutchinson
- **Publisher**: Osprey Games
- **Digital Implementation**: Built with React, Phaser, and TypeScript
- **Theme Inspiration**: Mad Max franchise

---

**Note**: This is an early version focusing on team building and basic game setup. Full game mechanics will be implemented in future updates.

## 🐛 Known Issues

- Phaser game scene is currently a placeholder with basic rendering
- Sponsor perks not fully implemented
- Upgrades system not yet available
- No actual gameplay mechanics (movement, combat)

## 📞 Support

For issues or questions, please refer to the Gaslands rulebook in the `resources/` directory.

---

**Built with ⚙️ and 🔥 for the wasteland**
