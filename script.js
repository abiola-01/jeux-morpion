let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // lignes
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // colonnes
    [0, 4, 8], [2, 4, 6] // diagonales
];

function initializeGame() {
    document.querySelectorAll('.cell').forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    updateDisplay();
}

function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (gameBoard[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    gameBoard[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add('taken', currentPlayer.toLowerCase());

    checkResult();
}

function checkResult() {
    let roundWon = false;
    let winningCombination = null;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
            roundWon = true;
            winningCombination = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        document.getElementById('gameStatus').innerHTML = `🎉 Victoire du joueur <span class="winner">${currentPlayer}</span> !`;
        gameActive = false;
        scores[currentPlayer]++;
        updateScores();
        highlightWinningCells(winningCombination);
        return;
    }

    if (!gameBoard.includes('')) {
        document.getElementById('gameStatus').innerHTML = `<span class="draw">🤝 Match nul !</span>`;
        gameActive = false;
        scores.draw++;
        updateScores();
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateDisplay();
}

function highlightWinningCells(combination) {
    combination.forEach(index => {
        document.querySelector(`[data-index="${index}"]`).classList.add('winner-highlight');
    });
}

function updateDisplay() {
    document.getElementById('currentPlayer').textContent = currentPlayer;
    document.getElementById('currentPlayer').style.color = currentPlayer === 'X' ? '#e74c3c' : '#3498db';
}

function updateScores() {
    document.getElementById('scoreX').textContent = scores.X;
    document.getElementById('scoreO').textContent = scores.O;
    document.getElementById('scoreDraw').textContent = scores.draw;
}

function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;

    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'winner-highlight');
    });

    document.getElementById('gameStatus').textContent = '';
    updateDisplay();
}

// Initialiser le jeu au chargement de la page
window.addEventListener('load', initializeGame);