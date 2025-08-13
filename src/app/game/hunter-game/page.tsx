
"use client"
import React, { useEffect, useRef } from 'react';

const HunterGamePage = () => {
  const gameBoardRef = useRef<HTMLDivElement>(null);
  const leakCounterRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<HTMLSpanElement>(null);
  const gameStatusRef = useRef<HTMLDivElement>(null);
  const highScoresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gameBoard = gameBoardRef.current;
    const leakCounterEl = leakCounterRef.current;
    const timerEl = timerRef.current;
    const gameStatusEl = gameStatusRef.current;
    const highScoresEl = highScoresRef.current;

    if (!gameBoard || !leakCounterEl || !timerEl || !gameStatusEl || !highScoresEl) return;

    const BOARD_SIZE = 10;
    const LEAK_COUNT = 10;

    let board: any[][] = [];
    let gameState = 'playing';
    let revealedCount = 0;
    let flaggedCount = 0;
    let startTime: number | null = null;
    let timerInterval: NodeJS.Timeout | null = null;

    const roofingTerms = ['🔨', '🪜', '📐', '⚒️', '🔧', '📏', '🧰', '🎯', '⭐', '🏆', '💎', '🎪', '🌟', '🔷', '🔶', '🏅'];

    function initGame() {
      gameState = 'playing';
      revealedCount = 0;
      flaggedCount = 0;
      startTime = null;

      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }

      timerEl.textContent = '000';
      gameStatusEl.textContent = '';
      leakCounterEl.textContent = String(LEAK_COUNT);

      board = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null).map(() => ({
        isLeak: false,
        isRevealed: false,
        isFlagged: false,
        neighborLeaks: 0,
        content: roofingTerms[Math.floor(Math.random() * roofingTerms.length)]
      })));

      let leaksPlaced = 0;
      while (leaksPlaced < LEAK_COUNT) {
        const row = Math.floor(Math.random() * BOARD_SIZE);
        const col = Math.floor(Math.random() * BOARD_SIZE);
        if (!board[row][col].isLeak) {
          board[row][col].isLeak = true;
          leaksPlaced++;
        }
      }

      for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
          if (!board[i][j].isLeak) {
            board[i][j].neighborLeaks = countNeighborLeaks(i, j);
          }
        }
      }
      renderBoard();
      displayHighScores();
    }

    function countNeighborLeaks(row: number, col: number) {
      let count = 0;
      for (let i = row - 1; i <= row + 1; i++) {
        for (let j = col - 1; j <= col + 1; j++) {
          if (i >= 0 && i < BOARD_SIZE && j >= 0 && j < BOARD_SIZE) {
            if (board[i][j].isLeak) count++;
          }
        }
      }
      return count;
    }

    function renderBoard() {
      gameBoard.innerHTML = '';
      gameBoard.style.gridTemplateColumns = `repeat(${BOARD_SIZE}, 1fr)`;

      for (let i = 0; i < BOARD_SIZE; i++) {
        for (let j = 0; j < BOARD_SIZE; j++) {
          const cell = document.createElement('div');
          cell.className = 'cell';
          cell.dataset.row = String(i);
          cell.dataset.col = String(j);
          const cellData = board[i][j];

          if (cellData.isFlagged) {
            cell.classList.add('flagged');
            cell.textContent = '🚩';
          } else if (cellData.isRevealed) {
            cell.classList.add('revealed');
            if (cellData.isLeak) {
              cell.classList.add('leak');
              cell.textContent = '💧';
            } else if (cellData.neighborLeaks > 0) {
              cell.classList.add(`number-${cellData.neighborLeaks}`);
              cell.textContent = String(cellData.neighborLeaks);
            } else {
              cell.textContent = cellData.content;
            }
          }

          cell.addEventListener('click', handleCellClick);
          cell.addEventListener('contextmenu', handleRightClick);
          gameBoard.appendChild(cell);
        }
      }
    }

    function handleCellClick(e: MouseEvent) {
      if (gameState !== 'playing') return;
      const target = e.target as HTMLDivElement;
      const row = parseInt(target.dataset.row!);
      const col = parseInt(target.dataset.col!);
      const cellData = board[row][col];
      if (cellData.isFlagged || cellData.isRevealed) return;

      if (!startTime) {
        startTime = Date.now();
        startTimer();
      }
      if (cellData.isLeak) {
        revealAllLeaks();
        gameState = 'lost';
        gameStatusEl.textContent = '💧 OH NO! You hit a roof leak! Job failed! 💧';
        gameStatusEl.className = 'game-status lose';
        if (timerInterval) clearInterval(timerInterval);
      } else {
        revealCell(row, col);
        checkWin();
      }
    }

    function handleRightClick(e: MouseEvent) {
      e.preventDefault();
      if (gameState !== 'playing') return;
      const target = e.target as HTMLDivElement;
      const row = parseInt(target.dataset.row!);
      const col = parseInt(target.dataset.col!);
      const cellData = board[row][col];
      if (cellData.isRevealed) return;
      cellData.isFlagged = !cellData.isFlagged;
      flaggedCount += cellData.isFlagged ? 1 : -1;
      leakCounterEl.textContent = String(LEAK_COUNT - flaggedCount);
      renderBoard();
    }

    function revealCell(row: number, col: number) {
      if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return;
      const cellData = board[row][col];
      if (cellData.isRevealed || cellData.isFlagged) return;

      cellData.isRevealed = true;
      revealedCount++;
      if (cellData.neighborLeaks === 0 && !cellData.isLeak) {
        for (let i = row - 1; i <= row + 1; i++) {
          for (let j = col - 1; j <= col + 1; j++) {
            if (i !== row || j !== col) {
              revealCell(i, j);
            }
          }
        }
      }
      renderBoard();
    }

    function revealAllLeaks() {
      board.forEach(row => row.forEach(cell => {
        if (cell.isLeak) cell.isRevealed = true;
      }));
      renderBoard();
    }

    function checkWin() {
        const totalSafeCells = BOARD_SIZE * BOARD_SIZE - LEAK_COUNT;
        if (revealedCount === totalSafeCells) {
            gameState = 'won';
            gameStatusEl.textContent = '🎉 EXCELLENT WORK! Roof inspection complete! 🎉';
            gameStatusEl.className = 'game-status win';
            if (timerInterval) clearInterval(timerInterval);
            const finalTime = Math.floor((Date.now() - (startTime || 0)) / 1000);
            
            setTimeout(() => {
                const playerName = prompt(`You won in ${finalTime} seconds! Enter your name for the leaderboard:`, "Hunter");
                if (playerName) {
                    addHighScore(playerName, finalTime);
                }
            }, 100);
        }
    }

    function addHighScore(name: string, time: number) {
        const highScores = JSON.parse(localStorage.getItem('roofSweepScores') || '[]');
        highScores.push({ name, time });
        highScores.sort((a: any, b: any) => a.time - b.time);
        localStorage.setItem('roofSweepScores', JSON.stringify(highScores.slice(0, 10)));
        displayHighScores();
    }
    
    function displayHighScores() {
        const highScores = JSON.parse(localStorage.getItem('roofSweepScores') || '[]');
        highScoresEl.innerHTML = '<h3>🏆 High Scores (Fastest Times)</h3>';
        if (highScores.length === 0) {
            highScoresEl.innerHTML += '<p>No scores yet. Be the first!</p>';
        } else {
            const ol = document.createElement('ol');
            highScores.forEach((score: any) => {
                const li = document.createElement('li');
                li.textContent = `${score.name} - ${score.time} seconds`;
                ol.appendChild(li);
            });
            highScoresEl.appendChild(ol);
        }
    }

    function startTimer() {
      if (timerInterval) clearInterval(timerInterval);
      timerInterval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - (startTime || 0)) / 1000);
        timerEl.textContent = elapsed.toString().padStart(3, '0');
      }, 1000);
    }
    
    document.getElementById('newGameBtn')?.addEventListener('click', initGame);

    initGame();

    return () => {
        if(timerInterval) clearInterval(timerInterval);
        document.getElementById('newGameBtn')?.removeEventListener('click', initGame);
    }

  }, []);

  return (
    <>
      <style>{`
        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #2c3e50, #4a6741);
            color: white;
            margin: 0;
            padding: 20px;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        .game-container { text-align: center; }
        .game-header h1 { margin: 0; color: #e74c3c; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); font-size: 2.5em; }
        .game-controls { display: flex; gap: 20px; align-items: center; margin-bottom: 20px; background: rgba(0,0,0,0.3); padding: 15px; border-radius: 10px; flex-wrap: wrap; justify-content: center; }
        .counter { font-size: 1.5em; font-weight: bold; color: #f39c12; }
        #newGameBtn { background: #e74c3c; color: white; border: none; padding: 12px 24px; border-radius: 8px; font-size: 1.1em; cursor: pointer; }
        .game-board { display: grid; gap: 2px; background: #34495e; padding: 10px; border-radius: 12px; }
        .cell { width: 40px; height: 40px; background: #95a5a6; border: 3px outset #bdc3c7; display: flex; align-items: center; justify-content: center; cursor: pointer; font-weight: bold; font-size: 14px; user-select: none; }
        .cell.revealed { background: #ecf0f1; border: 2px inset #bdc3c7; color: #2c3e50; }
        .cell.flagged { background: #f39c12; }
        .cell.leak { background: #e74c3c !important; }
        .cell.number-1 { color: #3498db; } .cell.number-2 { color: #27ae60; } .cell.number-3 { color: #e74c3c; } .cell.number-4 { color: #8e44ad; }
        .game-status { margin-top: 20px; font-size: 1.3em; font-weight: bold; }
        .win { color: #27ae60; } .lose { color: #e74c3c; }
        .legend, .high-scores { margin-top: 20px; background: rgba(0,0,0,0.3); padding: 15px; border-radius: 10px; max-width: 600px; text-align: left; }
        .legend h3, .high-scores h3 { margin-top: 0; color: #f39c12; text-align: center;}
        .high-scores ol { padding-left: 20px; }
        @media (max-width: 600px) { .cell { width: 30px; height: 30px; font-size: 12px; } }
      `}</style>
      <div className="game-container">
        <div className="game-header">
          <h1>🏠 ROOF SWEEP 🔨</h1>
          <p>Find all the roofing materials while avoiding dangerous roof leaks!</p>
        </div>
        <div className="game-controls">
          <div className="control-group">
            <span>💧 Leaks Left</span>
            <span className="counter" ref={leakCounterRef}>10</span>
          </div>
          <button id="newGameBtn">New Roof Job</button>
          <div className="control-group">
            <span>⏱️ Time</span>
            <span className="counter" ref={timerRef}>000</span>
          </div>
        </div>
        <div className="game-board" ref={gameBoardRef}></div>
        <div className="game-status" ref={gameStatusRef}></div>
        <div className="legend">
          <h3>Roofing Guide:</h3>
          <p><strong>Left Click:</strong> Inspect area • <strong>Right Click:</strong> Mark potential leak with 🚩</p>
        </div>
        <div className="high-scores" ref={highScoresRef}></div>
      </div>
    </>
  );
};

export default HunterGamePage;
