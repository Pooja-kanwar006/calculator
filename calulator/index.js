// del ki fnc
// overflow tackle



let num1 = "";
let num2 = "";
let operator = "";

let result;

let nums = document.querySelectorAll(".buttons .num");
let opts = document.querySelectorAll(".buttons .opt");
let AC = document.querySelector(".buttons .AC");
let DEL = document.querySelector(".buttons .del");
let dis = document.querySelector(".display");
let p = document.querySelector(".display p");
let eql = document.querySelector(".eql");
console.log("result ", result);

//()=>console.log("clicked "))
function firstNum(evt) {
  console.log("1st ");
  let num = evt.target.textContent;

  p.textContent += num;
  num1 = num1 += num;
  num1 = Number(num1);
  console.log("num1", num1);
}
AC.addEventListener("click", () => {
  ((p.textContent = ""), (num1 = ""));
  num2 = "";
  operator = "";

  nums.forEach((num) => {
    num.addEventListener("click", firstNum);
  });

  opts.forEach((opt) => {
    opt.addEventListener("click", userOpt);
  });

  nums.forEach((num) => {
    num.removeEventListener("click", secNum);
  });
  eql.removeEventListener("click", final);
});
DEL.addEventListener("click", () => {
  p.textContent.slice(0, -1);
});
nums.forEach((num) => {
  num.addEventListener("click", firstNum);
});

opts.forEach((opt) => {
  opt.addEventListener("click", userOpt);
});

function userOpt(evt) {
  console.log("clicked ");
  nums.forEach((num) => {
    console.log("clicked remove");
    num.removeEventListener("click", firstNum);
  });

  nums.forEach((num) => {
    num.addEventListener("click", secNum);
  });
  let opInput = evt.target.textContent;

  if (operator.length == 0) {
    operator = opInput;
    p.textContent += opInput;
  } else if (operator.length == 1) {
    if (opInput === "*") {
      operator += opInput;
      p.textContent += opInput;
    } else {
      opts.forEach((opt) => {
        opt.removeEventListener("click", userOpt);
      });
    }
  } else {
    opts.forEach((opt) => {
      opt.removeEventListener("click", userOpt);
    });
  }
}

function secNum(evt) {
  opts.forEach((opt) => {
    opt.removeEventListener("click", userOpt);
  });
  eql.addEventListener("click", final);
  console.log("2st ");
  let num = evt.target.textContent;

  p.textContent += num;
  num2 = num2 += num;
  num2 = Number(num2);
  console.log("num2", num2);
}

function final() {
  nums.forEach((num) => {
    num.removeEventListener("click", secNum);
  });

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
