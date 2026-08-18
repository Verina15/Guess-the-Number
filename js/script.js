// ==============================
// Game Settings
// ==============================

const maxNumber = 100;
const maxAttempts = 10;


// ==============================
// Game Variables
// ==============================

let secretNumber;
let attemptsLeft;
let guessesList = [];
let bestScore = localStorage.getItem("bestScore");


// ==============================
// HTML Elements
// ==============================

const guessInput = document.getElementById("user-guess");
const messageBox = document.getElementById("message-box");
const attemptsDisplay = document.getElementById("attempts-left");
const bestScoreDisplay = document.getElementById("best-score");
const guessHistory = document.getElementById("guess-history");
const submitBtn = document.getElementById("submit-btn");
const resetBtn = document.getElementById("reset-btn");


// ==============================
// Start Game
// ==============================

function startGame() {

    secretNumber =
        Math.floor(Math.random() * maxNumber) + 1;

    attemptsLeft = maxAttempts;

    guessesList = [];

    attemptsDisplay.textContent = attemptsLeft;

    bestScoreDisplay.textContent =
        bestScore || "-";

    messageBox.innerHTML =
        "Guess a number between 1 and 100";

    guessHistory.innerHTML =
        '<span class="no-history">None yet</span>';

    guessInput.value = "";

    guessInput.disabled = false;

    submitBtn.disabled = false;

    resetBtn.style.display = "none";

    guessInput.focus();
}


// ==============================
// Input: Numbers Only
// ==============================

guessInput.addEventListener("input", function () {

    this.value =
        this.value.replace(/[^0-9]/g, "");

});


// ==============================
// Handle Guess
// ==============================

function handleGuess(event) {

    event.preventDefault();


    // Check if input is empty

    if (guessInput.value.trim() === "") {

        messageBox.textContent =
            "Please enter a number.";

        guessInput.focus();

        return;
    }


    // Convert input to Number

    const guess =
        Number(guessInput.value);


    // Check number range

    if (guess < 1 || guess > maxNumber) {

        messageBox.textContent =
            "Please enter a number between 1 and 100.";

        guessInput.focus();

        return;
    }


    // Check repeated guess

    if (guessesList.includes(guess)) {

        messageBox.textContent =
            "You already guessed this number.";

        guessInput.focus();

        return;
    }


    // Add guess to list

    guessesList.push(guess);


    // Decrease attempts

    attemptsLeft--;

    attemptsDisplay.textContent =
        attemptsLeft;


    // Update history

    updateHistory(guess);


    // Check if correct

    if (guess === secretNumber) {

        const score =
            maxAttempts - attemptsLeft;

        messageBox.innerHTML =
            '<i class="fa-solid fa-award"></i> ' +
            "Correct! The secret number was " +
            secretNumber +
            ".";

        updateBestScore(score);

        endGame();

        return;
    }


    // Check if guess is too low

    if (guess < secretNumber) {

        messageBox.innerHTML =
            '<i class="fa-solid fa-arrow-up"></i> ' +
            "Too low! Try a higher number.";
    }


    // Check if guess is too high

    else {

        messageBox.innerHTML =
            '<i class="fa-solid fa-arrow-down"></i> ' +
            "Too high! Try a lower number.";
    }


    // Check Game Over

    if (attemptsLeft === 0) {

        messageBox.innerHTML =
            '<i class="fa-solid fa-face-sad-tear"></i> ' +
            "Game Over! The secret number was " +
            secretNumber +
            ".";

        endGame();

        return;
    }


    // Clear input

    guessInput.value = "";

    guessInput.focus();
}


// ==============================
// Update Guess History
// ==============================

function updateHistory(guess) {

    const noHistory =
        guessHistory.querySelector(".no-history");

    if (noHistory) {

        noHistory.remove();
    }

    const guessItem =
        document.createElement("span");

    guessItem.textContent =
        guess;

    guessHistory.appendChild(guessItem);
}


// ==============================
// Update Best Score
// ==============================

function updateBestScore(score) {

    if (
        bestScore === null ||
        score < Number(bestScore)
    ) {

        bestScore = score;

        localStorage.setItem(
            "bestScore",
            bestScore
        );

        bestScoreDisplay.textContent =
            bestScore;
    }
}


// ==============================
// End Game
// ==============================

function endGame() {

    guessInput.disabled = true;

    submitBtn.disabled = true;

    resetBtn.style.display = "block";
}


// ==============================
// Reset Game
// ==============================

function resetGame() {

    startGame();
}


// ==============================
// Button Events
// ==============================

submitBtn.addEventListener(
    "click",
    handleGuess
);

resetBtn.addEventListener(
    "click",
    resetGame
);


// ==============================
// Start the Game
// ==============================

startGame();