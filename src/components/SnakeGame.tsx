import { Dispatch, SetStateAction, useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

interface SnakeGameProps {
  score: number;
  setScore: Dispatch<SetStateAction<number>>;
  highScore: number;
  setHighScore: Dispatch<SetStateAction<number>>;
  onGameOver?: () => void;
}

export default function SnakeGame({ score, setScore, highScore, setHighScore, onGameOver }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<string>("RIGHT");
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameState, setGameState] = useState<"IDLE" | "PLAYING">("IDLE");
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const moveSnake = useCallback(() => {
    if (isGameOver || gameState !== "PLAYING") return;

    setSnake((prevSnake) => {
      const head = { ...prevSnake[0] };
      switch (direction) {
        case "UP": head.y -= 1; break;
        case "DOWN": head.y += 1; break;
        case "LEFT": head.x -= 1; break;
        case "RIGHT": head.x += 1; break;
      }

      // Check wall collision
      if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
        setIsGameOver(true);
        setGameState("IDLE");
        if (onGameOver) onGameOver();
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
        setIsGameOver(true);
        setGameState("IDLE");
        if (onGameOver) onGameOver();
        return prevSnake;
      }

      const newSnake = [head, ...prevSnake];

      // Check food collision
      if (head.x === food.x && head.y === food.y) {
        setScore((s) => s + 10);
        setSpeed((s) => Math.max(50, s - SPEED_INCREMENT));
        spawnFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, gameState, onGameOver, setScore]);

  const spawnFood = () => {
    const x = Math.floor(Math.random() * GRID_SIZE);
    const y = Math.floor(Math.random() * GRID_SIZE);
    setFood({ x, y });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp": if (direction !== "DOWN") setDirection("UP"); break;
        case "ArrowDown": if (direction !== "UP") setDirection("DOWN"); break;
        case "ArrowLeft": if (direction !== "RIGHT") setDirection("LEFT"); break;
        case "ArrowRight": if (direction !== "LEFT") setDirection("RIGHT"); break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameState === "PLAYING" && !isGameOver) {
      const interval = setInterval(moveSnake, speed);
      return () => clearInterval(interval);
    }
  }, [moveSnake, speed, gameState, isGameOver]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines for machine feeling
    ctx.strokeStyle = "rgba(0, 255, 255, 0.05)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath(); ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize); ctx.stroke();
    }

    // Draw snake segments - Cyan
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? "#00ffff" : "rgba(0, 255, 255, 0.4)";
      ctx.fillRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
      if (index === 0) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00ffff";
        ctx.strokeRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
        ctx.shadowBlur = 0;
      }
    });

    // Draw food - Magenta
    ctx.fillStyle = "#ff00ff";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff00ff";
    ctx.fillRect(food.x * cellSize + 2, food.y * cellSize + 2, cellSize - 4, cellSize - 4);
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const startGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setDirection("RIGHT");
    setScore(0);
    setIsGameOver(false);
    setGameState("PLAYING");
    setSpeed(INITIAL_SPEED);
  };

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  return (
    <div className="relative flex flex-col items-center">
      <div className="mb-4 flex gap-12 font-mono text-sm tracking-tighter text-neon-cyan opacity-80 uppercase">
        <div className="glitch-text" data-text={`SCORE: ${score}`}>SCORE: {score.toString().padStart(4, "0")}</div>
        <div className="glitch-text" data-text={`PEAK: ${highScore}`}>PEAK: {highScore.toString().padStart(4, "0")}</div>
      </div>

      <div className="relative overflow-hidden border-2 border-neon-cyan bg-bg-black jitter">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
        />

        <AnimatePresence>
          {gameState === "IDLE" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
            >
              {isGameOver && (
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="mb-8 text-center"
                >
                  <h2 className="font-pixel text-4xl font-bold text-neon-magenta tracking-tight uppercase mb-2 glitch-text" data-text="CORE_COLLAPSE">CORE_COLLAPSE</h2>
                  <p className="font-mono text-[10px] text-neon-cyan uppercase tracking-[0.4em] opacity-40">MEMORY_LEAK_DETECTED</p>
                </motion.div>
              )}
              <motion.button
                whileHover={{ scale: 1.05, skewX: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={startGame}
                className="group relative px-12 py-5 font-pixel text-xs font-bold text-neon-cyan border-2 border-neon-cyan uppercase tracking-widest hover:bg-neon-cyan hover:text-black transition-all bg-transparent"
              >
                {isGameOver ? "HOT_RELOAD" : "SYS_BOOT"}
              </motion.button>
              <div className="mt-8 text-[9px] text-muted-gray font-mono tracking-[0.5em] uppercase">LINK_ESTABLISHED</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
