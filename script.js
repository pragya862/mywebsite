const player = document.getElementById('player');
const gameContainer = document.getElementById('game-container');
const scoreDisplay = document.getElementById('score');
const livesDisplay = document.getElementById('lives');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over');
const finalScoreDisplay = document.getElementById('final-score');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const starsContainer = document.getElementById('stars-container');

let score = 0;
let lives = 3;
let isGameOver = false;
let gameInterval;
let spawnInterval;

// Player Movement
gameContainer.addEventListener('mousemove', (e) => {
    if (isGameOver) return;
    
    const rect = gameContainer.getBoundingClientRect();
    let x = e.clientX - rect.left - player.offsetWidth / 2;
    
    // Keep player within bounds
    x = Math.max(0, Math.min(x, rect.width - player.offsetWidth));
    
    player.style.left = `${x}px`;
});

// Start Game
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

function startGame() {
    score = 0;
    lives = 3;
    isGameOver = false;
    updateUI();
    
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    starsContainer.innerHTML = '';
    
    gameInterval = requestAnimationFrame(gameLoop);
    spawnInterval = setInterval(spawnItem, 1000);
}

function spawnItem() {
    if (isGameOver) return;
    
    const item = document.createElement('div');
    const isStar = Math.random() > 0.2; // 80% stars, 20% hearts
    
    item.className = isStar ? 'star' : 'heart';
    item.innerText = isStar ? '⭐' : '💖';
    
    const startX = Math.random() * (gameContainer.offsetWidth - 30);
    item.style.left = `${startX}px`;
    item.style.top = '-50px';
    
    starsContainer.appendChild(item);
    
    // Simple gravity animation
    let pos = -50;
    const speed = 2 + Math.random() * 3 + (score / 10); // Speed increases with score
    
    function fall() {
        if (isGameOver) {
            item.remove();
            return;
        }
        
        pos += speed;
        item.style.top = `${pos}px`;
        
        // Collision Detection
        if (checkCollision(item, player)) {
            if (isStar) {
                score++;
            } else {
                lives = Math.min(3, lives + 1); // Extra life (max 3)
            }
            updateUI();
            item.remove();
            return;
        }
        
        // Out of bounds
        if (pos > gameContainer.offsetHeight) {
            if (isStar) {
                lives--;
                updateUI();
                if (lives <= 0) endGame();
            }
            item.remove();
            return;
        }
        
        requestAnimationFrame(fall);
    }
    
    requestAnimationFrame(fall);
}

function checkCollision(item, player) {
    const itemRect = item.getBoundingClientRect();
    const playerRect = player.getBoundingClientRect();
    
    return !(
        itemRect.top > playerRect.bottom ||
        itemRect.bottom < playerRect.top ||
        itemRect.right < playerRect.left ||
        itemRect.left > playerRect.right
    );
}

function updateUI() {
    scoreDisplay.innerText = `Stars: ${score}`;
    livesDisplay.innerText = `Lives: ${'❤️'.repeat(lives)}`;
}

function endGame() {
    isGameOver = true;
    clearInterval(spawnInterval);
    cancelAnimationFrame(gameInterval);
    
    finalScoreDisplay.innerText = score;
    gameOverScreen.classList.remove('hidden');
}

function gameLoop() {
    if (!isGameOver) {
        gameInterval = requestAnimationFrame(gameLoop);
    }
}
