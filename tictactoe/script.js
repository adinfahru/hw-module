const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const ResetButton = document.getElementById("reset");
const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

let board = Array(9).fill("");
// let board = ["", "", "", "", "", "", "", "", ""]
let currentPlayer = "X";
let gameActive = true;
let scores = { X: 0, O: 0 };

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function renderScoreboard() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
}

function renderBoard() {
  cells.forEach((cell, i) => {
    cell.textContent = board[i];
    cell.className = `cell ${board[i].toLowerCase()}`;
  });
}

function checkWinner() {
  return winPatterns.some(
    ([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function endGame(message) {
  statusText.textContent = message;
  gameActive = false;
  alert(message);
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  renderBoard();

  if (checkWinner()) {
    scores[currentPlayer]++;
    renderScoreboard();
    endGame(`Player ${currentPlayer} wins!`);
  } else if (board.every((cell) => cell)) {
    endGame("It's a draw!");
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  renderBoard();
}

renderScoreboard();
renderBoard();
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
ResetButton.addEventListener("click", resetGame);
