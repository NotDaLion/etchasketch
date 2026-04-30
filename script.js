const container = document.querySelector("#container");
const btn = document.querySelector("#reset_btn")
let x = 0;
let sizeWidth = 960;
let squareWidth = 16;
container.style.width = `${sizeWidth}px`;
for(let r = 0;r < (sizeWidth/squareWidth) * (sizeWidth/squareWidth) ;r++){
    let cell = document.createElement("div");
    cell.style.backgroundColor = "blue";
    cell.style.width = `${squareWidth}px`;
    cell.style.height = `${squareWidth}px`;
    cell.style.display = "flex";
    cell.addEventListener("click", function(){
            cell.style.backgroundColor = "red";
    })
    container.appendChild(cell);
}
btn.addEventListener("click", function(){
    squareWidth = prompt("Sit pixel size for each square(only numbers)");
    container.innerHTML=" ";
    for(let r = 0;r < (sizeWidth/squareWidth) * (sizeWidth/squareWidth) ;r++){
    let cell = document.createElement("div");
    cell.style.backgroundColor = "blue";
    cell.style.width = `${squareWidth}px`;
    cell.style.height = `${squareWidth}px`;
    cell.style.display = "flex";
    cell.addEventListener("mouseover", function(){
            cell.style.backgroundColor = "red";
    })
    container.appendChild(cell);
}
})

