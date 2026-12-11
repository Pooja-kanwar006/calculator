function toater(config) {
  let body = document.querySelector("body");
 

  return (notification) => {
   let container = document.createElement("div");
   let box = document.createElement("div");
    box.textContent = notification;
    box.classList = "box edit";
    box.style.backgroundColor=`${config.color}`;
    box.style.left=`${config.left}`;
    box.style.top=`${config.top}`;

    container.appendChild(box);
    body.append(container);

    setTimeout(() => {
      box.remove(); 
    }, config.time*1000);
  };
}

let box1 = toater({ color: "blue", left: "80%", top: "" ,time:4  });

box1("download done");
setTimeout(() => {
  box1("cdcdsdsdc")
}, 3000);

