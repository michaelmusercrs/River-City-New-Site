
"use client"
import React, { useEffect, useRef, useState, useCallback } from 'react';

const HunterGameClient = () => {
  const gameBoardRef = useRef<HTMLDivElement>(null);
  const highScoresRef = useRef<HTMLDivElement>(null);
  
  const BOARD_SIZE = 10;
  const LEAK_COUNT = 10;
  const roofingTerms = ['🔨', '🪜', '📐', '⚒️', '🔧', '📏', '🧰', '🎯', '⭐', '🏆', '💎', '🎪', '🌟', '🔷', '🔶', '🏅'];

  const [board, setBoard] = useState<any[][]>([]);
  const [gameState, setGameState] = useState('playing');
  const [leaksLeft, setLeaksLeft] = useState(LEAK_COUNT);
  const [timer, setTimer] = useState('000');
  const [gameStatus, setGameStatus] = useState('');
  const [highScores, setHighScores] = useState<{name: string, time: number}[]>([]);
  
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const revealedCountRef = useRef(0);

  const displayHighScores = useCallback(() => {
    const scores = JSON.parse(localStorage.getItem('roofSweepScores') || '[]');
    setHighScores(scores);
  }, []);

  const initGame = useCallback(() => {
    setGameState('playing');
    revealedCountRef.current = 0;
    setLeaksLeft(LEAK_COUNT);
    startTimeRef.current = null;
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = null;
    setTimer('000');
    setGameStatus('');

    const newBoard = Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null).map(() => ({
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
      if (!newBoard[row][col].isLeak) {
        newBoard[row][col].isLeak = true;
        leaksPlaced++;
      }
    }

    for (let i = 0; i < BOARD_SIZE; i++) {
      for (let j = 0; j < BOARD_SIZE; j++) {
        if (!newBoard[i][j].isLeak) {
          let count = 0;
          for (let ni = i - 1; ni <= i + 1; ni++) {
            for (let nj = j - 1; nj <= j + 1; nj++) {
              if (ni >= 0 && ni < BOARD_SIZE && nj >= 0 && nj < BOARD_SIZE && newBoard[ni][nj].isLeak) {
                count++;
              }
            }
          }
          newBoard[i][j].neighborLeaks = count;
        }
      }
    }
    setBoard(newBoard);
    displayHighScores();
  }, [displayHighScores]);

  useEffect(() => {
    initGame();
    const newGameButton = document.getElementById('newGameBtn');
    newGameButton?.addEventListener('click', initGame);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      newGameButton?.removeEventListener('click', initGame);
    };
  }, [initGame]);

  const addHighScore = useCallback((name: string, time: number) => {
    const scores = JSON.parse(localStorage.getItem('roofSweepScores') || '[]');
    scores.push({ name, time });
    scores.sort((a: any, b: any) => a.time - b.time);
    localStorage.setItem('roofSweepScores', JSON.stringify(scores.slice(0, 10)));
    displayHighScores();
  }, [displayHighScores]);

  const checkWin = useCallback((newRevealedCount: number) => {
    const totalSafeCells = BOARD_SIZE * BOARD_SIZE - LEAK_COUNT;
    if (newRevealedCount === totalSafeCells) {
      setGameState('won');
      setGameStatus('🎉 EXCELLENT WORK! Roof inspection complete! 🎉');
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      const finalTime = Math.floor((Date.now() - (startTimeRef.current || 0)) / 1000);
      
      setTimeout(() => {
        const playerName = prompt(`You won in ${finalTime} seconds! Enter your name for the leaderboard:`, "Hunter");
        if (playerName) {
          addHighScore(playerName, finalTime);
        }
      }, 100);
    }
  }, [addHighScore]);

  const revealCell = useCallback((row: number, col: number, currentBoard: any[][]) => {
      if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE) return currentBoard;
      const cellData = currentBoard[row][col];
      if (cellData.isRevealed || cellData.isFlagged) return currentBoard;

      let newRevealedCount = revealedCountRef.current;
      const updatedBoard = JSON.parse(JSON.stringify(currentBoard));

      const reveal = (r: number, c: number) => {
          if (r < 0 || r >= BOARD_SIZE || c < 0 || c >= BOARD_SIZE) return;
          const cell = updatedBoard[r][c];
          if (cell.isRevealed || cell.isFlagged) return;
          
          cell.isRevealed = true;
          newRevealedCount++;
          if (cell.neighborLeaks === 0 && !cell.isLeak) {
              for (let i = r - 1; i <= r + 1; i++) {
                  for (let j = c - 1; j <= c + 1; j++) {
                      if (i !== r || j !== c) {
                          reveal(i, j);
                      }
                  }
              }
          }
      }

      reveal(row, col);
      revealedCountRef.current = newRevealedCount;
      checkWin(newRevealedCount);
      return updatedBoard;
  }, [checkWin]);


  const handleCellClick = (row: number, col: number) => {
    if (gameState !== 'playing') return;
    const cellData = board[row][col];
    if (cellData.isFlagged || cellData.isRevealed) return;

    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
      timerIntervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - (startTimeRef.current || 0)) / 1000);
        setTimer(elapsed.toString().padStart(3, '0'));
      }, 1000);
    }

    if (cellData.isLeak) {
      setGameState('lost');
      setGameStatus('💧 OH NO! You hit a roof leak! Job failed! 💧');
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      const newBoard = board.map(r => r.map(c => c.isLeak ? { ...c, isRevealed: true } : c));
      setBoard(newBoard);
    } else {
      const newBoard = revealCell(row, col, board);
      setBoard(newBoard);
    }
  };
  
  const handleRightClick = (e: React.MouseEvent, row: number, col: number) => {
      e.preventDefault();
      if (gameState !== 'playing') return;
      const cellData = board[row][col];
      if (cellData.isRevealed) return;
      
      const newBoard = [...board];
      newBoard[row][col].isFlagged = !newBoard[row][col].isFlagged;
      setBoard(newBoard);
      
      setLeaksLeft(prev => prev + (newBoard[row][col].isFlagged ? -1 : 1));
  };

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
            <span className="counter">{leaksLeft}</span>
          </div>
          <button id="newGameBtn">New Roof Job</button>
          <div className="control-group">
            <span>⏱️ Time</span>
            <span className="counter">{timer}</span>
          </div>
        </div>
        <div className="game-board" ref={gameBoardRef} style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` }}>
            {board.map((row, i) =>
                row.map((cellData, j) => (
                    <div
                        key={`${i}-${j}`}
                        className={`cell 
                            ${cellData.isRevealed ? 'revealed' : ''} 
                            ${cellData.isFlagged ? 'flagged' : ''}
                            ${cellData.isRevealed && cellData.isLeak ? 'leak' : ''}
                            ${cellData.isRevealed && cellData.neighborLeaks > 0 ? `number-${cellData.neighborLeaks}` : ''}
                        `}
                        onClick={() => handleCellClick(i, j)}
                        onContextMenu={(e) => handleRightClick(e, i, j)}
                    >
                        {cellData.isFlagged ? '🚩' : cellData.isRevealed ? (cellData.isLeak ? '💧' : (cellData.neighborLeaks > 0 ? cellData.neighborLeaks : cellData.content)) : ''}
                    </div>
                ))
            )}
        </div>
        <div className={`game-status ${gameState === 'won' ? 'win' : gameState === 'lost' ? 'lose' : ''}`}>{gameStatus}</div>
        <div className="legend">
          <h3>Roofing Guide:</h3>
          <p><strong>Left Click:</strong> Inspect area • <strong>Right Click:</strong> Mark potential leak with 🚩</p>
        </div>
        <div className="high-scores" ref={highScoresRef}>
           <h3>🏆 High Scores (Fastest Times)</h3>
           {highScores.length === 0 ? (
                <p>No scores yet. Be the first!</p>
           ) : (
                <ol>
                    {highScores.map((score, index) => (
                        <li key={index}>{`${score.name} - ${score.time} seconds`}</li>
                    ))}
                </ol>
           )}
        </div>
      </div>
    </>
  );
};

export default HunterGameClient;
