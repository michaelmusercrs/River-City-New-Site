
"use client"
import React, { useEffect, useRef } from 'react';

const RickGamePage = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const instructionsRef = useRef<HTMLDivElement>(null);
    const startButtonRef = useRef<HTMLButtonElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const instructions = instructionsRef.current;
        const startButton = startButtonRef.current;
        const stats = statsRef.current;

        if (!canvas || !instructions || !startButton || !stats) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const warehouse = { x: canvas.width - 100, y: canvas.height / 2 - 50, w: 80, h: 100, name: "Warehouse" };
        const suppliers = [
            { x: 50, y: 100, w: 60, h: 60, name: "IKO", color: "#e74c3c", stock: 10, timer: 0 },
            { x: 50, y: 250, w: 60, h: 60, name: "Owens C.", color: "#e83e8c", stock: 10, timer: 0 },
            { x: 50, y: 400, w: 60, h: 60, name: "Boral", color: "#2ecc71", stock: 10, timer: 0 }
        ];

        let trucks: any[] = [];
        let inventory = { "IKO": 0, "Owens C.": 0, "Boral": 0 };
        let money = 2000;
        let score = 0;
        let jobTimer = 0;
        let currentJob: any = null;
        let gameOver = false;
        let gameStarted = false;
        let animationFrameId: number;

        const truckImg = new Image();
        truckImg.src = "https://placehold.co/40x25/3498db/FFFFFF?text=TRK";

        function draw() {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw warehouse
            ctx.fillStyle = "#95a5a6";
            ctx.fillRect(warehouse.x, warehouse.y, warehouse.w, warehouse.h);
            ctx.fillStyle = "white";
            ctx.font = "14px Arial";
            ctx.textAlign = "center";
            ctx.fillText(warehouse.name, warehouse.x + warehouse.w / 2, warehouse.y - 5);

            // Draw suppliers
            suppliers.forEach(s => {
                ctx.fillStyle = s.color;
                ctx.fillRect(s.x, s.y, s.w, s.h);
                ctx.fillStyle = "white";
                ctx.fillText(s.name, s.x + s.w / 2, s.y - 5);
                ctx.font = "12px Arial";
                ctx.fillText(`Stock: ${s.stock}`, s.x + s.w / 2, s.y + s.h + 15);
            });

            // Draw trucks
            trucks.forEach(t => {
                ctx.drawImage(truckImg, t.x, t.y, 40, 25);
                if (t.cargo) {
                  ctx.fillStyle = t.color;
                  ctx.font = "10px Arial";
                  ctx.fillText(t.cargo, t.x + 20, t.y + 35);
                }
            });

            updateStats();
        }

        function updateStats() {
            stats.innerHTML = `
                Money: <span style="color: #2ecc71">$${money}</span> |
                Score: <span style="color: #f1c40f">${score}</span> |
                Inventory: 
                <span style="color: #e74c3c">IKO: ${inventory['IKO']}</span>, 
                <span style="color: #e83e8c">OC: ${inventory['Owens C.']}</span>, 
                <span style="color: #2ecc71">Boral: ${inventory['Boral']}</span>
            `;
            if (currentJob) {
                stats.innerHTML += `<br>Current Job: Deliver ${currentJob.amount} of ${currentJob.type}`;
            }
        }
        
        function update(deltaTime: number) {
            if (!gameStarted || gameOver) return;

            // Move trucks
            trucks.forEach((t, i) => {
                const target = t.target;
                const dx = target.x - t.x;
                const dy = target.y - t.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 2) {
                    if (t.target === warehouse) {
                        if (t.cargo) inventory[t.cargo as keyof typeof inventory]++;
                        trucks.splice(i, 1);
                    } else { // at supplier
                        t.target = warehouse; // Send back to warehouse
                        t.cargo = target.name;
                        t.color = target.color;
                        money -= 50; // Fuel cost
                    }
                } else {
                    t.x += (dx / dist) * 2;
                    t.y += (dy / dist) * 2;
                }
            });
            
            // Replenish suppliers
            suppliers.forEach(s => {
                s.timer += deltaTime;
                if (s.timer > 5000) {
                    s.stock = Math.min(10, s.stock + 1);
                    s.timer = 0;
                }
            });

            // Handle jobs
            jobTimer += deltaTime;
            if (jobTimer > 10000) { // New job every 10s
                jobTimer = 0;
                if (!currentJob) {
                    const type = suppliers[Math.floor(Math.random() * suppliers.length)].name;
                    const amount = Math.floor(Math.random() * 3) + 1;
                    currentJob = { type, amount };
                }
            }
            
            if (currentJob && inventory[currentJob.type as keyof typeof inventory] >= currentJob.amount) {
                inventory[currentJob.type as keyof typeof inventory] -= currentJob.amount;
                money += 300 * currentJob.amount;
                score += 10 * currentJob.amount;
                currentJob = null;
            }

            if (money < 0) {
                gameOver = true;
                alert(`Game Over! You went bankrupt! Final Score: ${score}`);
            }
            draw();
        }

        function handleClick(e: MouseEvent) {
            if (!gameStarted || gameOver) return;
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            suppliers.forEach(s => {
                if (mouseX > s.x && mouseX < s.x + s.w && mouseY > s.y && mouseY < s.y + s.h) {
                    if (s.stock > 0 && money >= 150) {
                        money -= 150; // Truck dispatch cost
                        trucks.push({ x: warehouse.x + warehouse.w/2, y: warehouse.y + warehouse.h/2, target: s });
                        s.stock--;
                    }
                }
            });
        }
        
        let lastTime = 0;
        function gameLoop(timestamp: number) {
            const deltaTime = timestamp - (lastTime || timestamp);
            lastTime = timestamp;
            update(deltaTime);
            animationFrameId = requestAnimationFrame(gameLoop);
        }
        
        function startGame() {
            gameStarted = true;
            instructions.style.display = "none";
            lastTime = performance.now();
            animationFrameId = requestAnimationFrame(gameLoop);
        }

        startButton.addEventListener('click', startGame);
        canvas.addEventListener('click', handleClick);

        truckImg.onload = () => {
            draw();
        }

        return () => {
            canvas.removeEventListener('click', handleClick);
            startButton.removeEventListener('click', startGame);
            cancelAnimationFrame(animationFrameId);
        }
    }, []);

    return (
        <>
            <style>{`
                body { font-family: 'Arial', sans-serif; background: #34495e; color: white; text-align: center; }
                #game-wrapper { position: relative; width: 800px; height: 600px; margin: auto; }
                #instructions { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10; display: flex; flex-direction: column; justify-content: center; align-items: center; }
                #instructions h2 { color: #f1c40f; }
                #start-button { background: #e74c3c; color: white; border: none; padding: 10px 20px; font-size: 1em; border-radius: 5px; cursor: pointer; }
                #stats { margin-top: 10px; font-size: 1.2em; padding: 10px; background: #2c3e50; border-radius: 5px; }
            `}</style>
            <div id="game-container">
                <h1>Roofing Supply Empire</h1>
                <div id="game-wrapper">
                    <canvas ref={canvasRef} width="800" height="600"></canvas>
                    <div ref={instructionsRef} id="instructions">
                        <h2>How to Play</h2>
                        <p>Your goal is to manage the roofing supply chain.</p>
                        <p>1. Click a supplier (IKO, Owens Corning, Boral) to dispatch a truck for materials.</p>
                        <p>2. The truck will pick up the material and return it to the warehouse.</p>
                        <p>3. Jobs will appear at the bottom. Fulfill them from your inventory to make money.</p>
                        <p>4. Don't go bankrupt! Each truck dispatch costs money.</p>
                        <button ref={startButtonRef} id="start-button">Start Game</button>
                    </div>
                </div>
                <div ref={statsRef} id="stats">
                    Money: $2000 | Score: 0 | Inventory: IKO: 0, OC: 0, Boral: 0
                </div>
            </div>
        </>
    );
};

export default RickGamePage;
