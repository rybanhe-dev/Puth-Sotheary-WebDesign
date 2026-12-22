// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// Number of chances
let chanceRemaining = 3;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");

// Hide a given element
function hide(element) {
    element.style.display = "none";
}

// Show a given element
function show(element) {
    element.style.display = "block";
}

// Display Game view
function showGame() {
    hide(lostView);
    hide(wonView);
    show(passwordView);

    passwordInput.value = "";
}

// Display Win View
function showWin() {
    hide(passwordView);
    hide(lostView);
    show(wonView);
}

// Display Lost View
function showLost() {
    hide(passwordView);
    hide(wonView);
    show(lostView);

    instructionLabel.textContent =
        "You have " + chanceRemaining + " chances remaining.";

    if (chanceRemaining <= 0) {
        hide(tryAgainButton);
    } else {
        show(tryAgainButton);
        tryAgainButton.textContent =
            "Try Again (" + chanceRemaining + ")";
    }
}

// Manage button click
function handleCheck() {

    if (chanceRemaining <= 0) {
        return;
    }

    let passwordEntered = passwordInput.value;

    if (passwordEntered === String(SECRET_CODE)) {

        showWin();

    } else {

        chanceRemaining--;
        showLost();
    }
}

// Handle Enter key
function handleEnterPasserord(event) {
    if (event.key === "Enter") {
        handleCheck();
    }
}

// MAIN   ---------------------------------------------------------
showGame();


 