import { Routes, Route } from "react-router-dom";
import StartScreen from "./components/StartScreen";
import TeamBuilder from "./components/TeamBuilder";
import GameSetup from "./components/GameSetup";
import GameCanvas from "./components/GameCanvas";

function App() {
  return (
    <Routes>
      <Route path="/" element={<StartScreen />} />
      <Route path="/team-builder" element={<TeamBuilder />} />
      <Route path="/team-builder/:teamId" element={<TeamBuilder />} />
      <Route path="/game-setup" element={<GameSetup />} />
      <Route path="/game" element={<GameCanvas />} />
    </Routes>
  );
}

export default App;
