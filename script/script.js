const display = document.getElementById('display');
const historyDiv = document.getElementById('history');
const themeToggle = document.getElementById('theme-toggle');
let current = '';
let resetNext = false;
let history = [];
function updateDisplay(value) {
  display.textContent = value;
}
function updateHistory(expr, result) {
  history.unshift(`${expr} = ${result}`);
  if (history.length > 10) history.pop();
  historyDiv.innerHTML = history.map(h => `<div>${h}</div>`).join('');
}

function evaluateExpression(expr) {
  try {
    expr = expr
      .replace(/π/g, Math.PI)
      .replace(/e/g, Math.E)
      .replace(/√/g, 'Math.sqrt')
      .replace(/sin/g, 'Math.sin')
      .replace(/cos/g, 'Math.cos')
      .replace(/tan/g, 'Math.tan')
      .replace(/log/g, 'Math.log10')
      .replace(/ln/g, 'Math.log');
    const result = Function(`return ${expr}`)();
    return Number.isFinite(result) ? result : 'Ошибка';
  } catch {
    return 'Ошибка';
  }
}

document.querySelectorAll('.btn').forEach(btn => {
  const number = btn.dataset.number;
  const action = btn.dataset.action;
  const func = btn.dataset.func;
  btn.addEventListener('click', () => {
    if (number !== undefined) {
      if (resetNext) {
        current = '';
        resetNext = false;
      }
      current += number;
      updateDisplay(current);
    }
    if (func !== undefined) {
      if (func === 'pow2') {
        current += '**2';
      } else if (func === 'recip') {
        current = `1/(${current})`;
      } else if (func === 'sqrt') {
        current += '√(';
      } else {
        current += `${func}(`;
      }
      updateDisplay(current);
    }

    if (action !== undefined) {
      if (action === 'clear') {
        current = '';
        updateDisplay('0');
      } else if (action === '=') {
        const result = evaluateExpression(current);
        updateHistory(current, result);
        updateDisplay(result);
        current = result.toString();
        resetNext = true;
      } else {
        if (resetNext) resetNext = false;
        current += action;
        updateDisplay(current);
      }
    }
  });
});
//Темная тема
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});
