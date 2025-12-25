# React UI Overlay for Phaser Game

## Architecture Overview

The game will use a **layered approach** where:

- **Phaser Canvas**: Bottom layer - handles all game rendering (vehicles, track, effects)
- **React UI Overlay**: Top layer - handles all HUD, menus, and UI elements

This approach provides:

- Clean separation of concerns
- React's declarative UI for complex interfaces
- Phaser's performance for game rendering
- Easy state synchronization via event bus

## Implementation Strategy

### Layer Structure

```
┌─────────────────────────────────────┐
│   React UI Overlay (z-index: 100)  │  ← HUD, Menus, Dialogs
│   - Transparent background          │
│   - Pointer events only on UI       │
├─────────────────────────────────────┤
│   Phaser Canvas (z-index: 1)       │  ← Game rendering
│   - Vehicles, track, effects        │
│   - Game physics and logic          │
└─────────────────────────────────────┘
```

### CSS Layout

```css
.game-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

.phaser-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.react-ui-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 100;
  pointer-events: none; /* Allow clicks to pass through */
}

.react-ui-overlay > * {
  pointer-events: auto; /* Re-enable for actual UI elements */
}
```

## React Components for Game UI

### 1. GameHUD Component

Displays real-time game information:

- Vehicle stats (hull, gear, hazards)
- Team status
- Turn indicator
- Scenario objectives

```tsx
interface GameHUDProps {
  currentVehicle: Vehicle;
  currentGear: number;
  hazardTokens: number;
  turnPhase: string;
}

function GameHUD({ currentVehicle, currentGear, hazardTokens, turnPhase }: GameHUDProps) {
  return (
    <div className="game-hud">
      <div className="hud-top-left">
        <VehicleStatus vehicle={currentVehicle} />
        <GearIndicator gear={currentGear} maxGear={currentVehicle.type.maxGear} />
      </div>
      
      <div className="hud-top-center">
        <TurnPhaseIndicator phase={turnPhase} />
      </div>
      
      <div className="hud-top-right">
        <HazardDisplay tokens={hazardTokens} />
      </div>
    </div>
  );
}
```

### 2. ActionMenu Component

Shows available actions during gameplay:

- Movement templates
- Weapon firing
- Special maneuvers
- Hazard management

```tsx
interface ActionMenuProps {
  availableActions: Action[];
  onActionSelect: (action: Action) => void;
}

function ActionMenu({ availableActions, onActionSelect }: ActionMenuProps) {
  return (
    <div className="action-menu">
      <h3>Available Actions</h3>
      {availableActions.map((action) => (
        <button
          key={action.id}
          onClick={() => onActionSelect(action)}
          className="action-button"
        >
          {action.name}
        </button>
      ))}
    </div>
  );
}
```

### 3. VehicleSelector Component

For selecting which vehicle to activate:

```tsx
interface VehicleSelectorProps {
  vehicles: Vehicle[];
  activeVehicleId: string | null;
  onVehicleSelect: (vehicleId: string) => void;
}

function VehicleSelector({ vehicles, activeVehicleId, onVehicleSelect }: VehicleSelectorProps) {
  return (
    <div className="vehicle-selector">
      {vehicles.map((vehicle) => (
        <div
          key={vehicle.id}
          className={`vehicle-card ${vehicle.id === activeVehicleId ? 'active' : ''}`}
          onClick={() => onVehicleSelect(vehicle.id)}
        >
          <h4>{vehicle.name}</h4>
          <div className="vehicle-stats">
            <span>Hull: {vehicle.type.hull}</span>
            <span>Gear: {vehicle.currentGear}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
```

### 4. GameMenu Component

Pause menu and game controls:

```tsx
function GameMenu({ isPaused, onResume, onQuit }: GameMenuProps) {
  if (!isPaused) return null;
  
  return (
    <div className="game-menu-overlay">
      <div className="game-menu">
        <h2>Paused</h2>
        <button onClick={onResume}>Resume</button>
        <button onClick={onQuit}>Quit to Menu</button>
      </div>
    </div>
  );
}
```

## Event Bus Communication

### Phaser → React (Game State Updates)

```typescript
// In Phaser scene
eventBus.emit('game:vehicle-moved', {
  vehicleId: 'vehicle-1',
  newPosition: { x: 100, y: 200 },
  newGear: 3,
});

eventBus.emit('game:damage-taken', {
  vehicleId: 'vehicle-1',
  damage: 2,
  remainingHull: 8,
});

eventBus.emit('game:turn-changed', {
  phase: 'activation',
  activeVehicleId: 'vehicle-2',
});
```

### React → Phaser (Player Actions)

```typescript
// In React component
const handleMoveAction = (template: MovementTemplate) => {
  eventBus.emit('player:move-vehicle', {
    vehicleId: activeVehicleId,
    template,
  });
};

const handleFireWeapon = (weaponIndex: number, targetId: string) => {
  eventBus.emit('player:fire-weapon', {
    vehicleId: activeVehicleId,
    weaponIndex,
    targetId,
  });
};
```

