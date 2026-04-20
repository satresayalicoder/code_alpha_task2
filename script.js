let display = document.getElementById("display");

// Add value
function append(value) {
  display.value += value;
}

// Clear
function clearDisplay() {
  display.value = "";
}

// Delete last
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate
function calculate() {
  try {
    let result = Function('"use strict"; return (' + display.value + ')')();

    let history = document.getElementById("history");
    history.innerHTML += `<div>${display.value} = ${result}</div>`;

    display.value = result;
  } catch {
    display.value = "Error";
  }
}

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("light");
}

// Keyboard support
document.addEventListener("keydown", function(e) {
  if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});

// Live Time
setInterval(() => {
  let now = new Date();
  document.getElementById("time").innerText =
    now.toLocaleTimeString();
}, 1000);