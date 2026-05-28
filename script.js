const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentValue = "0";
let previousValue = null;
let operator = null;
let waitingForNext = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(number) {
  if (waitingForNext) {
    currentValue = number;
    waitingForNext = false;
  } else {
    if (currentValue === "0" && number !== ".") {
      currentValue = number;
    } else if (number === "." && currentValue.includes(".")) {
      return;
    } else {
      currentValue += number;
    }
  }
}

function handleOperator(nextOperator) {
  const value = parseFloat(currentValue);
  if (operator && waitingForNext) {
    operator = nextOperator;
    return;
  }
  if (previousValue === null) {
    previousValue = value;
  } else if (operator) {
    const result = calculate(previousValue, value, operator);
    currentValue = `${parseFloat(result.toFixed(10))}`;
    previousValue = result;
  }
  operator = nextOperator;
  waitingForNext = true;
}

function calculate(first, second, operation) {
  if (operation === "add") return first + second;
  if (operation === "subtract") return first - second;
  if (operation === "multiply") return first * second;
  if (operation === "divide") return second === 0 ? "0" : first / second;
  return second;
}

function clearAll() {
  currentValue = "0";
  previousValue = null;
  operator = null;
  waitingForNext = false;
}

function handleEquals() {
  if (operator === null || waitingForNext) return;
  const result = calculate(previousValue, parseFloat(currentValue), operator);
  currentValue = `${parseFloat(result.toFixed(10))}`;
  previousValue = null;
  operator = null;
  waitingForNext = true;
}

function toggleSign() {
  if (currentValue === "0") return;
  currentValue = currentValue.startsWith("-") ? currentValue.slice(1) : `-${currentValue}`;
}

function applyPercent() {
  currentValue = `${parseFloat((parseFloat(currentValue) / 100).toFixed(10))}`;
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const number = button.dataset.number;
    const action = button.dataset.action;

    if (number !== undefined) {
      inputNumber(number);
      updateDisplay();
      return;
    }

    switch (action) {
      case "clear":
        clearAll();
        break;
      case "toggle-sign":
        toggleSign();
        break;
      case "percent":
        applyPercent();
        break;
      case "add":
      case "subtract":
      case "multiply":
      case "divide":
        handleOperator(action);
        break;
      case "equals":
        handleEquals();
        break;
      default:
        break;
    }

    updateDisplay();
  });
});

updateDisplay();
