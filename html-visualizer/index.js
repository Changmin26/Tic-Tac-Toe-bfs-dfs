/*
BFS uses a queue to visit each level before the next level. DFS uses a
stack to go deeper along a path first. Their order differs, but they
count the same reachable board states.

The visited Set holds each processed board as a JSON string. Several
move sequences can produce the same board. The Set prevents processing
and counting that board again.
*/

class GameState {
  constructor() {
    this.reset();
  }
  reset() {
    this.board = [["", "", ""], ["", "", ""], ["", "", ""]];
    this.count = 0;
    this.whichPlayer = "X";
    this.moves = []; // Stack for Undo
    this.over = false;
    this.result = null;
  }
  makeMove(row, col) {
    if (this.over || this.board[row][col] !== "") return false;
    this.moves.push({ row, col, player: this.whichPlayer });
    this.board[row][col] = this.whichPlayer;
    this.count++;
    this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    return true;
  }
  getWinningLine() {
    const b = this.board.flat();
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];
    return lines.find(([a, c, d]) => b[a] !== "" && b[a] === b[c] && b[c] === b[d]) || [];
  }
  checkWinner() {
    const line = this.getWinningLine();
    return line.length ? this.board.flat()[line[0]] : null;
  }
  undo() {
    const move = this.moves.pop();
    if (!move) return false;
    this.board[move.row][move.col] = "";
    this.count--;
    this.whichPlayer = move.player;
    this.over = false;
    this.result = null;
    return true;
  }
  getCurrentPlayer() { return this.whichPlayer; }
  getBoard() { return this.board; }
  getCount() { return this.count; }
}

const data = new GameState();
let started = false;
const scores = { X: 0, O: 0, Draw: 0 };
// Records only the current round's score, so Undo can remove it once.
let scoredResult = null;
const squares = Array.from(document.querySelectorAll(".square"));
const statusLine = document.getElementById("status");
const bfsResult = document.getElementById("bfs-result");
const dfsResult = document.getElementById("dfs-result");

function clearSearchResults() {
  bfsResult.textContent = "BFS: not run";
  dfsResult.textContent = "DFS: not run";
}

function render() {
  const board = data.getBoard().flat();
  const line = data.getWinningLine();
  squares.forEach((square, i) => {
    square.textContent = board[i];
    square.disabled = !started || data.over || board[i] !== "";
    square.classList.toggle("winning", line.includes(i));
    square.setAttribute("aria-label", `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}: ${board[i] || "empty"}`);
  });
  if (!started) statusLine.textContent = "Press Start to play.";
  else if (data.result === "Draw") statusLine.textContent = "Draw";
  else if (data.result) statusLine.textContent = `${data.result} wins`;
  else statusLine.textContent = `Turn: ${data.getCurrentPlayer()}`;
  document.getElementById("score-x").textContent = scores.X;
  document.getElementById("score-o").textContent = scores.O;
  document.getElementById("score-draw").textContent = scores.Draw;
  document.getElementById("undo").disabled = !started || data.moves.length === 0;
  document.getElementById("start").disabled = started;
}

function startRound() {
  data.reset();
  started = true;
  scoredResult = null;
  clearSearchResults();
  render();
}

document.getElementById("start").addEventListener("click", startRound);
document.getElementById("restart").addEventListener("click", startRound);

squares.forEach((square, i) => {
  square.addEventListener("click", () => {
    if (!started || !data.makeMove(Math.floor(i / 3), i % 3)) return;
    const winner = data.checkWinner();
    data.result = winner || (data.getCount() === 9 ? "Draw" : null);
    if (data.result) {
      data.over = true;
      scores[data.result]++;
      scoredResult = data.result;
    }
    clearSearchResults();
    render();
  });
});

document.getElementById("undo").addEventListener("click", () => {
  if (!started || data.moves.length === 0) return;
  if (scoredResult !== null) {
    scores[scoredResult]--;
    scoredResult = null;
  }
  data.undo();
  clearSearchResults();
  render();
});

document.getElementById("reset-scores").addEventListener("click", () => {
  scores.X = 0;
  scores.O = 0;
  scores.Draw = 0;
  scoredResult = null;
  render();
});

document.getElementById("run-bfs").addEventListener("click", () => {
  bfsResult.textContent = `BFS visited ${bfs(toSearchBoard(data.getBoard()))} states`;
});
document.getElementById("run-dfs").addEventListener("click", () => {
  dfsResult.textContent = `DFS visited ${dfs(toSearchBoard(data.getBoard()))} states`;
});
render();
