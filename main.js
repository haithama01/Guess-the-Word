// Setting game name
let gameName = "Guess The Word";

document.title = gameName;
document.querySelector("h1").innerHTML = gameName;

document.querySelector("footer").innerHTML = `${new Date().getFullYear()} &copy ${gameName} is created by Haitham`;

// Setting of game

let numbersOfTries = 8;
let numbersOfLetters = 6;
let currentTry = 1;
let numberOfHints = 2;

// Manage Words 
let wordToGuess = "";
const words = ["Create", "Update", "Delete", "Master", "Branch", "Mainly", "Elzero", "School"];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
let messageArea = document.querySelector(".message");
console.log(wordToGuess)

// Mange Hints
document.querySelector(".hint span").innerHTML = numberOfHints;
const getHintButton = document.querySelector(".hint");
getHintButton.addEventListener("click", getHint);



function generateInputs() {
    const inputsContainer = document.querySelector(".inputs");
    for (let i = 1; i <= numbersOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>Try ${i}</span>`;
        if (i !== 1) tryDiv.classList.add(`disabled-inputs`);
        for (let j = 1; j <= numbersOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess${i}-letter-${j}`
            input.maxLength = 1;
            tryDiv.appendChild(input);
        }
        inputsContainer.appendChild(tryDiv);
    }
    inputsContainer.children[0].children[1].focus();

    // Disable all inputs exepect one.
    const inputsInDisableDiv = document.querySelectorAll(".disabled-inputs input");

    inputsInDisableDiv.forEach(input => { input.disabled = true });
    const inputs = document.querySelectorAll("input");
    inputs.forEach((input,index) => {
        input.addEventListener("input", function () {
            this.value = this.value.toUpperCase();
            // console.log(index)
            const nextInput = inputs[index + 1];
            if (nextInput) nextInput.focus();
        });
        input.addEventListener("keydown", function (event) {
            const currentIndex = Array.from(inputs).indexOf(event.target);
            if (event.key === "ArrowRight") {
                const nextInput = currentIndex + 1;
                if (nextInput < inputs.length) inputs[nextInput].focus();
            }
            if (event.key === "ArrowLeft") {
                const prevInput = currentIndex - 1;
                if (prevInput >= 0) inputs[prevInput].focus();
            }
            // console.log(currentInput);
            //  console.log(event);
        });

    })
}

const guessButton = document.querySelector(".check");

guessButton.addEventListener("click", handleGuess)

function handleGuess() {
    let succsessGuess = true;
    for (let i = 1; i <= numbersOfLetters; i++) {
        const inputField = document.querySelector(`#guess${currentTry}-letter-${i}`);
        const letter = inputField.value.toLowerCase();
        const acctualLetter = wordToGuess[i - 1];

        // Game Logic

        if (letter === acctualLetter) {
            inputField.classList.add("yes-in-place");
        }
        else if (wordToGuess.includes(letter) && letter !== "") {
            inputField.classList.add("not-in-place");
            succsessGuess = false;
        }
        else {
            inputField.classList.add("no");
            succsessGuess = false;
        }


    }

    // Check If User Win or Lose

    if (succsessGuess) {
        messageArea.innerHTML = `You Win And The Word Is <span>${wordToGuess}</span>`;
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => {
            tryDiv.classList.add("disabled-inputs")
        });
        guessButton.disabled = true;
        getHintButton.disabled = true;
    }
    else {
        inputsInDisableDiv = document.querySelector(`.try-${currentTry}`);
        inputsInDisableDiv.classList.toggle("disabled-inputs");
        const currentTryInputs = document.querySelectorAll(`.try-${currentTry} input`)
        currentTryInputs.forEach(input => {
            input.disabled = true;
        });
        ++currentTry;
        inputsInDisableDiv = document.querySelector(`.try-${currentTry}`);
        const enableInput = document.querySelectorAll(`.try-${currentTry} input`)
        enableInput.forEach(input => {
            input.disabled = false;
        });
        let el = document.querySelector(`.try-${currentTry}`);
        if (el) {
        inputsInDisableDiv.classList.toggle("disabled-inputs");
        enableInput[0].focus();
        }
        else {
            guessButton.disabled = true;
            getHintButton.disabled = true;
            messageArea.innerHTML = `You Lose And The Word Is <span>${wordToGuess}</span>`;
        }
    }
    
}

function getHint() {
    if (numberOfHints > 0) {
        numberOfHints--;
        document.querySelector(".hint span").innerHTML = numberOfHints;
    }
    if (numberOfHints === 0) {
        getHintButton.disabled = true;
    }

    const enabledInput = document.querySelectorAll("input:not([disabled])");
    // const enabledInput = document.querySelectorAll(".inputs > div:not(.disabled-inputs) input");
    const emptyEnabedInputs = Array.from(enabledInput).filter((input) => input.value === "" );
    // console.log(emptyEnabedInputs)
    if (emptyEnabedInputs.length > 0) {
        const randomIndex = Math.floor(emptyEnabedInputs.length * Math.random());
        const randomInput = emptyEnabedInputs[randomIndex];
        const indexToFill = Array.from(enabledInput).indexOf(randomInput);
        if (indexToFill !== -1) {
            randomInput.value = wordToGuess[indexToFill].toUpperCase();
        }
    }
}

function handleBackSpace() {
    if (event.key === "Backspace") {
        const inputs = document.querySelectorAll("input:not([notdisabled])")
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);
        if (currentIndex > 0 ) {
            const currentInput = inputs[currentIndex];
            const prevInput = inputs[currentIndex - 1];
            currentInput.value = "";
            prevInput.value = "";
            prevInput.focus();
        }
    }
}

document.addEventListener("keydown", handleBackSpace);

window.onload = function () {
    generateInputs();
}