## Main Game Component Structure

```tsx
function GameCanvas() {
  const [gameState, setGameState] = useState<GameState>({
    currentPhase: 'setup',
    activeVehicleId: null,
    vehicles: [],
    isPaused: false,
  });

  useEffect(() => {
    // Initialize Phaser
    const game = initGame(canvasRef.current);

    // Listen for game state updates
    eventBus.on('game:state-update', (state) => {
      setGameState((prev) => ({ ...prev, ...state }));
    });

    return () => {
      game.destroy(true);
    };
  }, []);

  const handleAction = (action: Action) => {
    eventBus.emit('player:action', action);
  };

  return (
    <div className="game-container">
      {/* Phaser Canvas */}
      <div ref={canvasRef} className="phaser-canvas" />
      
      {/* React UI Overlay */}
      <div className="react-ui-overlay">
        <GameHUD
          currentVehicle={getCurrentVehicle(gameState)}
          currentGear={gameState.currentGear}
          hazardTokens={gameState.hazardTokens}
          turnPhase={gameState.currentPhase}
        />
        
        <ActionMenu
          availableActions={gameState.availableActions}
          onActionSelect={handleAction}
        />
        
        <VehicleSelector
          vehicles={gameState.vehicles}
          activeVehicleId={gameState.activeVehicleId}
          onVehicleSelect={(id) => eventBus.emit('player:select-vehicle', id)}
        />
        
        <GameMenu
          isPaused={gameState.isPaused}
          onResume={() => eventBus.emit('game:resume')}
          onQuit={() => navigate('/')}
        />
      </div>
    </div>
  );
}
```

## Styling Considerations

### Pointer Events

```css
/* Allow clicks to pass through overlay to Phaser */
.react-ui-overlay {
  pointer-events: none;
}

/* Re-enable for interactive elements */
.game-hud,
.action-menu,
.vehicle-selector,
.game-menu {
  pointer-events: auto;
}
```

### Positioning

```css
/* HUD elements positioned absolutely */
.hud-top-left {
  position: absolute;
  top: 20px;
  left: 20px;
}

.hud-top-right {
  position: absolute;
  top: 20px;
  right: 20px;
}

.action-menu {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
}
```

### Transparency and Backdrop

```css
.game-hud {
  background: rgba(26, 26, 26, 0.8);
  backdrop-filter: blur(4px);
  border: 2px solid var(--rust);
  padding: var(--spacing-md);
}
```

## State Management

### Game State Interface

```typescript
interface GameState {
  // Phase management
  currentPhase: 'setup' | 'gear' | 'activation' | 'cleanup';
  turnNumber: number;
  
  // Vehicle state
  vehicles: VehicleGameState[];
  activeVehicleId: string | null;
  
  // Current vehicle details
  currentGear: number;
  hazardTokens: number;
  availableActions: Action[];
  
  // UI state
  isPaused: boolean;
  showingMenu: boolean;
  selectedTarget: string | null;
}

interface VehicleGameState extends Vehicle {
  currentHull: number;
  currentGear: number;
  position: { x: number; y: number };
  rotation: number;
  hazardTokens: number;
  isActive: boolean;
  isDestroyed: boolean;
}
```

## Benefits of This Approach

### 1. **Separation of Concerns**

- Phaser handles game logic and rendering
- React handles UI and user interaction
- Clear boundaries between systems

### 2. **React's Strengths**

- Declarative UI updates
- Component reusability
- Easy state management
- Familiar development patterns

### 3. **Phaser's Strengths**

- High-performance rendering
- Built-in physics
- Sprite management
- Animation system

### 4. **Flexibility**

- Easy to add/modify UI elements
- Can show/hide UI based on game state
- Support for complex UI interactions
- Easy to style with CSS

### 5. **Debugging**

- React DevTools for UI debugging
- Phaser debug mode for game logic
- Clear event flow via event bus

## Implementation Checklist

- [ ] Update `GameCanvas.tsx` with overlay structure
- [ ] Create `GameHUD.tsx` component
- [ ] Create `ActionMenu.tsx` component
- [ ] Create `VehicleSelector.tsx` component
- [ ] Create `GameMenu.tsx` component
- [ ] Add game state management
- [ ] Implement event listeners for state updates
- [ ] Style overlay components with wasteland theme
- [ ] Add pointer-events CSS handling
- [ ] Test event bus communication
- [ ] Add responsive layout for different screen sizes

## Next Steps

When implementing game mechanics:

1. Start with basic movement in Phaser
2. Add React HUD to display vehicle state
3. Implement action menu for player input
4. Connect actions to Phaser via event bus
5. Gradually add more complex UI elements

This architecture will scale well as the game grows in complexity!
