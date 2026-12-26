
let num1 = "";
let num2 = "";
let operator = "";
let result;

let nums = document.querySelectorAll(".buttons .num");
let opts = document.querySelectorAll(".buttons .opt");
let AC = document.querySelector(".buttons .AC");
let DEL = document.querySelector(".buttons .del");
let p = document.querySelector(".display p");
let eql = document.querySelector(".eql");

let calculated = false;

// Update display
function updateDisplay() {
  p.textContent = num1 + operator + num2;
  p.scrollLeft = p.scrollWidth;
}

// Number buttons
nums.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let num = e.currentTarget.textContent.trim();

    if (calculated) {
      clearAll();
    }

    if (operator === "") {
      num1 += num;
    } else {
      num2 += num;
    }

    updateDisplay();
  });
});

// Operator buttons
opts.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let opt = e.currentTarget.textContent.trim();

    if (num1 === "" || num2 !== "") return;

    calculated = false;

    if (operator === "*" && opt === "*") {
      operator = "**";
    } else {
      operator = opt;
    }

    updateDisplay();
  });
});

// AC button
function clearAll() {
  num1 = "";
  num2 = "";
  operator = "";
  result = undefined;
  calculated = false;

  updateDisplay();
}

AC.addEventListener("click", clearAll);

// Delete button
DEL.addEventListener("click", () => {
  if (num2 !== "") {
    num2 = num2.slice(0, -1);
  } else if (operator !== "") {
    operator = operator.slice(0, -1);
  } else {
    num1 = num1.slice(0, -1);
  }

  calculated = false;
  updateDisplay();
});

// Equal button
eql.addEventListener("click", () => {
  if (num1 === "" || num2 === "" || operator === "") {
    return;
  }

  let a = Number(num1);
  let b = Number(num2);

  switch (operator) {
    case "+":
      result = a + b;
      break;

    case "-":
      result = a - b;
      break;

    case "*":
      result = a * b;
      break;

    case "/":
      result = a / b;
      break;

    case "%":
      result = a % b;
      break;

    case "**":
      result = a ** b;
      break;

    default:
      return;
  }

  num1 = String(result);
  num2 = "";
  operator = "";
  calculated = true;

  updateDisplay();
});