let a = 5;
let b = 7;
let operator = "**";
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

console.log(result);
