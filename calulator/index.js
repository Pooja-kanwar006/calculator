let a = "";
let b = "";
let operator = "";
let eql = "";
let result;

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
    result = "invalid operator";
}

let p = document.querySelector("p");

let btns = document.querySelector(".buttons");
console.log(operator);

function ValOfA(evt) {
  let clicked_btn = evt.target.textContent;
  let btnLen = clicked_btn.length;
  if (btnLen == 1) {
    p.textContent = clicked_btn;
    if (Number(clicked_btn)) {
      a += clicked_btn;
      console.log(a);
    } else {
      operator = clicked_btn;
      console.log(operator);
    }
  } else if (btnLen < 4) {
    p.textContent = clicked_btn;
  } else {
    p.textContent = "";
  }
}
if (operator) {
  console.log(operator);
  btns.addEventListener("click", (evt) => {
    let clicked = evt.target.textContent;
    let cliLen = clicked.length;
    console.log(clicked);
    if (clicked === "=") {
      console.log("result", result);
    } else if (cliLen == 1) {
      if (Number(clicked)) {
        b += clicked;
      }
    }
  });
} else {
  btns.addEventListener("click", ValOfA(evt));
}
