
"use client";

import { useEffect, useRef } from 'react';

export default function BrendonGameClient() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<any>(null);

  useEffect(() => {
    class Game {
        canvas: HTMLCanvasElement;
        ctx: CanvasRenderingContext2D;
        truck: { x: number; y: number; width: number; height: number; angle: number; speed: number; steer: number; };
        parkingSpot: { x: number; y: number; width: number; height: number; angle: number; };
        obstacles: { x: number; y: number; width: number; height: number; }[];
        keys: { [key: string]: boolean };
        truckImg: HTMLImageElement;
        coneImg: HTMLImageElement;
        win: boolean;
        startTime: number;
        animationFrameId?: number;
        
        constructor(canvas: HTMLCanvasElement) {
            this.canvas = canvas;
            this.ctx = this.canvas.getContext('2d')!;
            this.truck = { x: 100, y: 500, width: 110, height: 50, angle: 0, speed: 0, steer: 0 };
            this.parkingSpot = { x: 650, y: 100, width: 120, height: 60, angle: Math.PI / 4 };
            this.obstacles = [];
            this.keys = {};
            this.truckImg = new Image();
            this.truckImg.src = 'https://placehold.co/110x50/000000/FFFFFF?text=DUALLY';
            this.coneImg = new Image();
            this.coneImg.src = 'https://placehold.co/30x30/ff8c00/FFFFFF?text=^';
            this.win = false;
            this.startTime = 0;

            this.handleKeyDown = this.handleKeyDown.bind(this);
            this.handleKeyUp = this.handleKeyUp.bind(this);
            window.addEventListener('keydown', this.handleKeyDown);
            window.addEventListener('keyup', this.handleKeyUp);
        }

        handleKeyDown(e: KeyboardEvent) { this.keys[e.key] = true; }
        handleKeyUp(e: KeyboardEvent) { this.keys[e.key] = false; }

        init() {
            this.truck = { x: 100, y: 500, width: 110, height: 50, angle: 0, speed: 0, steer: 0 };
            this.parkingSpot = { x: 650, y: 100, width: 120, height: 60, angle: Math.PI / 4 };
            this.win = false;
            this.startTime = Date.now();
            this.obstacles = [
                { x: 300, y: 400, width: 30, height: 30 },
                { x: 500, y: 300, width: 30, height: 30 },
                { x: 200, y: 200, width: 30, height: 30 },
                { x: 600, y: 450, width: 30, height: 30 },
            ];
            if(this.ctx) this.gameLoop();
        }
        
        update() {
            if (this.keys['ArrowLeft']) this.truck.steer = -0.04;
            else if (this.keys['ArrowRight']) this.truck.steer = 0.04;
            else this.truck.steer = 0;

            if (this.keys['ArrowUp']) this.truck.speed = 3;
            else if (this.keys['ArrowDown']) this.truck.speed = -2;
            else this.truck.speed *= 0.95;

            this.truck.angle += this.truck.steer * (this.truck.speed / 5);
            this.truck.x += Math.cos(this.truck.angle) * this.truck.speed;
            this.truck.y += Math.sin(this.truck.angle) * this.truck.speed;
        }

        draw() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

            this.ctx.save();
            this.ctx.translate(this.parkingSpot.x + this.parkingSpot.width / 2, this.parkingSpot.y + this.parkingSpot.height / 2);
            this.ctx.rotate(this.parkingSpot.angle);
            this.ctx.strokeStyle = this.win ? '#00ff00' : '#ffff00';
            this.ctx.lineWidth = 3;
            this.ctx.strokeRect(-this.parkingSpot.width / 2, -this.parkingSpot.height / 2, this.parkingSpot.width, this.parkingSpot.height);
            this.ctx.restore();

            this.ctx.save();
            this.ctx.translate(this.truck.x + this.truck.width / 2, this.truck.y + this.truck.height / 2);
            this.ctx.rotate(this.truck.angle);
            this.ctx.drawImage(this.truckImg, -this.truck.width / 2, -this.truck.height / 2, this.truck.width, this.truck.height);
            this.ctx.restore();
            
            this.obstacles.forEach(obs => {
                this.ctx.drawImage(this.coneImg, obs.x, obs.y, obs.width, obs.height);
            });

            if (this.win) {
                this.ctx.fillStyle = "green";
                this.ctx.font = "40px Arial";
                this.ctx.textAlign = "center";
                const time = ((Date.now() - this.startTime) / 1000).toFixed(2);
                this.ctx.fillText(`Parked in ${time}s!`, this.canvas.width / 2, this.canvas.height / 2);
            }
        }
        
        checkCollision() {
            this.obstacles.forEach(obs => {
                if (this.truck.x < obs.x + obs.width &&
                    this.truck.x + this.truck.width > obs.x &&
                    this.truck.y < obs.y + obs.height &&
                    this.truck.y + this.truck.height > obs.y) {
                    this.init();
                }
            });
            
            const dx = (this.truck.x + this.truck.width / 2) - (this.parkingSpot.x + this.parkingSpot.width / 2);
            const dy = (this.truck.y + this.truck.height / 2) - (this.parkingSpot.y + this.parkingSpot.height / 2);
            const distance = Math.sqrt(dx*dx + dy*dy);
            const angleDiff = Math.abs((this.truck.angle % (2 * Math.PI)) - (this.parkingSpot.angle % (2 * Math.PI)));
            
            if (distance < 20 && (angleDiff < 0.2 || angleDiff > 2*Math.PI - 0.2) && Math.abs(this.truck.speed) < 0.5) {
                this.win = true;
            }
        }

        gameLoop() {
            if (!this.win) {
                this.update();
                this.checkCollision();
            }
            this.draw();
            this.animationFrameId = requestAnimationFrame(() => this.gameLoop());
        }

        destroy() {
            window.removeEventListener('keydown', this.handleKeyDown);
            window.removeEventListener('keyup', this.handleKeyUp);
            if(this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
            }
        }
    }

    if (canvasRef.current) {
        gameRef.current = new Game(canvasRef.current);
        gameRef.current.init();

        const newGameBtn = document.getElementById('newGameBtn');
        const newGameHandler = () => gameRef.current.init();
        if(newGameBtn) newGameBtn.addEventListener('click', newGameHandler);

        return () => {
            gameRef.current?.destroy();
            if (newGameBtn) newGameBtn.removeEventListener('click', newGameHandler);
        };
    }
  }, []);

  return (
    <>
      <style>{`
        body {
            font-family: Arial, sans-serif;
            background: #333;
            color: #fff;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }

        #game-container {
            border: 5px solid #444;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
            text-align: center;
            background: #222;
            padding: 20px;
        }

        #game-title {
            font-size: 2em;
            color: #ffc107;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        #canvas {
            background-color: #555;
            border-radius: 5px;
        }

        #controls {
            margin-top: 20px;
        }
        
        #newGameBtn {
            background: #e74c3c;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 1.1em;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        }
        
        #newGameBtn:hover {
            background: #c0392b;
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0,0,0,0.4);
        }
      `}</style>
      <div id="game-container">
          <h1 id="game-title">Brendon's Dually Parking Challenge</h1>
          <canvas id="canvas" ref={canvasRef} width="800" height="600"></canvas>
          <div id="controls">
              <button id="newGameBtn">New Parking Job</button>
          </div>
      </div>
    </>
  );
}
