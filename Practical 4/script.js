// Select input fields and result display using DOM methods
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultDisplay = document.getElementById("result");

// Select buttons
const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");

// Separate functions for each calculation
function add() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Enter both numbers";
        return;
    }
    resultDisplay.textContent = a + b;
}

function subtract() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Enter both numbers";
        return;
    }
    resultDisplay.textContent = a - b;
}

function multiply() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Enter both numbers";
        return;
    }
    resultDisplay.textContent = a * b;
}

function divide() {
    const a = parseFloat(num1Input.value);
    const b = parseFloat(num2Input.value);
    if (isNaN(a) || isNaN(b)) {
        resultDisplay.textContent = "Enter both numbers";
        return;
    }
    // Conditional statement to prevent division by zero
    if (b === 0) {
        resultDisplay.textContent = "Cannot divide by zero";
    } else {
        resultDisplay.textContent = a / b;
    }
}

// Event listeners to handle button clicks
addBtn.addEventListener("click", add);
subBtn.addEventListener("click", subtract);
mulBtn.addEventListener("click", multiply);
divBtn.addEventListener("click", divide);