PROJECT TITLE: AI TIC-TAC-TOE ADVERSARIAL AGENT
TEAM MEMBERS
GARINE BHANU TEJASWI (RA2411056010120)
CHINTAMANENI SHRUTHI (RA2411056010080)
K. GNANESWARI (RA2411056010094)

REPOSITORY LINK
https://github.com/Bhanutejaswi230/AI-TicTacToe-Agent

APPLICATION DESCRIPTION
This application is a specialized AI Lab tool designed to demonstrate how an intelligent agent "thinks" during a competitive game. Unlike a standard game, this app provides a complete dashboard for observing AI search complexity and decision-making logic in real-time.
The application is built using a modern web interface divided into three main sections:
Configuration Panel: Allows the user to toggle between different types of AI agents and optimization settings.
Interactive Game Board: A 3x3 grid where the user plays against the AI.
Diagnostic Panel: A live data feed showing the internal metrics of the AI's search process.
CORE APPLICATION FEATURES
Agent Selection Logic:
The app features two distinct types of agents. The "Simple Reflex Agent" makes quick, random moves without planning. The "Rational Agent" uses deep search to ensure it never loses.
Performance Measure Visualization:
When the Rational Agent is active, the app displays grey "Utility Scores" in empty cells. These represent the mathematical values (Win = 10, Draw = 0, Loss = -10) the AI has assigned to each possible move.
Search Complexity Tracking:
The application includes a "Nodes Explored" counter. This shows exactly how many future game states the AI had to evaluate before deciding on its current move.
Optimization Engine:
Users can enable or disable "Alpha-Beta Pruning." This allows for a direct comparison of how many fewer nodes the AI needs to check when using advanced optimization techniques.
AI CONCEPTS (UNITS 1-3)
UNIT 1: PROBLEM SOLVING
The application formulates Tic-Tac-Toe as a Toy Problem. It defines the state space from an initial empty grid to a final terminal state (Win, Loss, or Draw).
UNIT 2: SEARCH ALGORITHMS
The agent treats the game as a Search Tree. It performs a systematic search through all possible board configurations to find the optimal path to victory.
UNIT 3: INTELLIGENT AGENTS
The system functions as a Rational Agent that maximizes its performance measure. It uses the Minimax algorithm for adversarial search and Alpha-Beta pruning for efficiency.
TECHNICAL SPECIFICATIONS
Structure: HTML5 was used to create the grid-based environment and dashboard.
Styling: CSS3 provides a clean, professional layout suitable for an academic presentation.
Logic: Vanilla JavaScript (no external libraries) is used to implement the recursive search tree and the Minimax engine.
HOW TO USE THE APPLICATION
Visit the GitHub repository link provided above.
Download the project files (index.html, script.js, and style.css).
Open "index.html" in any standard web browser.
Select "Rational Agent" from the dashboard to see the AI's unbeatable logic.
Watch the "Nodes Explored" count to understand the complexity of the AI's search.
