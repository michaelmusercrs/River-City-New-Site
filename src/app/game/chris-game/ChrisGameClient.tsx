
"use client"
import React, { useEffect, useRef } from 'react';

const ChrisGameClient = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let money = 50000;
    let franchises = 0;
    let time = 0;
    let gameOver = false;
    let locations: { x: number, y: number, level: number, incomeTimer: number }[] = [];
    const franchiseCost = 25000;
    const upgradeCost = 10000;
    const incomeInterval = 1000; // ms

    const mapImage = new Image();
    mapImage.src = 'https://placehold.co/800x550/333333/FFFFFF?text=USA+MAP';

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(mapImage, 0, 50, 800, 550);

      ctx.fillStyle = '#FFD700';
      ctx.font = '24px Arial';
      ctx.fillText(`Money: $${money.toLocaleString()}`, 10, 30);
      ctx.fillText(`Franchises: ${franchises}`, 300, 30);
      ctx.fillText(`Time: ${Math.floor(time / 1000)}s`, 650, 30);

      locations.forEach(loc => {
        ctx.fillStyle = loc.level === 1 ? '#4CAF50' : loc.level === 2 ? '#FFC107' : '#2196F3';
        ctx.beginPath();
        ctx.arc(loc.x, loc.y, 10 + loc.level * 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${loc.level}`, loc.x, loc.y + 4);
      });

      if (gameOver) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.font = '50px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('You are a Franchise Empire Mogul!', canvas.width / 2, canvas.height / 2);
        ctx.font = '30px Arial';
        ctx.fillText(`You built ${franchises} franchises in ${Math.floor(time / 1000)} seconds!`, canvas.width / 2, canvas.height / 2 + 50);
      }
    }

    function update(deltaTime: number) {
      if (gameOver) return;
      time += deltaTime;

      locations.forEach(loc => {
        loc.incomeTimer += deltaTime;
        if (loc.incomeTimer >= incomeInterval) {
          money += 100 * loc.level * loc.level;
          loc.incomeTimer = 0;
        }
      });

      if (franchises >= 20) {
        gameOver = true;
      }
    }

    let lastTime = 0;
    function gameLoop(timestamp: number) {
      const deltaTime = timestamp - lastTime;
      lastTime = timestamp;
      update(deltaTime);
      draw();
      animationFrameId.current = requestAnimationFrame(gameLoop);
    }

    const handleClick = (e: MouseEvent) => {
      if (gameOver || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const pos = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };

      let clickedOnFranchise = false;
      for (const loc of locations) {
        const dist = Math.hypot(pos.x - loc.x, pos.y - loc.y);
        if (dist < 10 + loc.level * 2) {
          if (money >= upgradeCost * loc.level && loc.level < 3) {
            money -= upgradeCost * loc.level;
            loc.level++;
          }
          clickedOnFranchise = true;
          break;
        }
      }

      if (!clickedOnFranchise && money >= franchiseCost) {
        money -= franchiseCost;
        franchises++;
        locations.push({ x: pos.x, y: pos.y, level: 1, incomeTimer: 0 });
      }
    }
    
    mapImage.onload = () => {
        lastTime = performance.now();
        animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    canvas.addEventListener('click', handleClick);
    
    return () => {
        canvas.removeEventListener('click', handleClick);
        if(animationFrameId.current) {
            cancelAnimationFrame(animationFrameId.current);
        }
    }

  }, []);

  return (
    <div style={{ background: '#222', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', flexDirection: 'column', color: 'white' }}>
      <h1>Franchise Empire</h1>
      <p>Click on the map to build a new franchise. Click on an existing franchise to upgrade it!</p>
      <canvas ref={canvasRef} width={800} height={600} style={{ background: '#333', border: '2px solid #FFD700' }}></canvas>
    </div>
  );
};

export default ChrisGameClient;
