// wait untill the DOM is fully loaded
document.addEventListener("DOMContentLoaded",()=>{
    const Boxcolor = document.getElementById("color-box")
    const changeColorBtn = document.getElementById("change-color-btn")

// Function to generate random color (Hex format) 
function getrandomColor(){
    const letters = "0123456789ABCDFE";
    let color = "#";
    for(let i=0; i<6; i++){
        color += letters[Math.floor(Math.random()*16)];
    }
    return color;
}

// change color with button click
changeColorBtn.addEventListener("click",()=>{
    const randomColor = getrandomColor();
    Boxcolor.style.backgroundColor = randomColor;
    
});
});