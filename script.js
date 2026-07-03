const container = document.querySelector("#container");
const btn = document.querySelector("#reset_btn")
let x = 0;
let sizeWidth = 960;
let squareWidth = 16;
container.style.width = `${sizeWidth}px`;
function getRndInteger(min, max) {
  return Math.floor(Math.random() * (max - min) ) + min;
}
for(let r = 0;r < (sizeWidth/squareWidth) * (sizeWidth/squareWidth) ;r++){
    let cell = document.createElement("div");
    cell.style.backgroundColor = "blue";
    cell.style.opacity = "0.2";
    cell.style.width = `${squareWidth}px`;
    cell.style.height = `${squareWidth}px`;
    cell.style.display = "flex";
    cell.addEventListener("mouseover", function(){
            cell.style.backgroundColor = 'rgb(' + getRndInteger(1,255) + ',' + getRndInteger(1,255) + ',' + getRndInteger(1,255) + ')'
            tempStr = cell.style.opacity
            op = parseFloat(tempStr)
            if(op != 1)
                op += 0.2;
            if(op > 1)
                op = 1;
            cell.style.opacity = op.toString();
            console.log("the final opacity is: " + cell.style.opacity)
    })
    container.appendChild(cell);
}
btn.addEventListener("click", function(){
    squareCount = prompt("Sit number of squares for the grid(only numbers)");
    squareWidth = sizeWidth/squareCount
    container.innerHTML=" ";
    for(let r = 0;r < (sizeWidth/squareWidth) * (sizeWidth/squareWidth) ;r++){
    let cell = document.createElement("div");
    cell.style.backgroundColor = "blue";
    cell.style.opacity = "0.2"
    cell.style.width = `${squareWidth}px`;
    cell.style.height = `${squareWidth}px`;
    cell.style.display = "flex";
    cell.addEventListener("mouseover", function(){
            cell.style.backgroundColor = 'rgb(' + getRndInteger(1,255) + ',' + getRndInteger(1,255) + ',' + getRndInteger(1,255) + ')'
            tempStr = cell.style.opacity
            op = parseFloat(tempStr)
            if(op != 1)
                op += 0.2;
            if(op > 1)
                op = 1;
            cell.style.opacity = op.toString();
    })
    container.appendChild(cell);
}
})

