let num1;
let num2;
let operator;

let equal;
let result;

let nums = document.querySelectorAll(".buttons .num");
let opts = document.querySelectorAll(".buttons .opt");
let AC = document.querySelector(".buttons .AC");
let DEL = document.querySelector(".buttons .DEL");
let dis = document.querySelector(".display");
let p = document.querySelector(".display p");
let eql = document.querySelector(".eql");
function firstNum(evt) {
  if (!operator) {
    let num = evt.target.textContent;

    p.textContent += num;
    num1 = p.textContent;
    num1 = parseInt(num1);
    opts.forEach((opt) => {
      opt.addEventListener("click", userOpt);
    });
  }
}

function userOpt(evt) {
  if (!num2) {
    operator = evt.target.textContent;
    p.textContent += operator;
    nums.forEach((num) => {
      num.addEventListener("click", secNum);
    });
  } else {
    opts.forEach((opt) => {
      opt.removeEventListener("click", userOpt);
    });
  }
}

function secNum(evt) {
  if (!equal) {
    let Num = evt.target.textContent;

    p.textContent += Num;
    num2 = p.textContent;
    num2 = parseInt(num1);
    eql.addEventListener("click", final);
  } else {
    nums.forEach((num) => {
      num.removeEventListener("click", secNum);
    });
  }
}

function final() {
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    case "%":
      result = num1 % num2;
      break;
    case "**":
      result = num1 ** num2;
      break;

    default:
      break;
  }
  p.textContent = result;
}

if (!operator) {
  nums.forEach((num) => {
    num.addEventListener("click", firstNum);
  });
} else {
  nums.forEach((num) => {
    num.removeEventListener("click", firstNum);
  });
}
