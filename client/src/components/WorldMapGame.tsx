import { useState, useEffect } from "react";
import WorldMapSVG, { continents, type Continent } from "./WorldMapSVG";
import GameControls from "./GameControls";
import QuestionDisplay from "./QuestionDisplay";
import ContinentCard from "./ContinentCard";
import GameModeSelector from "./GameModeSelector";
import { useAudio } from "@/hooks/useAudio";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Play } from "lucide-react";

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  continentId: string;
}

//todo: remove mock functionality - replace with real question generation
const generateQuestions = (): Question[] => [
  {
    id: "1",
    question: "Кадом қитъа калонтарин дар ҷаҳон аст?",
    options: ["Африқо", "Осиё", "Аврупо", "Амрикои Шимолӣ"],
    correctAnswer: "Осиё",
    continentId: "asia"
  },
  {
    id: "2", 
    question: "Дар кадом қитъа мисоли пирамидаҳо ҷойгир аст?",
    options: ["Осиё", "Африқо", "Аврупо", "Австралия ва Уқёнусия"],
    correctAnswer: "Африқо",
    continentId: "africa"
  },
  {
    id: "3",
    question: "Кадом қитъа дар сарди шадидтарин ҷойгир аст?",
    options: ["Антарктида", "Аврупо", "Осиё", "Австралия ва Уқёнусия"],
    correctAnswer: "Антарктида", 
    continentId: "antarctica"
  },
  {
    id: "4",
    question: "Дар кадом қитъа амрикоӣҳо зиндагӣ мекунанд?",
    options: ["Амрикои Шимолӣ", "Африқо", "Осиё", "Аврупо"],
    correctAnswer: "Амрикои Шимолӣ",
    continentId: "north-america"
  },
  {
    id: "5",
    question: "Кадом қитъа ҳам давлат ва ҳам қитъа мебошад?",
    options: ["Африқо", "Австралия ва Уқёнусия", "Антарктида", "Аврупо"],
    correctAnswer: "Австралия ва Уқёнусия",
    continentId: "australia"
  }
];

