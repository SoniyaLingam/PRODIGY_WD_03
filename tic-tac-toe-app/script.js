const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const resetButton = document.getElementById('reset');
const pvpButton = document.getElementById('pvp');
const pvaiButton = document.getElementById('pvai');

let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let vsAI = false;

function initializeGame() {
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    resetButton.addEventListener('click', resetGame);
    pvpButton.addEventListener('click', () => setGameMode(false));
    pvaiButton.addEventListener('click', () => setGameMode(true));
    updateStatus();
}

function setGameMode(ai) {
    vsAI = ai;
    resetGame();
}

function handleCellClick(event) {
    const index = event.target.dataset.index;
    if (gameBoard[index] !== '' || !gameActive) return;

    gameBoard[index] = currentPlayer;
    event.target.textContent = currentPlayer;

    if (checkWinner()) {
        status.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    if (gameBoard.every(cell => cell !== '')) {
        status.textContent = 'It\'s a draw!';
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();

    if (vsAI && currentPlayer === 'O' && gameActive) {
        setTimeout(aiMove, 500);
    }
}

function aiMove() {
    const availableCells = gameBoard.map((cell, index) => cell === '' ? index : null).filter(index => index !== null);
    const randomIndex = availableCells[Math.floor(Math.random() * availableCells.length)];
    gameBoard[randomIndex] = 'O';
    cells[randomIndex].textContent = 'O';

    if (checkWinner()) {
        status.textContent = 'AI wins!';
        gameActive = false;
        return;
    }

    if (gameBoard.every(cell => cell !== '')) {
        status.textContent = 'It\'s a draw!';
        gameActive = false;
        return;
    }

    currentPlayer = 'X';
    updateStatus();
}

function checkWinner() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];

    return winPatterns.some(pattern => {
        return pattern.every(index => gameBoard[index] === currentPlayer);
    });
}

function updateStatus() {
    if (vsAI && currentPlayer === 'O') {
        status.textContent = 'AI\'s turn';
    } else {
        status.textContent = `Player ${currentPlayer}'s turn`;
    }
}

function resetGame() {
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
    gameActive = true;
    updateStatus();
}

initializeGame();
