const expressionEl = document.getElementById("calc-expression");
const resultEl = document.getElementById("calc-result");
const buttons = document.querySelectorAll(".calc-btn");

let expression = "";
let justCalculated = false;

function updateScreen(resultText) {
  expressionEl.textContent = expression || "\u00A0";
  if (resultText !== undefined) {
    resultEl.textContent = resultText;
  }
}

function clearAll() {
  expression = "";
  justCalculated = false;
  updateScreen("0");
}

function appendValue(value) {
  const operators = ["+", "−", "×", "÷"];

  if (justCalculated) {
    if (!operators.includes(value) && value !== "%") {
      expression = "";
    }
    justCalculated = false;
  }

  const lastChar = expression.slice(-1);
  if (operators.includes(value) && operators.includes(lastChar)) {
    expression = expression.slice(0, -1) + value;
    updateScreen();
    return;
  }

  expression += value;
  updateScreen();
}

function calculateResult() {
  if (expression === "") {
    updateScreen("0");
    return;
  }

  const jsExpr = expression
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/%/g, "/100");

  if (!/^[0-9+\-*/().\s]+$/.test(jsExpr)) {
    updateScreen("Lỗi cú pháp");
    justCalculated = true;
    return;
  }

  try {
    const answer = Function("return " + jsExpr)();

    if (!isFinite(answer)) {
      updateScreen("Lỗi chia 0");
    } else {
      const rounded = Number(answer.toPrecision(12));
      updateScreen(rounded);
      expression = String(rounded).replace(/-/g, "−");
    }
  } catch (error) {
    updateScreen("Lỗi cú pháp");
  }

  justCalculated = true;
}

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      clearAll();
    } else if (action === "equals") {
      calculateResult();
    } else if (value) {
      appendValue(value);
    }
  });
});

document.addEventListener("keydown", function (event) {
  const key = event.key;
  if (/^[0-9.()%]$/.test(key)) {
    appendValue(key);
  } else if (key === "+") {
    appendValue("+");
  } else if (key === "-") {
    appendValue("−");
  } else if (key === "*") {
    appendValue("×");
  } else if (key === "/") {
    event.preventDefault();
    appendValue("÷");
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    calculateResult();
  } else if (key === "Escape") {
    clearAll();
  } else if (key === "Backspace") {
    expression = expression.slice(0, -1);
    updateScreen();
  }
});
