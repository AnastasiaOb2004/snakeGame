const blockSize = 25;
const rows = 20;
const cols = 20;
let foodX;
let foodY
let board;
let context;
let snakeDirectionX = 0;
let snakeDirectionY = 0;
let snakeBody = [];
let snakeX =  Math.floor(Math.random() * rows) * blockSize;
let snakeY = Math.floor(Math.random() * cols) * blockSize;
let gameOver = false;

const restartButton = document.getElementById('restart-button');
const scoreText = document.getElementById('score');

const startScreen =  document.getElementById('start-background');
const gameDisplay = document.getElementById('snake-game');
const startGame = document.getElementById('start-game');
let scoreResult = document.getElementById('score-result');
const gameOverText = document.getElementById('game-over');
let intervalId;
let score = 0;

function runSnakeGame() {
    scoreResult.textContent = `0`;
    score = 0;
    gameOverText.textContent= '';
    snakeX =  Math.floor(Math.random() * rows) * blockSize;
    snakeY = Math.floor(Math.random() * cols) * blockSize;
    snakeBody = [];
    gameOver = false;
    snakeDirectionX = 0;
    snakeDirectionY = 0;
    board = document.getElementById('board');
    board.height = rows * blockSize;
    board.width = cols * blockSize;
    context = board.getContext("2d");
    placeFood();

    if (intervalId) {
        clearInterval(intervalId);
    }

    restartButton.removeEventListener('click', runSnakeGame);
    restartButton.addEventListener('click', runSnakeGame);

    document.addEventListener('keyup', changeDirection);

    startGame.addEventListener('click', () => {
        startScreen.remove();
        gameDisplay.classList.remove('hidden');
    } )

    intervalId = setInterval(update, 1000 / 10);
}

window.onload =  runSnakeGame();


function placeFood() {
    foodX = Math.floor(Math.random() * rows) * blockSize;
    foodY = Math.floor(Math.random() * cols) * blockSize;
}

function changeDirection(e) {
    if (e.code == "ArrowUp" && snakeDirectionY != 1) {
        snakeDirectionX = 0;
        snakeDirectionY = -1;
    }
    else if (e.code == "ArrowDown" && snakeDirectionY != -1) {
        snakeDirectionX = 0;
        snakeDirectionY = 1;
    }
    else if (e.code == "ArrowLeft" && snakeDirectionX != 1) {
        snakeDirectionX = -1;
        snakeDirectionY = 0;
    }
    else if (e.code == "ArrowRight" && snakeDirectionX != -1) {
        snakeDirectionX = 1;
        snakeDirectionY = 0;
    }
}

function update() {

    if (gameOver) {
        return;
    }

    context.fillStyle = "black";
    context.fillRect(0, 0, board.width, board.height);
    context.fillStyle = "red";
    context.fillRect(foodX, foodY, blockSize, blockSize);

    if (snakeX == foodX && snakeY == foodY) {
        score++;
        scoreResult.textContent = `${score}`;
        snakeBody.push([foodX, foodY]);
        placeFood();
    } 
    if (snakeBody.length) {

        for (let i = snakeBody.length - 1; i > 0; i--) {
            snakeBody[i] = snakeBody[i - 1];
        }
        snakeBody[0] = [snakeX, snakeY];
    }

    context.fillStyle = "lime";
    snakeX += snakeDirectionX * blockSize;
    snakeY += snakeDirectionY * blockSize;
    context.fillRect(snakeX, snakeY, blockSize, blockSize);

    for (let i = 0; i < snakeBody.length; i++) {
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }

    if (snakeX < 0 || snakeX > cols * blockSize - 1 || snakeY < 0 || snakeY > rows * blockSize - 1) {
        gameOver = true;
        gameOverText.textContent='Game over';
    }

    for (let i = 0; i < snakeBody.length; i++) {
        if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) {
            gameOver = true;
            gameOverText.textContent='Game over';
        }
    }
}