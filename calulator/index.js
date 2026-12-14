let num1 = "";
let num2="";
let operator="";

let equal="";
let result;

let nums = document.querySelectorAll(".buttons .num");
let opts = document.querySelectorAll(".buttons .opt");
let AC = document.querySelector(".buttons .AC");
let DEL = document.querySelector(".buttons .DEL");
let dis = document.querySelector(".display");
let p = document.querySelector(".display p");
let eql= document.querySelector(".eql")

console.log(eql.textContent);
function firstNum(evt) {
console.log("num2",num2)
  if (!operator) {
  console.log("1st ");
    let num = evt.target.textContent;

    p.textContent += num;
    num1 = num1 += num;
    num1 = Number(num1);
    console.log("num1", num1);
    
    opts.forEach((opt) => {
      opt.addEventListener("click", userOpt);
    });
  }else{   nums.forEach((num) => {
      num.removeEventListener("click", firstNum);})
}}

function userOpt(evt) {
console.log("click")
  if (!num2) {
  let opInput = evt.target.textContent;
    
    nums.forEach((num) => {
      num.addEventListener("click", secNum);
    });
     if(!operator){
     console.log("clicked")
     operator=opInput;
     p.textContent+=operator;
     console.log("1 op",operator);
     }else{
     if (opInput=="*" && operator=="*"){
       operator += opInput;
       console.log(" for **", operator);  
     }else{ return}
     }
  


    

  } else {
    opts.forEach((opt) => {
      opt.removeEventListener("click", userOpt);
    });
  }
}

function secNum(evt) {
  if (!equal) {
  eql.addEventListener("click", final);
    let N = "";
    N += evt.target.textContent;
 console.log("Num", N);
    p.textContent += N;
    
    num2 += N;
    
    num2 = Number(num2);
    console.log("num2",num2);
    
  } else {
     console.log("hopinf =",equal)
    nums.forEach((num) => {
      num.removeEventListener("click", secNum);
      eql.addEventListener("click", final);
    });
  }
}

function final() {
equal="=";
console.log(equal);
console.log(result);
console.log("op",operator);
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "**":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
    case "%":
      result = num1 % num2;
      break;
    case "*":
      result = num1 ** num2;
      break;

    default:
      break;
  }
  p.textContent = result;
  eql.removeEventListener("click", final);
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
AC.addEventListener("click", (e) => {
  console.log(e);
  num1="";
  num2="";
  operator="";
  result=0;
 equal="";
  p.textContent = "";
   eql.removeEventListener("click", final);
console.log(result);
  nums.forEach((num) => {
    num.addEventListener("click", firstNum);
  });
});
