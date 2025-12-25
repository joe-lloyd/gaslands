import type { Action } from "../../types";
import "../game-ui/GameUI.css";

interface ActionMenuProps {
  actions: Action[];
  onActionSelect: (action: Action) => void;
}

function ActionMenu({ actions, onActionSelect }: ActionMenuProps) {
  if (actions.length === 0) {
    return null;
  }

  return (
    <div className="hud-panel action-menu">
      <h3>Available Actions</h3>
      <div className="action-buttons">
        {actions.map((action) => (
          <button
            key={action.id}
            className="action-button"
            onClick={() => onActionSelect(action)}
            disabled={!action.available}
          >
            <div>{action.name}</div>
            {action.description && (
              <div className="action-description">{action.description}</div>
            )}
            {action.cost !== undefined && action.cost > 0 && (
              <div className="action-description">
                Cost: {action.cost} hazard
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ActionMenu;
