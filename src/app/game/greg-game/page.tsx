
"use client";
import React, { useEffect, useRef } from 'react';

const GregGamePage = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameStatusRef = useRef<HTMLDivElement>(null);
  const highScoresRef = useRef<HTMLDivElement>(null);
  const gameLoopId = useRef<number | null>(null);
  
  // Game state and assets can be managed with refs to avoid re-renders on every change
  const playerRef = useRef({ x: 0, y: 0, width: 35, height: 35 });
  const nailsRef = useRef<{ x: number, y: number, width: number, height: number }[]>([]);
  const shinglesRef = useRef<{ x: number, y: number, width: number, height: number }[]>([]);
  const scoreRef = useRef(0);
  const gameOverRef = useRef(false);
  const lastNailTimeRef = useRef(0);
  const lastShingleTimeRef = useRef(0);
  const keysRef = useRef<{ [key: string]: boolean }>({});
  
  const playerImg = useRef(new Image());
  const nailImg = useRef(new Image());
  const shingleImg = useRef(new Image());

  const TILE_SIZE = 40;
  const BOARD_SIZE = 15;
  const PLAYER_SPEED = 4;
  const NAIL_SPEED = 6;
  const NAIL_INTERVAL = 1500; //ms
  const SHINGLE_INTERVAL = 1000; //ms

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    playerImg.current.src = 'https://placehold.co/35x35/3498db/FFFFFF?text=YOU';
    nailImg.current.src = 'https://placehold.co/10x20/c0392b/FFFFFF?text=N';
    shingleImg.current.src = 'https://placehold.co/20x20/2ecc71/FFFFFF?text=S';

    const drawPlayer = (c: CanvasRenderingContext2D) => {
        const player = playerRef.current;
        c.drawImage(playerImg.current, player.x, player.y, player.width, player.height);
    };

    const drawNails = (c: CanvasRenderingContext2D) => {
        nailsRef.current.forEach(nail => {
            c.drawImage(nailImg.current, nail.x, nail.y, nail.width, nail.height);
        });
    };

    const drawShingles = (c: CanvasRenderingContext2D) => {
        shinglesRef.current.forEach(shingle => {
            c.drawImage(shingleImg.current, shingle.x, shingle.y, shingle.width, shingle.height);
        });
    };

    const drawScore = (c: CanvasRenderingContext2D) => {
        c.fillStyle = 'white';
        c.font = '20px Arial';
        c.fillText('Shingles Laid: ' + scoreRef.current, 10, 30);
    };

    const displayHighScores = () => {
        if (!highScoresRef.current) return;
        try {
            const highScores = JSON.parse(localStorage.getItem('shingleSlayerScores') || '[]');
            let scoresHTML = '<h3>Top 10 Shingle Slayers</h3><ol>';
            highScores.forEach((s: any) => {
                scoresHTML += `<li>${s.name}: ${s.score}</li>`;
            });
            scoresHTML += '</ol>';
            highScoresRef.current.innerHTML = scoresHTML;
        } catch (e) {
            console.error("Failed to parse high scores from localStorage", e);
            highScoresRef.current.innerHTML = '<h3>Top 10 Shingle Slayers</h3><p>Could not load scores.</p>';
        }
    };
    
    const endGame = () => {
        if (gameOverRef.current) return;
        gameOverRef.current = true;
        if (gameStatusRef.current) {
            gameStatusRef.current.innerHTML = `<h2>Game Over!</h2><p>Your Score: ${scoreRef.current}</p><p>You hit a nail! Better luck next time.</p>`;
        }

        const highScores = JSON.parse(localStorage.getItem('shingleSlayerScores') || '[]');
        const playerName = prompt('Game Over! Enter your name for the leaderboard:', 'Roofer');

        if (playerName) {
            highScores.push({ name: playerName, score: scoreRef.current });
            highScores.sort((a: any, b: any) => b.score - a.score);
            localStorage.setItem('shingleSlayerScores', JSON.stringify(highScores.slice(0, 10)));
        }
        displayHighScores();
    };


    function update(timestamp: number) {
      if (gameOverRef.current || !canvas) return;

      const keys = keysRef.current;
      const player = playerRef.current;
      if (keys['ArrowLeft'] && player.x > 0) player.x -= PLAYER_SPEED;
      if (keys['ArrowRight'] && player.x < (BOARD_SIZE * TILE_SIZE) - player.width) player.x += PLAYER_SPEED;

      if (timestamp - lastNailTimeRef.current > NAIL_INTERVAL) {
        nailsRef.current.push({ x: Math.random() * (BOARD_SIZE * TILE_SIZE), y: -20, width: 10, height: 20 });
        lastNailTimeRef.current = timestamp;
      }

      if (timestamp - lastShingleTimeRef.current > SHINGLE_INTERVAL) {
        shinglesRef.current.push({ x: Math.random() * (BOARD_SIZE * TILE_SIZE), y: -20, width: 20, height: 20 });
        lastShingleTimeRef.current = timestamp;
      }

      nailsRef.current.forEach(nail => (nail.y += NAIL_SPEED));
      shinglesRef.current.forEach(shingle => (shingle.y += NAIL_SPEED / 2));
      nailsRef.current = nailsRef.current.filter(nail => nail.y < canvas.height);
      shinglesRef.current = shinglesRef.current.filter(shingle => shingle.y < canvas.height);

      shinglesRef.current.forEach((shingle, index) => {
        if (player.x < shingle.x + shingle.width &&
          player.x + player.width > shingle.x &&
          player.y < shingle.y + shingle.height &&
          player.y + player.height > shingle.y) {
          shinglesRef.current.splice(index, 1);
          scoreRef.current++;
        }
      });

      nailsRef.current.forEach(nail => {
        if (player.x < nail.x + nail.width &&
          player.x + player.width > nail.x &&
          player.y < nail.y + nail.height &&
          player.y + player.height > nail.y) {
          endGame();
        }
      });
    }

    function draw() {
      const c = canvasRef.current?.getContext('2d');
      if (!c || !canvas) return;
      
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.fillStyle = '#2c3e50';
      c.fillRect(0, 0, canvas.width, canvas.height);
      drawPlayer(c);
      drawNails(c);
      drawShingles(c);
      drawScore(c);
    }

    function gameLoop(timestamp: number) {
      update(timestamp);
      draw();
      if (!gameOverRef.current) {
        gameLoopId.current = requestAnimationFrame(gameLoop);
      }
    }

    const resetGame = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        playerRef.current = { x: BOARD_SIZE * TILE_SIZE / 2, y: BOARD_SIZE * TILE_SIZE - TILE_SIZE, width: 35, height: 35 };
        nailsRef.current = [];
        shinglesRef.current = [];
        scoreRef.current = 0;
        gameOverRef.current = false;
        lastNailTimeRef.current = 0;
        lastShingleTimeRef.current = 0;
        keysRef.current = {};
        if (gameStatusRef.current) gameStatusRef.current.innerHTML = '';
        if(gameLoopId.current) cancelAnimationFrame(gameLoopId.current);
        gameLoopId.current = requestAnimationFrame(gameLoop);
    }
    
    const newGameBtn = document.getElementById('newGameBtn');
    if(newGameBtn) newGameBtn.addEventListener('click', resetGame);
    
    const handleKeyDown = (e: KeyboardEvent) => (keysRef.current[e.key] = true);
    const handleKeyUp = (e: KeyboardEvent) => (keysRef.current[e.key] = false);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let allImages = [playerImg.current, nailImg.current, shingleImg.current];
    let loadedCount = 0;
    const startGameOnLoad = () => {
        loadedCount++;
        if (loadedCount === allImages.length) {
            resetGame();
        }
    };
    allImages.forEach(img => {
      if(img.complete) {
          startGameOnLoad();
      } else {
          img.onload = startGameOnLoad;
      }
    });

    displayHighScores();
     
     return () => {
        if(newGameBtn) newGameBtn.removeEventListener('click', resetGame);
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('keyup', handleKeyUp);
        if(gameLoopId.current) cancelAnimationFrame(gameLoopId.current);
     }
  }, []);

  return (
    <>
      <style>{`
        body { font-family: 'Arial', sans-serif; background: #34495e; color: white; text-align: center; }
        #game-container { display: inline-block; background: #2c3e50; padding: 20px; border-radius: 10px; box-shadow: 0 0 15px rgba(0,0,0,0.5); }
        #game-canvas { background: #34495e; border: 2px solid #ecf0f1; }
        .controls { margin-top: 15px; }
        #newGameBtn { background: #e74c3c; color: white; border: none; padding: 10px 20px; font-size: 1em; border-radius: 5px; cursor: pointer; }
        #newGameBtn:hover { background: #c0392b; }
        #game-status { margin-top: 20px; }
        #high-scores h3 { color: #f1c40f; }
        #high-scores ol { list-style: none; padding: 0; }
        #high-scores li { background: #34495e; margin: 5px; padding: 8px; border-radius: 5px; }
      `}</style>
      <div id="game-container">
        <h1>Shingle Slayer</h1>
        <p>Use the arrow keys to dodge the nails and collect the shingles!</p>
        <canvas ref={canvasRef} id="game-canvas" width="600" height="600"></canvas>
        <div className="controls">
          <button id="newGameBtn">New Game</button>
        </div>
        <div ref={gameStatusRef} id="game-status"></div>
        <div ref={highScoresRef} id="high-scores"></div>
      </div>
    </>
  );
};

export default GregGamePage;
