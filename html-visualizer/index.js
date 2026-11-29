let count = 0;
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
];

class GameState {
  constructor() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""],
    ];
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] === "") {
      this.board[row][col] = this.whichPlayer;
      this.count++;
      this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    }
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() {
    return this.whichPlayer;
  }
  getBoard() {
    return this.board;
  }
  getCount() {
    return this.count;
  }
}

const startButton = document.getElementsByClassName("strbtn")[0];

let data = {};

function startmyGame() {
  return new GameState();
}

startButton.addEventListener("click", function (e) {
  e.stopPropagation();
  console.log("Start button clicked", e);

  data = new GameState();

  console.log("Game state initialized", data);

  //
});

const htmlboard = document.getElementsByClassName("board")[0];

console.log("Script loaded");
htmlboard.addEventListener("click", function f(e) {
  console.log(e);
  //e.target.innerHTML = "X";
  if (e.target.innerHTML === "") {
    let row = +e.target.className.split("")[0];
    let col = +e.target.className.split("")[1];
    console.log(data);
    if (data.getCount() % 2 === 0) {
      e.target.innerHTML = "X";
      data.makeMove(row, col);
    } else {
      e.target.innerHTML = "O";
      data.makeMove(row, col);
    }
    count++;
  }

  let row = +e.target.className.split("")[0];
  let col = +e.target.className.split("")[1];
  console.log("Current count: ", row === 0, col === 1);
});

// click to restart

// click to start

// between swap AI && a Live player
