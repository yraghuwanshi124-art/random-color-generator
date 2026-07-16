const button = document.querySelector("#generateBtn");

const colorCode = document.querySelector("#colorCode");

const reset = document.querySelector("#reset")

function getRandomColor(){

    let letters = "0123456789ABCDEF";

    let color = "#";

    for(let i = 0; i < 6; i++){

        let randomIndex = Math.floor(Math.random() * 16);

        color += letters[randomIndex];

    }

    return color;

}

button.addEventListener("click", () => {

    let randomColor = getRandomColor();

    document.body.style.backgroundColor = randomColor;

    colorCode.innerText = randomColor;

});

reset.addEventListener("click" , () => {
    document.body.style.backgroundColor = "white"
})

