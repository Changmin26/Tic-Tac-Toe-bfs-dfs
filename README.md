# Tic-Tac-Toe with BFS and DFS

CISC 3130 — Homework 5

This project continues the class starter code from
[Stevenhulse14/Tic-Tac-Toe-bfs-dfs](https://github.com/Stevenhulse14/Tic-Tac-Toe-bfs-dfs).
It uses plain JavaScript, HTML and CSS. No frameworks or game libraries are used.

## How to run

Open `html-visualizer/index.html` in a browser, or open it with VS Code Live Server.
Press Start to begin. X goes first. Restart clears the board and starts another round.
The status shows the next player, a winner, or a draw. Moves are blocked before Start
and after the game ends.

Run BFS and Run DFS search from the board currently on the screen. Both buttons
show the number of unique board states visited, including the starting board.
Search does not change the game board.

## Three extra features

1. **Undo with a stack (menu 4):** Each move is pushed onto a stack. Undo pops the
   last move, clears its square and restores that player's turn. Undo also works
   after a win or draw and removes that round's score if it was counted.
2. **Scoreboard (menu 5):** Counts X wins, O wins and draws across rounds. Restart
   keeps the scores. Reset Scores clears them. Scores last until the page reloads.
3. **Highlight the winning line (menu 6):** The three winning squares turn green.
   Restart and Undo clear the highlight when there is no winner.

## BFS and DFS questions

### How is the visiting order different?

BFS uses a queue and visits boards level by level. It checks all boards one move
away before boards two moves away. DFS uses a stack and follows a path deeper
before exploring other paths. Both visit the same reachable boards, but in a
different order.

### Why is there a visited Set, and what is stored in it?

Different move orders can reach the same board. The visited Set stores a JSON
string for each board that has already been processed. This prevents counting
and expanding the same board more than once.

## Count checks

| Starting board | BFS | DFS |
| --- | ---: | ---: |
| Empty | 5478 | 5478 |
| x x - / - o o / - - - | 64 | 64 |

To make the sample board in the game, play X at top-left, O at center,
X at top-middle, and O at middle-right. Then run both searches.

## Files

- `html-visualizer/index.html`: game page and buttons
- `html-visualizer/index.js`: GameState, moves, status and the three features
- `html-visualizer/search.js`: board conversion and the class BFS/DFS algorithms
- `html-visualizer/style.css`: page styles and winning-line color
- `testingbfsdfs.js`: original class search example, runnable with Node
- `app.js`: original binary tree warm-up, not used by the game
