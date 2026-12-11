const expressionEl = document.getElementById("calc-expression");
const resultEl = document.getElementById("calc-result");
const keypad = document.querySelector(".calc-keypad");

let expression = "";
let justEvaluated = false;

const OPERATORS = new Set(["+", "−", "×", "÷", "%"]);

function tokenize(rawExpr) {
    const normalized = rawExpr
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    const tokens = [];
    let i = 0;

    while (i < normalized.length) {
        const ch = normalized[i];

        if (/\s/.test(ch)) {
            i += 1;
            continue;
        }

        if (/\d|\./.test(ch)) {
            let numStr = "";
            let dotCount = 0;

            while (i < normalized.length && /\d|\./.test(normalized[i])) {
                if (normalized[i] === ".") {
                    dotCount += 1;
                    if (dotCount > 1) {
                        throw new Error("SYNTAX");
                    }
                }
                numStr += normalized[i];
                i += 1;
            }

            const numVal = Number.parseFloat(numStr);
            if (Number.isNaN(numVal)) {
                throw new Error("SYNTAX");
            }
            tokens.push({ type: "number", value: numVal });
            continue;
        }

        if ("+-*/%()".includes(ch)) {
            tokens.push({ type: "op", value: ch });
            i += 1;
            continue;
        }

        throw new Error("SYNTAX");
    }

    return tokens;
}

function evaluateSafely(rawExpr) {
    const tokens = tokenize(rawExpr);
    if (tokens.length === 0) {
        return 0;
    }

    let pos = 0;

    function peek() {
        return tokens[pos] || null;
    }

    function consume() {
        const tok = tokens[pos];
        pos += 1;
        return tok;
    }

    function isFactorStart(tok) {
        return (
            tok !== null &&
            (tok.type === "number" || (tok.type === "op" && tok.value === "("))
        );
    }

    function parseExpression() {
        let left = parseTerm();

        while (
            peek() &&
            peek().type === "op" &&
            (peek().value === "+" || peek().value === "-")
        ) {
            const op = consume().value;
            const right = parseTerm();
            left = op === "+" ? left + right : left - right;
        }

        return left;
    }

    function parseTerm() {
        let left = parseUnary();

        while (peek()) {
            const next = peek();

            if (next.type === "op" && (next.value === "*" || next.value === "/")) {
                const op = consume().value;
                const right = parseUnary();
                if (op === "/") {
                    if (right === 0) {
                        throw new Error("DIV_ZERO");
                    }
                    left /= right;
                } else {
                    left *= right;
                }
            } else if (
                next.type === "op" &&
                next.value === "%" &&
                isFactorStart(tokens[pos + 1] || null)
            ) {
                consume();
                const right = parseUnary();
                if (right === 0) {
                    throw new Error("DIV_ZERO");
                }
                left %= right;
            } else if (next.type === "op" && next.value === "(") {
                const right = parseUnary();
                left *= right;
            } else {
                break;
            }
        }

        return left;
    }

    function parseUnary() {
        const next = peek();
        if (next && next.type === "op" && (next.value === "+" || next.value === "-")) {
            const op = consume().value;
            const val = parseUnary();
            return op === "-" ? -val : val;
        }
        return parsePostfix();
    }

    function parsePostfix() {
        let val = parsePrimary();

        while (
            peek() &&
            peek().type === "op" &&
            peek().value === "%" &&
            !isFactorStart(tokens[pos + 1] || null)
        ) {
            consume();
            val /= 100;
        }

        return val;
    }

    function parsePrimary() {
        const tok = peek();
        if (!tok) {
            throw new Error("SYNTAX");
        }

        if (tok.type === "number") {
            consume();
            return tok.value;
        }

        if (tok.type === "op" && tok.value === "(") {
            consume();
            const inner = parseExpression();
            const closing = peek();
            if (!closing || closing.type !== "op" || closing.value !== ")") {
                throw new Error("SYNTAX");
            }
            consume();
            return inner;
        }

        throw new Error("SYNTAX");
    }

    const value = parseExpression();
    if (pos !== tokens.length) {
        throw new Error("SYNTAX");
    }
    if (!Number.isFinite(value)) {
        throw new Error("DIV_ZERO");
    }

    return Number(value.toPrecision(12));
}

function formatDisplayExpression(expr) {
    return expr.replace(/([+−×÷])/g, " $1 ").replace(/\s+/g, " ").trim();
}

function updateScreen(resultText) {
    expressionEl.textContent = expression
        ? formatDisplayExpression(expression)
        : "\u00A0";
    if (resultText !== undefined) {
        resultEl.textContent = resultText;
    }
}

function appendValue(val) {
    const isBinaryOp = ["+", "−", "×", "÷"].includes(val);

    if (justEvaluated) {
        if (!OPERATORS.has(val)) {
            expression = "";
        }
        justEvaluated = false;
    }

    if (val === ".") {
        const parts = expression.split(/[+−×÷%()]/);
        const currentNumber = parts[parts.length - 1];
        if (currentNumber.includes(".")) {
            return;
        }
        if (currentNumber === "") {
            expression += "0";
        }
    }

    if (isBinaryOp) {
        if (expression === "" && val !== "−") {
            return;
        }
        const lastChar = expression.slice(-1);
        if (["+", "−", "×", "÷"].includes(lastChar)) {
            expression = expression.slice(0, -1) + val;
            updateScreen();
            return;
        }
    }

    expression += val;
    updateScreen(expression ? undefined : "0");
}

function toggleParenthesis() {
    if (justEvaluated) {
        expression = "";
        justEvaluated = false;
    }

    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const lastChar = expression.slice(-1);

    if (openCount > closeCount && /[\d)%]/.test(lastChar)) {
        expression += ")";
    } else {
        expression += "(";
    }

    updateScreen();
}

function clearAll() {
    expression = "";
    justEvaluated = false;
    updateScreen("0");
}

function calculateResult() {
    if (!expression) {
        updateScreen("0");
        return;
    }

    try {
        const answer = evaluateSafely(expression);
        expressionEl.textContent = formatDisplayExpression(expression);
        resultEl.textContent = String(answer);
        expression = String(answer).replace(/-/g, "−");
        justEvaluated = true;
    } catch (err) {
        resultEl.textContent =
            err.message === "DIV_ZERO" ? "Lỗi chia 0" : "Lỗi cú pháp";
        justEvaluated = true;
    }
}

keypad.addEventListener("click", (event) => {
    const btn = event.target.closest(".calc-btn");
    if (!btn) {
        return;
    }

    const { action, value } = btn.dataset;

    if (action === "clear") {
        clearAll();
    } else if (action === "paren") {
        toggleParenthesis();
    } else if (action === "equals") {
        calculateResult();
    } else if (value) {
        appendValue(value);
    }
});

document.addEventListener("keydown", (event) => {
    const { key } = event;

    if (/^\d$/.test(key) || key === "." || key === "%" || key === "+") {
        appendValue(key);
    } else if (key === "-") {
        appendValue("−");
    } else if (key === "*") {
        appendValue("×");
    } else if (key === "/") {
        event.preventDefault();
        appendValue("÷");
    } else if (key === "(" || key === ")") {
        if (justEvaluated) {
            expression = "";
            justEvaluated = false;
        }
        expression += key;
        updateScreen();
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculateResult();
    } else if (key === "Escape") {
        clearAll();
    } else if (key === "Backspace") {
        if (justEvaluated) {
            clearAll();
        } else {
            expression = expression.slice(0, -1);
            updateScreen(expression ? undefined : "0");
        }
    }
});
