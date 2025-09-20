import { useState } from "react";
import GameControls from "../GameControls";

export default function GameControlsExample() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const handleToggleSound = () => {
    console.log('Sound toggled');
    setSoundEnabled(!soundEnabled);
  };
  
  const handleReset = () => {
    console.log('Game reset');
  };

  return (
    <div className="w-full">
      <GameControls
        score={150}
        level={3}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReset={handleReset}
        correctAnswers={5}
        totalQuestions={7}
      />
    </div>
  );
}