# Gaslands Architecture Documentation

## Overview

Gaslands is built as a hybrid application combining React for UI and Phaser for game rendering. This architecture allows for clean separation of concerns while maintaining seamless communication between the two frameworks.

## Technology Stack

### Frontend Framework

- **React 18.3**: UI components and state management
- **React Router 6**: Client-side routing
- **TypeScript 5.6**: Type safety and developer experience

### Game Engine

- **Phaser 3.87**: 2D game rendering and physics
- **Arcade Physics**: Simple collision and movement

### Build Tools

- **Vite 6**: Fast development server and optimized builds
- **TypeScript**: Compilation and type checking

### Styling

- **Vanilla CSS**: Custom Mad Max theme
- **CSS Variables**: Consistent design tokens
- **Google Fonts**: Bebas Neue and Rajdhani

## Architecture Patterns

### 1. Event Bus Pattern

The event bus is the core communication mechanism between React and Phaser.

```typescript
// Event Bus Implementation
class EventBus {
  private events: Map<string, EventCallback[]>;
  
  on(event, callback): void
  off(event, callback): void
  emit(event, data): void
  once(event, callback): void
}

// Singleton instance
export const eventBus = new EventBus();
```

**Usage:**

```typescript
// React Component
eventBus.emit('game:start', gameSettings);

// Phaser Scene
eventBus.on('game:start', (settings) => {
  this.initializeGame(settings);
});
```

**Benefits:**

- Decoupled communication
- Type-safe events (TypeScript)
- No direct dependencies between React and Phaser
- Easy to test and debug

### 2. Local Storage Persistence

All team and game data is persisted to browser local storage.

```typescript
// Storage Keys
const STORAGE_KEYS = {
  TEAMS: 'gaslands_teams',
  CURRENT_TEAM: 'gaslands_current_team',
  GAME_SETTINGS: 'gaslands_game_settings',
};

// API
saveTeam(team: Team): void
getTeams(): Team[]
getTeamById(id: string): Team | null
deleteTeam(id: string): void
```

**Benefits:**

- Persistent data across sessions
- No backend required
- Fast read/write operations
- Easy to implement and maintain

### 3. Component Hierarchy

```
App (Router)
├── StartScreen
├── TeamBuilder
│   └── VehicleBuilder
├── GameSetup
└── GameCanvas
    └── Phaser Game
        ├── PreloadScene
        └── RaceScene
```

## Data Flow

### Team Building Flow

```
User Input → React State → Validation → Local Storage → UI Update
```

1. User fills form in `TeamBuilder`
2. React state updates in real-time
3. Validation checks (budget, slots)
4. Save to local storage on submit
5. Navigate back to start screen
6. Start screen reads from storage

### Game Start Flow

```
Game Setup → Event Bus → Phaser Scene → Render
```

1. User configures game in `GameSetup`
2. Settings saved to local storage
3. `game:start` event emitted via event bus
4. Phaser `RaceScene` receives event
5. Scene initializes with settings
6. Game renders vehicles and track

## File Organization

### `/src/components/`

React UI components with co-located CSS files.

**Naming Convention:**

- `ComponentName.tsx` - Component logic
- `ComponentName.css` - Component styles

### `/src/game/`

Phaser game code organized by scenes.

**Structure:**

- `main.ts` - Game configuration and initialization
- `scenes/` - Individual game scenes

### `/src/data/`

Static game data from rulebook.

**Files:**

- `vehicles.ts` - Vehicle types and stats
- `weapons.ts` - Weapon definitions
- `sponsors.ts` - Sponsor data

### `/src/`

Core utilities and types.

**Files:**

- `types.ts` - TypeScript type definitions
- `eventBus.ts` - Event bus singleton
- `storage.ts` - Local storage utilities

## Type System

### Core Types

