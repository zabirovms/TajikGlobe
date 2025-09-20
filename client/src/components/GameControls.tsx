import { Volume2, VolumeX, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GameControlsProps {
  score: number;
  level: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReset: () => void;
  correctAnswers: number;
  totalQuestions: number;
}

export default function GameControls({
  score,
  level,
  soundEnabled,
  onToggleSound,
  onReset,
  correctAnswers,
  totalQuestions
}: GameControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-card rounded-xl border">
      {/* Score and Progress */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-accent" />
          <div className="text-lg font-bold" data-testid="text-score">
            {score} балл
          </div>
        </div>
        
        <Badge variant="secondary" className="text-base px-3 py-1" data-testid="badge-level">
          Дараҷа {level}
        </Badge>
        
        <div className="text-sm text-muted-foreground" data-testid="text-progress">
          {correctAnswers}/{totalQuestions} дуруст
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onToggleSound}
          data-testid="button-sound-toggle"
          title={soundEnabled ? "Садоҳоро хомӯш кардан" : "Садоҳоро фаъол кардан"}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          data-testid="button-reset"
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Аз нав
        </Button>
      </div>
    </div>
  );
}