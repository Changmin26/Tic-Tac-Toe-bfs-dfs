/*
BFS visits boards level by level, using a queue. DFS uses a stack and
follows one path deeper before trying other paths. They visit the same
reachable boards, but the order is different.

The visited Set stores JSON strings of boards that were already processed.
Different move orders can reach the same board. Checking the Set avoids
counting and expanding that board more than once.
*/

// The game uses uppercase letters and a 2D board. Search uses lowercase and null.
function toSearchBoard(board2D) {
  return board2D.flat().map(cell => cell === "" ? null : cell.toLowerCase());
}

function getNextState(board, player) {
  const states = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const next = [...board];
      next[i] = player;
      states.push(next);
    }
  }
  return states;
}

function getNextPlayer(board) {
  const x = board.filter(cell => cell === "x").length;
  const o = board.filter(cell => cell === "o").length;
  return x === o ? "x" : "o";
}

function isGameOver(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  const winner = lines.some(([a, b, c]) =>
    board[a] !== null && board[a] === board[b] && board[b] === board[c]
  );
  return winner || board.every(cell => cell !== null);
}

function bfs(startboard) {
  const queue = [startboard];
  const visited = new Set();
  let head = 0;
  while (head < queue.length) {
    const board = queue[head++];
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);
    if (isGameOver(board)) continue;
    queue.push(...getNextState(board, getNextPlayer(board)));
  }
  return visited.size;
}

function dfs(startboard) {
  const stack = [startboard];
  const visited = new Set();
  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);
    if (isGameOver(board)) continue;
    stack.push(...getNextState(board, getNextPlayer(board)));
  }
  return visited.size;
}
