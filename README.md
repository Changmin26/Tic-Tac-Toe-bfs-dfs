# CISC 3130 Homework 5

Features:
- Undo: uses a stack to remove the last move and give the turn back.
- Scoreboard: counts X wins, O wins and draws. Restart keeps the scores; Reset Scores clears them.
- Winning line: highlights the three winning squares.

**1. How is the visiting order different?**

BFS uses a queue and visits boards level by level. DFS uses a stack and follows one path deeper before trying other paths. Both visit the same reachable states in a different order.

**2. Why use a visited Set, and what is stored in it?**

Different move orders can reach the same board, so the Set prevents processing and counting it again. It stores each visited board as a JSON string.
