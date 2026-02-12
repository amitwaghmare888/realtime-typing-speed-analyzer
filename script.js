const RANDOM_QUOTES = [
    "The quick brown fox jumps over the lazy dog.",
    "To be or not to be, that is the question.",
    "All that glitters is not gold.",
    "A journey of a thousand miles begins with a single step.",
    "Coding is not just about code, it is about solving problems.",
    "Javascript is the language of the web."
];

const quoteDisplayElement = document.getElementById('quote-display');
const quoteInputElement = document.getElementById('quote-input');
const timerElement = document.getElementById('timer');
const wpmElement = document.getElementById('wpm');
const accElement = document.getElementById('accuracy');
const restartBtn = document.getElementById('restart-btn');

let startTime;
let timerInterval;
let isTimerStarted = false;

quoteInputElement.addEventListener('input', () => {
    const arrayQuote = quoteDisplayElement.querySelectorAll('span');
    const arrayValue = quoteInputElement.value.split('');
    let correct = true;
    let correctChars = 0;

    if (!isTimerStarted && arrayValue.length > 0) {
        startTimer();
        isTimerStarted = true;
    }

    arrayQuote.forEach((characterSpan, index) => {
        const character = arrayValue[index];

        if (character == null) {
            characterSpan.classList.remove('correct');
            characterSpan.classList.remove('incorrect');
            correct = false;
        } else if (character === characterSpan.innerText) {
            characterSpan.classList.add('correct');
            characterSpan.classList.remove('incorrect');
            correctChars++;
        } else {
            characterSpan.classList.remove('correct');
            characterSpan.classList.add('incorrect');
            correct = false;
        }
    });

    if (arrayValue.length > 0) {
        const accuracy = Math.round((correctChars / arrayValue.length) * 100);
        accElement.innerText = `${accuracy}%`;
    }

    if (correct && arrayValue.length === arrayQuote.length) {
        clearInterval(timerInterval);
        quoteInputElement.disabled = true;
        restartBtn.innerText = "Test Complete! Play Again?";
    }
});

function getRandomQuote() {
    return RANDOM_QUOTES[Math.floor(Math.random() * RANDOM_QUOTES.length)];
}

function renderNewQuote() {
    const quote = getRandomQuote();
    quoteDisplayElement.innerHTML = '';
    
    quote.split('').forEach(character => {
        const characterSpan = document.createElement('span');
        characterSpan.innerText = character;
        quoteDisplayElement.appendChild(characterSpan);
    });

    quoteInputElement.value = '';
    quoteInputElement.disabled = false;
    quoteInputElement.focus();
    
    startTime = null;
    isTimerStarted = false;
    timerElement.innerText = "0s";
    wpmElement.innerText = "0";
    accElement.innerText = "100%";
    restartBtn.innerText = "⟳ Restart Test";
    
    clearInterval(timerInterval);
}

function startTimer() {
    timerElement.innerText = "0s";
    startTime = new Date();
    
    timerInterval = setInterval(() => {
        const timeInSeconds = Math.floor((new Date() - startTime) / 1000);
        timerElement.innerText = timeInSeconds + "s";
        
        const wordsTyped = quoteInputElement.value.length / 5;
        const minutes = timeInSeconds / 60;
        const wpm = Math.floor(wordsTyped / minutes);
        
        if (isFinite(wpm) && wpm > 0) {
            wpmElement.innerText = wpm;
        }
    }, 1000);
}

renderNewQuote();

document.addEventListener('click', () => {
    if (!quoteInputElement.disabled) {
        quoteInputElement.focus();
    }
});