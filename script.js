const container = document.querySelector("#container");
let x = 0;
let sizeWidth = 960;
container.style.width = `${sizeWidth}px`;
for(let r = 0;r < (sizeWidth/16) * (sizeWidth/16) ;r++){
    let cell = document.createElement("div");
    cell.style.backgroundColor = "blue";
    cell.style.width = "16px";
    cell.style.height = "16px";
    cell.style.display = "flex";
    cell.addEventListener("mouseover", function(){
            cell.style.backgroundColor = "red";
    })
    console.log("Sans")
    container.appendChild(cell);
}