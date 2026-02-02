// PLAYER FACTORY
const Player = (name, marker) => {
return { name, marker };
};


// GAMEBOARD MODULE (IIFE)
const Gameboard = (() => {
let board = ["", "", "", "", "", "", "", "", ""];


const getBoard = () => board;


const setMark = (index, marker) => {
if (board[index] !== "") return false;
board[index] = marker;
return true;
};
const reset = () => {
board = ["", "", "", "", "", "", "", "", ""];
};


return { getBoard, setMark, reset };
})();


// GAME CONTROLLER MODULE (IIFE)
const GameController = (() => {
let players = [];
let currentPlayerIndex = 0;
let gameOver = false;


const start = (name1, name2) => {
players = [Player(name1 || "Player 1", "X"), Player(name2 || "Player 2", "O")];
currentPlayerIndex = 0;
gameOver = false;
Gameboard.reset();
DisplayController.render();
DisplayController.setStatus(`${players[0].name}'s turn (X)`);
};
  const playRound = (index) => {
    if (gameOver) return;

    const currentPlayer = players[currentPlayerIndex];
    const success = Gameboard.setMark(index, currentPlayer.marker);
    if (!success) return;

    DisplayController.render();

    if (checkWinner(currentPlayer.marker)) {
      DisplayController.setStatus(`${currentPlayer.name} wins!`);
      gameOver = true;
      return;
    }

    if (checkTie()) {
      DisplayController.setStatus("It's a tie!");
      gameOver = true;
      return;
    }

    currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
    DisplayController.setStatus(`${players[currentPlayerIndex].name}'s turn (${players[currentPlayerIndex].marker})`);
  };

  const checkWinner = (marker) => {
    const winConditions = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    return winConditions.some(condition =>
      condition.every(index => Gameboard.getBoard()[index] === marker)
    );
  };

  const checkTie = () => {
    return Gameboard.getBoard().every(cell => cell !== "");
  };

  return { start, playRound };
})();

// DISPLAY CONTROLLER MODULE (IIFE)
const DisplayController = (() => {
  const boardDiv = document.getElementById("board");
  const statusDiv = document.getElementById("status");

  const render = () => {
    boardDiv.innerHTML = "";
    Gameboard.getBoard().forEach((mark, index) => {
      const square = document.createElement("div");
      square.classList.add("square");
      square.textContent = mark;
      square.addEventListener("click", () => GameController.playRound(index));
      boardDiv.appendChild(square);
    });
  };

  const setStatus = (message) => {
    statusDiv.textContent = message;
  };

  return { render, setStatus };
})();

// START BUTTON
const startBtn = document.getElementById("start");
startBtn.addEventListener("click", () => {
  const name1 = document.getElementById("player1").value;
  const name2 = document.getElementById("player2").value;
  GameController.start(name1, name2);
});
```
