(function () {
  const expressionEl = document.getElementById("expression");
  const resultEl = document.getElementById("result");
  const keypad = document.getElementById("keypad");

  let expr = "";
  let justEvaluated = false;

  function formatDisplay(raw) {
    return raw
      .replace(/\*/g, " × ")
      .replace(/\//g, " ÷ ")
      .replace(/\+/g, " + ")
      .replace(/-/g, " − ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function updateScreen(resText) {
    expressionEl.textContent = formatDisplay(expr);
    if (resText !== undefined) {
      resultEl.textContent = resText;
    } else {
      resultEl.textContent = expr ? formatDisplay(expr) : "0";
    }
  }

  function insertParen() {
    const openCount = (expr.match(/\(/g) || []).length;
    const closeCount = (expr.match(/\)/g) || []).length;
    const lastChar = expr.slice(-1);

    if (openCount > closeCount && /[0-9)%]/.test(lastChar)) {
      expr += ")";
    } else {
      if (/[0-9)]/.test(lastChar)) {
        expr += "*(";
      } else {
        expr += "(";
      }
    }
    justEvaluated = false;
    updateScreen();
  }

  function appendValue(val) {
    const isOp = /[+\-*/%]/.test(val);

    if (justEvaluated) {
      if (!isOp) {
        expr = "";
      }
      justEvaluated = false;
    }

    const lastChar = expr.slice(-1);

    if (val === ".") {
      const parts = expr.split(/[+\-*/()]/);
      const currentNum = parts[parts.length - 1];
      if (currentNum.includes(".")) return;
      if (!currentNum) expr += "0";
    }

    if (isOp && val !== "%") {
      if (!expr && val !== "-") return;
      if (/[+\-*/]/.test(lastChar)) {
        expr = expr.slice(0, -1) + val;
        updateScreen();
        return;
      }
    }

    expr += val;
    updateScreen();
  }

  function safeEvaluate(rawExpr) {
    // Thay thế phần trăm (ví dụ 50% -> (50/100))
    const normalized = rawExpr.replace(/(\d+(?:\.\d+)?)%/g, "($1/100)");
    if (!/^[0-9+\-*/().\s]+$/.test(normalized)) {
      throw new Error("Biểu thức không hợp lệ");
    }
    const fn = new Function("return (" + normalized + ")");
    const value = fn();
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("Lỗi phép chia");
    }
    return Math.round(value * 1e10) / 1e10;
  }

  function calculate() {
    if (!expr) return;
    try {
      const ans = safeEvaluate(expr);
      expressionEl.textContent = formatDisplay(expr);
      resultEl.textContent = String(ans);
      expr = String(ans);
      justEvaluated = true;
    } catch (e) {
      resultEl.textContent = "Lỗi";
      justEvaluated = true;
    }
  }

  function clearAll() {
    expr = "";
    justEvaluated = false;
    expressionEl.textContent = "";
    resultEl.textContent = "0";
  }

  keypad.addEventListener("click", function (event) {
    const btn = event.target.closest("button");
    if (!btn) return;

    const action = btn.dataset.action;
    const value = btn.dataset.value;

    if (action === "clear") {
      clearAll();
    } else if (action === "paren") {
      insertParen();
    } else if (action === "equal") {
      calculate();
    } else if (value) {
      appendValue(value);
    }
  });

  document.addEventListener("keydown", function (event) {
    const key = event.key;
    if (/^[0-9.+\-*/%]$/.test(key)) {
      appendValue(key);
    } else if (key === "(" || key === ")") {
      insertParen();
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
      clearAll();
    } else if (key === "Backspace") {
      expr = expr.slice(0, -1);
      updateScreen();
    }
  });
})();