```typescript
// Vehicle Type
interface VehicleType {
  name: string;
  weight: WeightClass;
  hull: number;
  handling: number;
  maxGear: number;
  crew: number;
  buildSlots: number;
  cost: number;
  specialRules?: string[];
}

// Vehicle Instance
interface Vehicle {
  id: string;
  name: string;
  type: VehicleType;
  weapons: WeaponMount[];
  upgrades: Upgrade[];
  perks: Perk[];
  totalCost: number;
  usedBuildSlots: number;
}

// Team
interface Team {
  id: string;
  name: string;
  sponsor: Sponsor | null;
  vehicles: Vehicle[];
  totalCans: number;
  canBudget: number;
}
```

### Event Types

```typescript
type EventBusEvents = {
  'team:created': Team;
  'team:updated': Team;
  'game:start': GameSettings;
  'game:end': { winner: string };
  'scene:change': { scene: string };
};
```

## Styling Architecture

### CSS Variables

All design tokens are defined as CSS variables in `index.css`:

```css
:root {
  /* Colors */
  --rust: #8B4513;
  --sand: #D2B48C;
  --blood-red: #8B0000;
  
  /* Typography */
  --font-display: 'Bebas Neue', sans-serif;
  --font-body: 'Rajdhani', sans-serif;
  
  /* Spacing */
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  
  /* Effects */
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.6);
  --glow-orange: 0 0 10px var(--warning-orange);
}
```

### Component Styles

Each component has its own CSS file with scoped class names:

```css
/* TeamBuilder.css */
.team-builder { /* Container */ }
.team-config { /* Configuration section */ }
.vehicles-grid { /* Vehicle list */ }
```

### Utility Classes

Common utilities defined in `index.css`:

```css
.flex { display: flex; }
.gap-md { gap: var(--spacing-md); }
.text-center { text-align: center; }
```

## Phaser Integration

### Game Initialization

```typescript
// GameCanvas.tsx
useEffect(() => {
  if (containerRef.current && !gameRef.current) {
    gameRef.current = initGame(containerRef.current);
  }
  
  return () => {
    if (gameRef.current) {
      gameRef.current.destroy(true);
    }
  };
}, []);
```

### Scene Lifecycle

```typescript
class RaceScene extends Phaser.Scene {
  create() {
    // Initialize scene
    this.setupScene();
    this.spawnVehicles();
  }
  
  update() {
    // Game loop
    this.updateVehicles();
  }
}
```

## Performance Considerations

### React Optimizations

- Minimal re-renders with proper state management
- No unnecessary component nesting
- Efficient list rendering with keys

### Phaser Optimizations

- Object pooling (planned)
- Sprite atlases (planned)
- Efficient collision detection (planned)

### Storage Optimizations

- Lazy loading of teams
- Minimal data serialization
- Efficient JSON parsing

## Security Considerations

### Local Storage

- No sensitive data stored
- Client-side only
- No authentication required

### Input Validation

- Form validation in React
- Budget and slot constraints enforced
- Type safety with TypeScript

## Testing Strategy (Planned)

### Unit Tests

- Storage utilities
- Event bus
- Data validation

### Integration Tests

- Team building flow
- Game setup flow
- React-Phaser communication

### E2E Tests

- Complete user journeys
- Cross-browser compatibility

## Future Architecture Improvements

### Planned Enhancements

1. **State Management**: Consider Zustand or Redux for complex state
2. **Asset Management**: Implement proper asset loading pipeline
3. **Multiplayer**: WebSocket integration for real-time play
4. **Backend**: Optional server for leaderboards and sharing
5. **Mobile**: Touch controls and responsive game canvas

### Scalability

- Modular scene architecture
- Plugin system for game mechanics
- Extensible data format for content

## Development Workflow

### Local Development

```bash
pnpm dev          # Start dev server
pnpm build        # Build for production
pnpm preview      # Preview production build
```

### Code Organization

- One component per file
- Co-located styles
- Shared utilities in `/src/`
- Game code separate from UI

### Best Practices

- TypeScript strict mode
- Consistent naming conventions
- Component composition over inheritance
- Pure functions where possible

---

This architecture provides a solid foundation for building a complex game with clean separation between UI and game logic while maintaining seamless integration.
