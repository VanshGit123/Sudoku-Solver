const puzzleLibrary = [
  {
    puzzle: [
      [5, 3, 0, 0, 7, 0, 0, 0, 0],
      [6, 0, 0, 1, 9, 5, 0, 0, 0],
      [0, 9, 8, 0, 0, 0, 0, 6, 0],
      [8, 0, 0, 0, 6, 0, 0, 0, 3],
      [4, 0, 0, 8, 0, 3, 0, 0, 1],
      [7, 0, 0, 0, 2, 0, 0, 0, 6],
      [0, 6, 0, 0, 0, 0, 2, 8, 0],
      [0, 0, 0, 4, 1, 9, 0, 0, 5],
      [0, 0, 0, 0, 8, 0, 0, 7, 9]
    ],
    solution: [
      [5, 3, 4, 6, 7, 8, 9, 1, 2],
      [6, 7, 2, 1, 9, 5, 3, 4, 8],
      [1, 9, 8, 3, 4, 2, 5, 6, 7],
      [8, 5, 9, 7, 6, 1, 4, 2, 3],
      [4, 2, 6, 8, 5, 3, 7, 9, 1],
      [7, 1, 3, 9, 2, 4, 8, 5, 6],
      [9, 6, 1, 5, 3, 7, 2, 8, 4],
      [2, 8, 7, 4, 1, 9, 6, 3, 5],
      [3, 4, 5, 2, 8, 6, 1, 7, 9]
    ]
  },
  {
    puzzle: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 0, 8, 5],
      [0, 0, 1, 0, 2, 0, 0, 0, 0],
      [0, 0, 0, 5, 0, 7, 0, 0, 0],
      [0, 0, 4, 0, 0, 0, 1, 0, 0],
      [0, 9, 0, 0, 0, 0, 0, 0, 0],
      [5, 0, 0, 0, 0, 0, 0, 7, 3],
      [0, 0, 2, 0, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 4, 0, 0, 0, 9]
    ],
    solution: [
      [8, 9, 7, 6, 1, 2, 4, 3, 5],
      [6, 5, 2, 4, 9, 3, 7, 8, 1],
      [3, 4, 1, 8, 2, 7, 9, 6, 5],
      [1, 3, 6, 5, 8, 7, 2, 9, 4],
      [9, 8, 4, 2, 3, 1, 5, 7, 6],
      [7, 2, 5, 9, 6, 4, 3, 1, 8],
      [5, 1, 8, 7, 6, 9, 2, 4, 3],
      [4, 7, 2, 3, 1, 5, 6, 9, 8],
      [2, 6, 3, 1, 4, 8, 7, 5, 9]
    ]
  }
];

const boardElement = document.getElementById('board');
const messageElement = document.getElementById('message');
const newGameButton = document.getElementById('new-game-btn');
const resetButton = document.getElementById('reset-btn');

let currentPuzzle = [];
let solutionBoard = [];
let activeBoard = [];

function cloneBoard(board) {
  return board.map((row) => [...row]);
}

function isValidPlacement(board, row, col, value) {
  for (let i = 0; i < 9; i += 1) {
    if (board[row][i] === value && i !== col) return false;
    if (board[i][col] === value && i !== row) return false;
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r += 1) {
    for (let c = startCol; c < startCol + 3; c += 1) {
      if (board[r][c] === value && (r !== row || c !== col)) {
        return false;
      }
    }
  }

  return true;
}

function solveSudoku(board) {
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      if (board[row][col] === 0) {
        for (let value = 1; value <= 9; value += 1) {
          if (isValidPlacement(board, row, col, value)) {
            board[row][col] = value;
            if (solveSudoku(board)) {
              return true;
            }
            board[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function isBoardSolved(board) {
  return board.every((row) => row.every((cell) => cell !== 0)) &&
    board.every((row, rowIndex) => row.every((cell, colIndex) => cell === solutionBoard[rowIndex][colIndex]));
}

function renderBoard() {
  boardElement.innerHTML = '';

  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const input = document.createElement('input');
      const value = activeBoard[row][col];

      input.type = 'text';
      input.maxLength = 1;
      input.className = 'cell';

      if (currentPuzzle[row][col] !== 0) {
        input.value = value;
        input.readOnly = true;
        input.classList.add('given');
      } else {
        input.value = value === 0 ? '' : value;
        input.classList.add('user-entry');
        input.addEventListener('input', (event) => {
          const cleaned = event.target.value.replace(/[^1-9]/g, '').slice(-1);
          event.target.value = cleaned;
          activeBoard[row][col] = cleaned ? Number(cleaned) : 0;

          if (isBoardSolved(activeBoard)) {
            messageElement.textContent = 'You solved it!';
            messageElement.style.color = '#0a7f32';
          } else if (activeBoard.flat().some((cell) => cell !== 0)) {
            messageElement.textContent = 'Keep going!';
            messageElement.style.color = '#1d2a3a';
          } else {
            messageElement.textContent = '';
          }
        });
      }

      if ((col + 1) % 3 === 0 && col !== 8) {
        input.classList.add('border-right');
      }

      if ((row + 1) % 3 === 0 && row !== 8) {
        input.classList.add('border-bottom');
      }

      boardElement.appendChild(input);
    }
  }
}

function loadNewGame() {
  const selectedGame = puzzleLibrary[Math.floor(Math.random() * puzzleLibrary.length)];
  currentPuzzle = cloneBoard(selectedGame.puzzle);
  solutionBoard = cloneBoard(selectedGame.solution);
  activeBoard = cloneBoard(selectedGame.puzzle);
  messageElement.textContent = '';
  renderBoard();
}

function resetBoard() {
  activeBoard = cloneBoard(currentPuzzle);
  messageElement.textContent = '';
  renderBoard();
}

newGameButton.addEventListener('click', loadNewGame);
resetButton.addEventListener('click', resetBoard);

loadNewGame();
