
const display = document.getElementById("display");

let firstNumber = "";
let operator = "";
let waitingForSecondNumber = false;

function appendNumber(number) {
    if (waitingForSecondNumber) {
        display.value = "";
        waitingForSecondNumber = false;
    }

    if (number === "." && display.value.includes(".")) {
        return;
    }

    display.value += number;
}

function chooseOperator(selectedOperator) {
    if (display.value === "") return;

    if (operator && !waitingForSecondNumber) {
        calculate();
    }

    firstNumber = display.value;
    operator = selectedOperator;
    waitingForSecondNumber = true;
}

function calculate() {
    if (firstNumber === "" || operator === "" || display.value === "") {
        return;
    }

    const secondNumber = Number(display.value);
    const first = Number(firstNumber);
    let result;

    switch (operator) {
        case "+":
            result = first + secondNumber;
            break;
        case "-":
            result = first - secondNumber;
            break;
        case "*":
            result = first * secondNumber;
            break;
        case "/":
            result = secondNumber === 0
                ? "Cannot divide by zero"
                : first / secondNumber;
            break;
        case "%":
            result = secondNumber === 0
                ? "Cannot divide by zero"
                : first % secondNumber;
            break;
    }

    display.value = typeof result === "number"
        ? String(Number(result.toFixed(8)))
        : result;

    firstNumber = "";
    operator = "";
    waitingForSecondNumber = true;
}

function clearDisplay() {
    display.value = "";
    firstNumber = "";
    operator = "";
    waitingForSecondNumber = false;
}

function deleteLast() {
    if (!waitingForSecondNumber) {
        display.value = display.value.slice(0, -1);
    }
}

// Connect calculator buttons
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperator(button.dataset.operator);
    });
});

document.querySelector('[data-action="calculate"]')
    .addEventListener("click", calculate);

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearDisplay);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteLast);
