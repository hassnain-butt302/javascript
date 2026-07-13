const choices = ['rock', 'paper', 'scissors'];
let playerScore = 0;
let computerScore = 0;
const isNode = typeof window === 'undefined' && typeof process !== 'undefined';
let rl;

if (isNode) {
  const readline = require('readline');
  rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function getComputerChoice() {
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

function getResult(player, computer) {
  if (player === computer) return 'tie';
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    return 'win';
  }
  return 'lose';
}

function displayResult(result, playerChoice, computerChoice) {
  const message = result === 'tie' ? 'It is a tie!' : result === 'win' ? 'You win!' : 'You lose!';

  if (result === 'win') {
    playerScore += 1;
  } else if (result === 'lose') {
    computerScore += 1;
  }

  if (typeof document === 'undefined') {
    console.log(`You chose: ${playerChoice}`);
    console.log(`Computer chose: ${computerChoice}`);
    console.log(message);
    console.log(`Score: You ${playerScore} - Computer ${computerScore}`);
    return;
  }

  const playerEl = document.getElementById('player-choice');
  const computerEl = document.getElementById('computer-choice');
  const resultEl = document.getElementById('game-result');
  const statusEl = document.getElementById('game-status');
  const playerScoreEl = document.getElementById('player-score');
  const computerScoreEl = document.getElementById('computer-score');

  if (playerEl) playerEl.textContent = `You chose: ${playerChoice}`;
  if (computerEl) computerEl.textContent = `Computer chose: ${computerChoice}`;
  if (resultEl) resultEl.textContent = message;
  if (statusEl) statusEl.textContent = 'Choose rock, paper, or scissors to play again.';
  if (playerScoreEl) playerScoreEl.textContent = playerScore;
  if (computerScoreEl) computerScoreEl.textContent = computerScore;
}

function playRound(playerChoice) {
  if (!choices.includes(playerChoice)) {
    return { error: 'Invalid choice. Please choose rock, paper, or scissors.' };
  }

  const computerChoice = getComputerChoice();
  const result = getResult(playerChoice, computerChoice);
  displayResult(result, playerChoice, computerChoice);
  return { playerChoice, computerChoice, result };
}

function setupBrowserGame() {
  if (typeof document === 'undefined') return;

  const buttons = document.querySelectorAll('.choice');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const playerChoice = button.dataset.rpsChoice;
      playRound(playerChoice);
    });
  });
}

function askPlayer() {
  if (!isNode || !rl) return;

  rl.question('Choose rock, paper, or scissors: ', (answer) => {
    const playerChoice = answer.trim().toLowerCase();
    if (!choices.includes(playerChoice)) {
      console.log('Invalid choice. Please type rock, paper, or scissors.');
      return askPlayer();
    }

    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    console.log(`You chose: ${playerChoice}`);
    console.log(`Computer chose: ${computerChoice}`);

    if (result === 'tie') {
      console.log('It is a tie!');
    } else if (result === 'win') {
      console.log('You win!');
    } else {
      console.log('You lose!');
    }

    rl.question('Play again? (y/n): ', (playAgain) => {
      if (playAgain.trim().toLowerCase().startsWith('y')) {
        askPlayer();
      } else {
        console.log('Thanks for playing!');
        rl.close();
      }
    });
  });
}

if (isNode) {
  console.log('Rock Paper Scissors');
  askPlayer();
} else {
  window.playRound = playRound;
  window.setupRPSGame = setupBrowserGame;
  document.addEventListener('DOMContentLoaded', setupBrowserGame);
}
