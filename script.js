'use strict';
// variables
const checkBtn = document.querySelector('.check');
const guessValue = document.querySelector('.guess');
const message = document.querySelector('.message');
const scoreDom = document.querySelector('.score');
const body = document.querySelector('body');
const number = document.querySelector('.number');
const highscoredom = document.querySelector('.highscore');
const again = document.querySelector('.again');
let guessNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
// event
checkBtn.addEventListener('click', function () {
  const guess = Number(guessValue.value);
  // when any number in input
  if (!guess) {
    message.textContent = `you don't enter any number`;
    //   when guess incorrect
  } else if (guess !== guessNumber) {
    message.textContent = guess > guessNumber ? 'too high' : 'too low';
    if (score > 1) {
      score--;
      scoreDom.textContent = score;
    } else {
      scoreDom.textContent = '0';
      message.textContent = 'you lost';
    }
    //   when guess is correct
  } else if (guess === guessNumber) {
    message.textContent = 'you win';
    body.style.backgroundColor = '#FFC107';
    number.textContent = guessNumber;

    if (score > highscore) {
      highscore = score;
      highscoredom.textContent = highscore;
    }
  }
});
// again button
again.addEventListener('click', function () {
  guessNumber = Math.trunc(Math.random() * 20) + 1;
  score = 20;
  message.textContent = 'start guessing...';
  number.textContent = '?';
  body.style.background = '#222';
  scoreDom.textContent = score;
  guessValue.value = ' ';
});
