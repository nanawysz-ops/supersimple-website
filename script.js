const typed = "WEB DESIGNER.";
const h1 = document.querySelector(".info h1");

function typeEffect(){
    let index = 0;
    let current = "";

    let interval = setInterval(() => {
        if(index < typed.length){
            let letter = typed[index];

            if(letter === "W" || letter === "D"){
                current += `<span>${letter}</span>`;
            } else {
                current += letter;
            }

            h1.innerHTML = current + "<span class='cursor'>|</span>";
            index++;
        } else {
            clearInterval(interval);
            h1.innerHTML = current; // removes cursor when done
            setTimeout(typeEffect, 4000);
        }
    }, 150);
}

typeEffect();