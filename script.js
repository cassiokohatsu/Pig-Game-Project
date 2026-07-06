'use strict';

const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
const dice = document.querySelector('.dice');
const rollButton = document.querySelector('.btn--roll');
const holdButton = document.querySelector('.btn--hold');
const newGameButton = document.querySelector('.btn--new');
const howToPlayButton = document.querySelector('.btn--how-to-play');
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const closeModalButton = document.querySelector('.close');

let diceNumber = 0;
let currentScore = 0;
let currentScore0 = document.getElementById('current--0');
let currentScore1 = document.getElementById('current--1');
let score0 = document.getElementById('score--0');
let score1 = document.getElementById('score--1');

rollButton.addEventListener('click', function() {
    diceNumber = Math.trunc(Math.random() * 6) + 1;
    dice.src = `dice-${diceNumber}.png`;
    if (diceNumber === 1) {
        currentScore = 0;
        switchPlayer();
        resetCurrentScore();
    } else {
        currentScore += diceNumber;
        changeCurrentScore();
    }
});
 
holdButton.addEventListener('click', function () {
        if (player0.classList.contains('player--active')) {
            score0.textContent = Number(score0.textContent) + currentScore;
            if (score0.textContent >= 100) {
                winGame();
            }
        } else {
            score1.textContent = Number(score1.textContent) + currentScore;
            if (score1.textContent >= 100) {
                winGame();
            }
        }
        resetCurrentScore();
        switchPlayer();
});

howToPlayButton.addEventListener('click', () => {
   controlModal();
});

closeModalButton.addEventListener('click', () => {
    controlModal();
});

overlay.addEventListener('click', () => {
    controlModal();
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('modal-active')) {
        controlModal();
    };  
});

// Evento ao clicar no botão "New Game", chama a função resetGame para reiniciar o jogo
newGameButton.addEventListener('click', resetGame);

// Função para alternar o jogador ativo
function switchPlayer() {
    player0.classList.toggle('player--active');
    player1.classList.toggle('player--active');
}

// Função para atualizar o placar do jogador ativo
function changeCurrentScore() {
    if (player0.classList.contains('player--active')) {
        currentScore0.textContent = currentScore;
    } else {
        currentScore1.textContent = currentScore;
    }
}

// Função para resetar o placar atual
function resetCurrentScore() {
    currentScore = 0;
    currentScore0.textContent = 0;
    currentScore1.textContent = 0;
}

// Função para resetar o jogo
function resetGame() {
    score0.textContent = 0;
    score1.textContent = 0;
    player0.classList.remove('player--winner', 'name');
    player1.classList.remove('player--winner', 'name');
    resetCurrentScore();
    enableButtons();
    if (!player0.classList.contains('player--active')) {
        switchPlayer();
    }
}

function winGame() {
    if (score0.textContent >= 100) {
        player0.classList.add('player--winner', 'name');
        player1.classList.remove('player--active');
    } else {
        player1.classList.add('player--winner', 'name');
        player0.classList.remove('player--active');
    }
    disableButtons();
}

function disableButtons() {
    rollButton.disabled = true;
    holdButton.disabled = true;
}

function enableButtons() {
    rollButton.disabled = false;
    holdButton.disabled = false;
}

function controlModal() {
    modal.classList.toggle('modal-active');
    overlay.classList.toggle('modal-active');
}
