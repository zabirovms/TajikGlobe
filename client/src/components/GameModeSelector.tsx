import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Gamepad2, Trophy, Users } from "lucide-react";

interface GameMode {
  id: string;
  title: string;
  titleTajik: string;
  description: string;
  descriptionTajik: string;
  icon: React.ReactNode;
  difficulty: 'easy' | 'medium' | 'hard';
  difficultyTajik: string;
  color: string;
}

const gameModes: GameMode[] = [
  {
    id: "learn",
    title: "Learning Mode",
    titleTajik: "Реҷаи омӯзиш",
    description: "Explore continents at your own pace",
    descriptionTajik: "Қитъаҳоро бо суръати худатон омӯзед",
    icon: <BookOpen className="w-6 h-6" />,
    difficulty: "easy",
    difficultyTajik: "Осон",
    color: "bg-secondary"
  },
  {
    id: "quiz",
    title: "Quiz Mode", 
    titleTajik: "Реҷаи савол-ҷавоб",
    description: "Test your knowledge with questions",
    descriptionTajik: "Дониши худро бо саволҳо санҷед",
    icon: <Gamepad2 className="w-6 h-6" />,
    difficulty: "medium",
    difficultyTajik: "Миёна",
    color: "bg-primary"
  },
  {
    id: "challenge",
    title: "Challenge Mode",
    titleTajik: "Реҷаи мубориза",
    description: "Race against time",
    descriptionTajik: "Бо вақт мубориза баред",
    icon: <Trophy className="w-6 h-6" />,
    difficulty: "hard", 
    difficultyTajik: "Душвор",
    color: "bg-accent"
  },
  {
    id: "multiplayer",
    title: "Multiplayer",
    titleTajik: "Бозии ҷамъӣ",
    description: "Play with friends",
    descriptionTajik: "Бо дӯстон бозӣ кунед",
    icon: <Users className="w-6 h-6" />,
    difficulty: "medium",
    difficultyTajik: "Миёна", 
    color: "bg-destructive"
  }
];

interface GameModeSelectorProps {
  selectedMode?: string;
  onModeSelect: (modeId: string) => void;
}

export default function GameModeSelector({ selectedMode, onModeSelect }: GameModeSelectorProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-secondary';
      case 'medium': return 'text-primary';
      case 'hard': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2" data-testid="text-mode-title">
          Реҷаи бозиро интихоб кунед
        </h2>
        <p className="text-muted-foreground">
          Барои шурӯъи бозӣ реҷаи дилхоҳро интихоб кунед
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {gameModes.map((mode) => (
          <Card
            key={mode.id}
            className={`hover-elevate cursor-pointer transition-all duration-200 ${
              selectedMode === mode.id ? 'ring-2 ring-primary border-primary' : ''
            }`}
            onClick={() => onModeSelect(mode.id)}
            data-testid={`card-mode-${mode.id}`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${mode.color} text-white`}>
                    {mode.icon}
                  </div>
                  <div>
                    <CardTitle className="text-lg" data-testid={`text-mode-name-${mode.id}`}>
                      {mode.titleTajik}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">{mode.title}</p>
                  </div>
                </div>
                <Badge 
                  variant="outline" 
                  className={getDifficultyColor(mode.difficulty)}
                >
                  {mode.difficultyTajik}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-3">
                {mode.descriptionTajik}
              </p>
              <Button 
                variant={selectedMode === mode.id ? "default" : "outline"}
                size="sm" 
                className="w-full"
                data-testid={`button-select-${mode.id}`}
              >
                {selectedMode === mode.id ? "Интихоб шуд" : "Интихоб кардан"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}