export default function WorldMapGame() {
  const [gameMode, setGameMode] = useState<string>();
  const [selectedContinent, setSelectedContinent] = useState<string>();
  const [hoveredContinent, setHoveredContinent] = useState<string>();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string>();
  const [questions] = useState(generateQuestions());
  const [gameStarted, setGameStarted] = useState(false);
  
  const { playCorrectSound, playIncorrectSound, playClickSound } = useAudio();

  const handleContinentClick = (continentId: string) => {
    if (soundEnabled) playClickSound();
    setSelectedContinent(continentId === selectedContinent ? undefined : continentId);
    console.log('Continent selected:', continentId);
  };

  const handleModeSelect = (modeId: string) => {
    if (soundEnabled) playClickSound();
    setGameMode(modeId);
    console.log('Game mode selected:', modeId);
  };

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    
    const isCorrect = answer === questions[currentQuestion].correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 10);
      setCorrectAnswers(prev => prev + 1);
      if (soundEnabled) playCorrectSound();
    } else {
      if (soundEnabled) playIncorrectSound();
    }

    // Auto advance to next question after 2 seconds
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setShowResult(false);
        setSelectedAnswer(undefined);
      } else {
        // Game completed
        setLevel(prev => prev + 1);
        setCurrentQuestion(0);
        setShowResult(false);
        setSelectedAnswer(undefined);
      }
    }, 2000);
  };

  const handleReset = () => {
    if (soundEnabled) playClickSound();
    setCurrentQuestion(0);
    setScore(0);
    setLevel(1);
    setCorrectAnswers(0);
    setShowResult(false);
    setSelectedAnswer(undefined);
    setSelectedContinent(undefined);
    setGameStarted(false);
    console.log('Game reset');
  };

  const handleToggleSound = () => {
    setSoundEnabled(!soundEnabled);
    console.log('Sound toggled:', !soundEnabled);
  };

  const handleStartGame = () => {
    if (soundEnabled) playClickSound();
    setGameStarted(true);
  };

  const handleBackToMenu = () => {
    if (soundEnabled) playClickSound();
    setGameMode(undefined);
    setGameStarted(false);
    setCurrentQuestion(0);
    setShowResult(false);
    setSelectedAnswer(undefined);
  };

  const handleLearnMore = (continentId: string) => {
    if (soundEnabled) playClickSound();
    console.log('Learn more about:', continentId);
    // todo: remove mock functionality - implement real continent information display
    alert(`Дар бораи ${continents.find(c => c.id === continentId)?.nameTajik} маълумоти бештар...`);
  };

  // Learning mode - just explore the map
  if (gameMode === "learn" && gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={handleBackToMenu}
              className="gap-2"
              data-testid="button-back-menu"
            >
              <ArrowLeft className="w-4 h-4" />
              Ба меню баргашт
            </Button>
            <GameControls
              score={score}
              level={level}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              onReset={handleReset}
              correctAnswers={correctAnswers}
              totalQuestions={questions.length}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold mb-4 text-center">
                    Қитъаҳои ҷаҳонро омӯзед
                  </h2>
                  <WorldMapSVG
                    selectedContinent={selectedContinent}
                    onContinentClick={handleContinentClick}
                    hoveredContinent={hoveredContinent}
                    onContinentHover={setHoveredContinent}
                  />
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-lg">Қитъаҳо</h3>
              {continents.map(continent => (
                <ContinentCard
                  key={continent.id}
                  continent={continent}
                  isSelected={selectedContinent === continent.id}
                  onClick={() => handleContinentClick(continent.id)}
                  onLearnMore={() => handleLearnMore(continent.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz mode - answer questions
  if (gameMode === "quiz" && gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={handleBackToMenu}
              className="gap-2"
              data-testid="button-back-menu"
            >
              <ArrowLeft className="w-4 h-4" />
              Ба меню баргашт
            </Button>
            <GameControls
              score={score}
              level={level}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              onReset={handleReset}
              correctAnswers={correctAnswers}
              totalQuestions={questions.length}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex justify-center">
              <QuestionDisplay
                question={questions[currentQuestion].question}
                options={questions[currentQuestion].options}
                correctAnswer={questions[currentQuestion].correctAnswer}
                selectedAnswer={selectedAnswer}
                onAnswerSelect={handleAnswerSelect}
                showResult={showResult}
                questionNumber={currentQuestion + 1}
                totalQuestions={questions.length}
              />
            </div>

            <div>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-4 text-center">
                    Ҷавобро дар нақша пайдо кунед
                  </h3>
                  <WorldMapSVG
                    selectedContinent={selectedContinent}
                    onContinentClick={handleContinentClick}
                    hoveredContinent={hoveredContinent}
                    onContinentHover={setHoveredContinent}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Game mode selected but not started
  if (gameMode && !gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={handleBackToMenu}
              className="gap-2"
              data-testid="button-back-menu"
            >
              <ArrowLeft className="w-4 h-4" />
              Ба меню баргашт
            </Button>
            <GameControls
              score={score}
              level={level}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              onReset={handleReset}
              correctAnswers={correctAnswers}
              totalQuestions={questions.length}
            />
          </div>

          <Card>
            <CardContent className="p-8 text-center space-y-6">
              <h2 className="text-2xl font-bold">
                {gameMode === "learn" && "Реҷаи омӯзиш"}
                {gameMode === "quiz" && "Реҷаи савол-ҷавоб"}
                {gameMode === "challenge" && "Реҷаи мубориза"}
                {gameMode === "multiplayer" && "Бозии ҷамъӣ"}
              </h2>
              <p className="text-muted-foreground">
                {gameMode === "learn" && "Қитъаҳоро бо суръати худатон омӯзед ва дар бораи онҳо маълумот гиред"}
                {gameMode === "quiz" && "Дониши худро дар бораи қитъаҳои ҷаҳон бо саволҳо санҷед"}
                {gameMode === "challenge" && "Бо вақт мубориза баред ва ҳадди аксар холҳо кӯшиш кунед"}
                {gameMode === "multiplayer" && "Бо дӯстони худ рақобат кунед ва бинед кӣ беҳтар медонад"}
              </p>
              
              {(gameMode === "challenge" || gameMode === "multiplayer") && (
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Ин режим то ҳол омода нест. Лутфан дигар режимҳоро интихоб кунед.
                  </p>
                </div>
              )}

              {(gameMode === "learn" || gameMode === "quiz") && (
                <Button 
                  size="lg" 
                  onClick={handleStartGame}
                  className="gap-2"
                  data-testid="button-start-game"
                >
                  <Play className="w-5 h-5" />
                  Бозиро шурӯъ кунед
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Main menu - mode selection
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-primary" data-testid="text-game-title">
            🌍 Нақшаи Ҷаҳон
          </h1>
          <p className="text-xl text-muted-foreground">
            Бозии омӯзишии интерактивӣ барои кӯдакон
          </p>
          <div className="flex justify-center">
            <GameControls
              score={score}
              level={level}
              soundEnabled={soundEnabled}
              onToggleSound={handleToggleSound}
              onReset={handleReset}
              correctAnswers={correctAnswers}
              totalQuestions={questions.length}
            />
          </div>
        </div>

        {/* Mode Selection */}
        <GameModeSelector
          selectedMode={gameMode}
          onModeSelect={handleModeSelect}
        />

        {/* Preview Map */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-bold mb-4 text-center">
              Нақшаи Ҷаҳон
            </h3>
            <WorldMapSVG
              selectedContinent={selectedContinent}
              onContinentClick={handleContinentClick}
              hoveredContinent={hoveredContinent}
              onContinentHover={setHoveredContinent}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}