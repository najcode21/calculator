const display = document.getElementById("display");

let currentInput = "0";
let previousValue = null;
let operator = null;
let startNewNumber = false;
let hasError = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function clearAll() {
  currentInput = "0";
  previousValue = null;
  operator = null;
  startNewNumber = false;
  hasError = false;
  updateDisplay();
}

function showError() {
  currentInput = "Error";
  previousValue = null;
  operator = null;
  startNewNumber = true;
  hasError = true;
  updateDisplay();
}

function appendNumber(digit) {
  if (hasError) {
    clearAll();
  }

  if (startNewNumber) {
    currentInput = "0";
    startNewNumber = false;
  }

  if (digit === ".") {
    if (currentInput.includes(".")) {
      return;
    }
    currentInput += ".";
  } else if (currentInput === "0") {
    currentInput = digit;
  } else {
    if (currentInput.replace(".", "").length >= 12) {
      return;
    }
    currentInput += digit;
  }

  updateDisplay();
}

function operate(a, b, op) {
  if (op === "+") {
    return a + b;
  } else if (op === "−") {
    return a - b;
  } else if (op === "×") {
    return a * b;
  } else if (op === "÷") {
    if (b === 0) {
      return null;
    }
    return a / b;
  }
  return b;
}

function formatResult(value) {
  return String(Number(value.toPrecision(12)));
}

function chooseOperator(op) {
  if (hasError) {
    return;
  }

  if (operator !== null && !startNewNumber) {
    const result = operate(previousValue, parseFloat(currentInput), operator);
    if (result === null) {
      showError();
      return;
    }
    currentInput = formatResult(result);
    updateDisplay();
  }

  previousValue = parseFloat(currentInput);
  operator = op;
  startNewNumber = true;
}

function calculate() {
  if (hasError || operator === null) {
    return;
  }

  const result = operate(previousValue, parseFloat(currentInput), operator);

  if (result === null) {
    showError();
    return;
  }

  currentInput = formatResult(result);
  previousValue = null;
  operator = null;
  startNewNumber = true;
  updateDisplay();
}

function backspace() {
  if (hasError) {
    clearAll();
    return;
  }
  if (startNewNumber) {
    return;
  }
  currentInput = currentInput.slice(0, -1);
  if (currentInput === "") {
    currentInput = "0";
  }
  updateDisplay();
}

document.querySelectorAll(".number").forEach(function (button) {
  button.addEventListener("click", function () {
    appendNumber(button.textContent);
  });
});

document.querySelectorAll(".operator").forEach(function (button) {
  button.addEventListener("click", function () {
    chooseOperator(button.textContent);
  });
});

document.querySelector(".equals").addEventListener("click", calculate);
document.querySelector(".clear").addEventListener("click", clearAll);

document.addEventListener("keydown", function (event) {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === ".") {
    appendNumber(key);
  } else if (key === "+") {
    chooseOperator("+");
  } else if (key === "-") {
    chooseOperator("−");
  } else if (key === "*" || key === "x" || key === "X") {
    chooseOperator("×");
  } else if (key === "/") {
    chooseOperator("÷");
  } else if (key === "Enter" || key === "=") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "Escape" || key === "c" || key === "C") {
    clearAll();
  } else {
    return;
  }

  event.preventDefault();
});

updateDisplay();
