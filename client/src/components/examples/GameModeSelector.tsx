import { useState } from "react";
import GameModeSelector from "../GameModeSelector";

export default function GameModeSelectorExample() {
  const [selectedMode, setSelectedMode] = useState<string>();

  const handleModeSelect = (modeId: string) => {
    console.log('Game mode selected:', modeId);
    setSelectedMode(modeId);
  };

  return (
    <div className="w-full max-w-4xl">
      <GameModeSelector
        selectedMode={selectedMode}
        onModeSelect={handleModeSelect}
      />
    </div>
  );
}