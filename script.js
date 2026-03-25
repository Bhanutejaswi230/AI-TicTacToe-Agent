let board = ["", "", "", "", "", "", "", "", ""];
const HUMAN = "X";
const AI = "O";
let nodesExplored = 0;
// Unit 1: Define Winning States (Goal Test)
const winConditions = [
    [0,1,2], [3,4,5], [6,7,8], // Rows
    [0,3,6], [1,4,7], [2,5,8], // Cols
    [0,4,8], [2,4,6]           // Diagonals
];
document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', handleHumanClick);
});
function handleHumanClick(e) {
    const index = e.target.getAttribute('data-index');
    if (board[index] === "" && !checkWinner(board)) {
        makeMove(index, HUMAN);
        
        if (!checkWinner(board) && board.includes("")) {
            document.getElementById('status').innerText = "AI is Thinking (Unit 3 Logic)...";
            // Small delay to let user see their move
            setTimeout(makeAIMove, 500); 
        } else {
            updateStatus();
        }
    }
}
function makeMove(index, player) {
    board[index] = player;
    const cell = document.querySelector(`[data-index='${index}']`);
    cell.innerText = player;
    cell.style.color = player === HUMAN ? "#2c3e50" : "#e74c3c";
}
// THE AI AGENT LOGIC
function makeAIMove() {
    nodesExplored = 0;
    const difficulty = document.getElementById('difficulty').value;
    const usePruning = document.getElementById('usePruning').checked;
    let moveIndex;
    clearGhostScores();
    if (difficulty === "easy") {
        // UNIT 3: SIMPLE REFLEX AGENT (Random choice, no look-ahead)
        let avail = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
        moveIndex = avail[Math.floor(Math.random() * avail.length)];
    } else {
        // UNIT 3: RATIONAL AGENT (Minimax with Alpha-Beta Pruning)
        let bestScore = -Infinity;
        
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = AI;
                // UNIT 2: Recursive Search Tree begins here
                let score = minimax(board, 0, false, -Infinity, Infinity, usePruning);
                board[i] = "";

                // INNOVATION: Show Internal Performance Measure (+10, 0, -10) in the UI
                showGhostScore(i, score);

                if (score > bestScore) {
                    bestScore = score;
                    moveIndex = i;
                }
            }
        }
    }
    makeMove(moveIndex, AI);
    document.getElementById('nodeCount').innerText = nodesExplored;
    updateStatus();
}

// UNIT 3: MINIMAX ALGORITHM (Adversarial Search)
function minimax(newBoard, depth, isMaximizing, alpha, beta, usePruning) {
    nodesExplored++; // UNIT 2: Tracking complexity
    if (checkSpecificWinner(newBoard, AI)) return 10 - depth;
    if (checkSpecificWinner(newBoard, HUMAN)) return depth - 10;
    if (!newBoard.includes("")) return 0;
    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = AI;
                let score = minimax(newBoard, depth + 1, false, alpha, beta, usePruning);
                newBoard[i] = "";
                bestScore = Math.max(score, bestScore);
                
                // UNIT 3: Alpha-Beta Pruning Optimization
                if (usePruning) {
                    alpha = Math.max(alpha, score);
                    if (beta <= alpha) break; 
                }
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = HUMAN;
                let score = minimax(newBoard, depth + 1, true, alpha, beta, usePruning);
                newBoard[i] = "";
                bestScore = Math.min(score, bestScore);
                
                if (usePruning) {
                    beta = Math.min(beta, score);
                    if (beta <= alpha) break;
                }
            }
        }
        return bestScore;
    }
}
function showGhostScore(index, score) {
    const cell = document.querySelector(`[data-index='${index}']`);
    if (cell.innerText === "") {
        // Creates a small label showing how the AI "values" this move
        cell.innerHTML = `<span style="font-size:12px; color:#bdc3c7; position:absolute; top:5px; left:5px;">Util:${score}</span>`;
    }
}
function clearGhostScores() {
    document.querySelectorAll('.cell').forEach(cell => {
        if (cell.innerText.includes("Util")) {
            cell.innerHTML = "";
        }
    });
}
function checkSpecificWinner(b, p) {
    return winConditions.some(c => c.every(i => b[i] === p));
}

function checkWinner(b) {
    return checkSpecificWinner(b, HUMAN) || checkSpecificWinner(b, AI);
}

function updateStatus() {
    if (checkSpecificWinner(board, AI)) {
        document.getElementById('status').innerText = "AI Wins! (Optimal Performance)";
        document.getElementById('status').style.color = "#e74c3c";
    } else if (checkSpecificWinner(board, HUMAN)) {
        document.getElementById('status').innerText = "You Won! (Unexpected)";
    } else if (!board.includes("")) {
        document.getElementById('status').innerText = "Draw! (Equilibrium reached)";
    } else {
        document.getElementById('status').innerText = "Your Turn (X)";
        document.getElementById('status').style.color = "#2c3e50";
    }
}
function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    document.querySelectorAll('.cell').forEach(c => {
        c.innerText = "";
        c.style.color = "#2c3e50";
    });
    document.getElementById('status').innerText = "Your Turn (X)";
    document.getElementById('status').style.color = "#2c3e50";
    document.getElementById('nodeCount').innerText = "0";
}