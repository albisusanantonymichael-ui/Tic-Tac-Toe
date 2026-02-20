const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const resetScoresBtn = document.getElementById('resetScores');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const resultScreen = document.getElementById('resultScreen');
const resultMessage = document.getElementById('resultMessage');
const newGameBtn = document.getElementById('newGame');

let board = Array(9).fill(null);
let current = 'X';
let running = true;
let scores = { X: 0, O: 0 };

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function renderBoard(){
  boardEl.innerHTML = '';
  board.forEach((cell, idx) =>{
    const div = document.createElement('button');
    div.className = 'cell ' + (cell ? cell.toLowerCase() : 'empty');
    div.dataset.index = idx;
    div.textContent = cell || '';
    if(!cell) div.addEventListener('click', onCellClick, {passive:true});
    boardEl.appendChild(div);
  });
}

function onCellClick(e){
  if(!running) return;
  const i = Number(e.currentTarget.dataset.index);
  if(board[i]) return;
  board[i] = current;
  checkGame();
  if(running){
    current = (current === 'X') ? 'O' : 'X';
    statusEl.textContent = `${current}'s turn`;
  }
  renderBoard();
}

function checkGame(){
  for(const combo of wins){
    const [a,b,c] = combo;
    if(board[a] && board[a] === board[b] && board[a] === board[c]){
      running = false;
      statusEl.textContent = `${board[a]} wins!`;
      showResult(`${board[a]} Wins!`);
      scores[board[a]]++;
      updateScores();
      highlightWinner(combo);
      return;
    }
  }
  if(board.every(Boolean)){
    running = false;
    statusEl.textContent = `It's a draw`;
    showResult(`It's a Draw!`);
  }
}

function highlightWinner(combo){
  combo.forEach(i =>{
    const cell = boardEl.querySelector(`[data-index='${i}']`);
    if(cell) cell.classList.add('winner');
  });
}

function updateScores(){
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
}

function restart(){
  board = Array(9).fill(null);
  running = true;
  current = 'X';
  statusEl.textContent = `${current}'s turn`;
  renderBoard();
}

function resetScores(){
  scores = { X:0, O:0 };
  updateScores();
}

function showResult(message){
  resultMessage.textContent = message;
  resultScreen.classList.remove('hidden');
}

function hideResult(){
  resultScreen.classList.add('hidden');
  restart();
}

restartBtn.addEventListener('click', restart);
resetScoresBtn.addEventListener('click', ()=>{ resetScores(); restart(); });
newGameBtn.addEventListener('click', hideResult);

renderBoard();
updateScores();