
"use client";
import React, { useEffect, useRef } from 'react';

const GregGamePage = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameStatusRef = useRef<HTMLDivElement>(null);
  const highScoresRef = useRef<HTMLDivElement>(null);
  const gameLoopId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const TILE_SIZE = 40;
    const BOARD_SIZE = 15;
    const PLAYER_SPEED = 4;
    const NAIL_SPEED = 6;
    const NAIL_INTERVAL = 1500; //ms
    const SHINGLE_INTERVAL = 1000; //ms

    let player = { x: BOARD_SIZE * TILE_SIZE / 2, y: BOARD_SIZE * TILE_SIZE - TILE_SIZE, width: 35, height: 35 };
    let nails: { x: number, y: number, width: number, height: number }[] = [];
    let shingles: { x: number, y: number, width: number, height: number }[] = [];
    let score = 0;
    let gameOver = false;
    let lastNailTime = 0;
    let lastShingleTime = 0;
    let keys: { [key: string]: boolean } = {};

    const playerImg = new Image();
    playerImg.src = 'https://placehold.co/35x35/3498db/FFFFFF?text=YOU';
    const nailImg = new Image();
    nailImg.src = 'https://placehold.co/10x20/c0392b/FFFFFF?text=N';
    const shingleImg = new Image();
    shingleImg.src = 'https://placehold.co/20x20/2ecc71/FFFFFF?text=S';

    function drawPlayer() {
      ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);
    }

    function drawNails() {
      nails.forEach(nail => {
        ctx.drawImage(nailImg, nail.x, nail.y, nail.width, nail.height);
      });
    }

    function drawShingles() {
      shingles.forEach(shingle => {
        ctx.drawImage(shingleImg, shingle.x, shingle.y, shingle.width, shingle.height);
      });
    }

    function drawScore() {
      ctx.fillStyle = 'white';
      ctx.font = '20px Arial';
      ctx.fillText('Shingles Laid: ' + score, 10, 30);
    }

    function update(timestamp: number) {
      if (gameOver) return;

      if (keys['ArrowLeft'] && player.x > 0) player.x -= PLAYER_SPEED;
      if (keys['ArrowRight'] && player.x < (BOARD_SIZE * TILE_SIZE) - player.width) player.x += PLAYER_SPEED;

      if (timestamp - lastNailTime > NAIL_INTERVAL) {
        nails.push({ x: Math.random() * (BOARD_SIZE * TILE_SIZE), y: -20, width: 10, height: 20 });
        lastNailTime = timestamp;
      }

      if (timestamp - lastShingleTime > SHINGLE_INTERVAL) {
        shingles.push({ x: Math.random() * (BOARD_SIZE * TILE_SIZE), y: -20, width: 20, height: 20 });
        lastShingleTime = timestamp;
      }

      nails.forEach(nail => (nail.y += NAIL_SPEED));
      shingles.forEach(shingle => (shingle.y += NAIL_SPEED / 2));
      nails = nails.filter(nail => nail.y < canvas!.height);
      shingles = shingles.filter(shingle => shingle.y < canvas!.height);

      shingles.forEach((shingle, index) => {
        if (player.x < shingle.x + shingle.width &&
          player.x + player.width > shingle.x &&
          player.y < shingle.y + shingle.height &&
          player.y + player.height > shingle.y) {
          shingles.splice(index, 1);
          score++;
        }
      });

      nails.forEach(nail => {
        if (player.x < nail.x + nail.width &&
          player.x + player.width > nail.x &&
          player.y < nail.y + nail.height &&
          player.y + player.height > nail.y) {
          endGame();
        }
      });
    }

    function draw() {
      ctx.clearRect(0, 0, canvas!.width, canvas!.height);
      ctx.fillStyle = '#2c3e50';
      ctx.fillRect(0, 0, canvas!.width, canvas!.height);
      drawPlayer();
      drawNails();
      drawShingles();
      drawScore();
    }

    function gameLoop(timestamp: number) {
      update(timestamp);
      draw();
      if (!gameOver) {
        gameLoopId.current = requestAnimationFrame(gameLoop);
      }
    }

    function endGame() {
        if (gameOver) return;
        gameOver = true;
        if(gameStatusRef.current) {
            gameStatusRef.current.innerHTML = `<h2>Game Over!</h2><p>Your Score: ${score}</p><p>You hit a nail! Better luck next time.</p>`;
        }

        const highScores = JSON.parse(localStorage.getItem('shingleSlayerScores') || '[]');
        const playerName = prompt('Game Over! Enter your name for the leaderboard:', 'Roofer');

        if (playerName) {
            highScores.push({ name: playerName, score });
            highScores.sort((a: any, b: any) => b.score - a.score);
            localStorage.setItem('shingleSlayerScores', JSON.stringify(highScores.slice(0, 10)));
        }
        displayHighScores();
    }

    function displayHighScores() {
        if (!highScoresRef.current) return;
        const highScores = JSON.parse(localStorage.getItem('shingleSlayerScores') || '[]');
        let scoresHTML = '<h3>Top 10 Shingle Slayers</h3><ol>';
        highScores.forEach((s: any) => {
            scoresHTML += `<li>${s.name}: ${s.score}</li>`;
        });
        scoresHTML += '</ol>';
        highScoresRef.current.innerHTML = scoresHTML;
    }

    function resetGame() {
        player = { x: BOARD_SIZE * TILE_SIZE / 2, y: BOARD_SIZE * TILE_SIZE - TILE_SIZE, width: 35, height: 35 };
        nails = [];
        shingles = [];
        score = 0;
        gameOver = false;
        lastNailTime = 0;
        lastShingleTime = 0;
        keys = {};
        if (gameStatusRef.current) gameStatusRef.current.innerHTML = '';
        if(gameLoopId.current) cancelAnimationFrame(gameLoopId.current);
        gameLoopId.current = requestAnimationFrame(gameLoop);
    }
    
    const newGameBtn = document.getElementById('newGameBtn');
    if(newGameBtn) newGameBtn.addEventListener('click', resetGame);
    
    const handleKeyDown = (e: KeyboardEvent) => (keys[e.key] = true);
    const handleKeyUp = (e: KeyboardEvent) => (keys[e.key] = false);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let allImages = [playerImg, nailImg, shingleImg];
    let loadedCount = 0;
    allImages.forEach(img => {
      img.onload = () => {
        loadedCount++;
        if (loadedCount === allImages.length) {
          gameLoopId.current = requestAnimationFrame(gameLoop);
        }
      };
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
