## EX-6 Design of a Standard Calculator

# AIM:

To design a web application for a standard calculator with minimum five operations using JavaScript.

# AIM:
To design a web application for a standard calculator with minimum of five operations using JavaScript.

# DESIGN STEPS:

Step 1:
Clone the github repository.

Step 2:
Change settings.py file to allow request from all hosts.

Step 3:
Use CSS to create attractive colors.

Step 4:
Write a JavaScript program to implement five different operations.

Step 5:
Validate the HTML and CSS code.

Step 6:
Publish the website in Localhost.

# PROGRAM :
index.html

{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Standard Calculator</title>
    <link rel="stylesheet" href="{% static 'style.css' %}">
</head>
<body>

    <div class="calculator">
        <h1>Standard Calculator</h1>

        <input type="text" id="display"
               placeholder="0" readonly>

        <div class="buttons">
            <button data-action="clear">C</button>
            <button data-action="delete">DEL</button>
            <button data-operator="%">%</button>
            <button data-operator="/">÷</button>

            <button data-number="7">7</button>
            <button data-number="8">8</button>
            <button data-number="9">9</button>
            <button data-operator="*">×</button>

            <button data-number="4">4</button>
            <button data-number="5">5</button>
            <button data-number="6">6</button>
            <button data-operator="-">−</button>

            <button data-number="1">1</button>
            <button data-number="2">2</button>
            <button data-number="3">3</button>
            <button data-operator="+">+</button>

            <button data-number="0">0</button>
            <button data-number=".">.</button>
            <button data-action="calculate" class="equal">=</button>
        </div>
    </div>

    <script src="{% static 'script.js' %}"></script>
</body>
</html>

style.css

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #141e30, #243b55);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
}

.calculator {
    background: #202b3c;
    padding: 25px;
    border-radius: 18px;
    width: 340px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
}

h1 {
    color: white;
    text-align: center;
    font-size: 23px;
    margin-bottom: 20px;
}

#display {
    width: 100%;
    height: 65px;
    margin-bottom: 18px;
    padding: 12px;
    border: none;
    border-radius: 10px;
    background: #101820;
    color: white;
    font-size: 28px;
    text-align: right;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    height: 55px;
    border: none;
    border-radius: 10px;
    background: #34465e;
    color: white;
    font-size: 20px;
    cursor: pointer;
}

button:hover {
    background: #526b89;
}

button[data-operator] {
    background: #e67e22;
}

button[data-action="clear"],
button[data-action="delete"] {
    background: #c0392b;
}

button.equal {
    background: #27ae60;
    grid-column: span 2;
}

button:active {
    transform: scale(0.95);
}

script.js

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

# OUTPUT:
![alt text](<fwad exp-6 diagram-1.png>)
![alt text](<fwad exp-6 diagram-2.png>)
# RESULT:
The program for designing a standard calculator using HTML, CSS, and JavaScript is executed successfully.
