let curSor = document.querySelector(".curSor");

let margin = 20;

document.addEventListener("mousemove", (e) => {
    let x = e.clientX - 100;
    let y = e.clientY - 100;

    let maxX = window.innerWidth - margin;
    let maxY = window.innerHeight - margin;


    let finalX = Math.min(Math.max(x, margin), maxX);
    let finalY = Math.min(Math.max(y, margin), maxY);

    curSor.style.transform =
        `translate(${finalX}px, ${finalY}px)`;

})

let card = document.querySelector(".card");

console.log(card.children[0]);

let enter = false;


card.addEventListener("mouseenter", () => {
    curSor.style.background = "transparent";
    curSor.style.width = "1px";
    curSor.style.height = "1px"
    curSor.style.backdropFilter = "blur(200px)";
    card.style.background = " linear-gradient(135deg,  #050505,  #1a1a1a, #2b2b2b, #0f0f0f,#000000) ";
    card.style.color = "white";
    card.children[0].children[0].style.scale = "1.2";
    curSor.style.boxShadow = "0 0 80px 40px rgba(255,255,255,0.7)";


});


card.children[1].children[0].addEventListener("mouseenter", () => {

    card.children[1].children[0].style.scale = "1 "

})



card.addEventListener("mouseleave", () => {
    curSor.style.backgroundColor = "aqua";
    curSor.style.border = "none";
    curSor.style.boxShadow = "none";
    curSor.style.width = "50px";
    curSor.style.height = "50px";
    card.style.background = "white";
    card.style.border = "1px solid rgba(128, 128, 128, 0.259)"
    card.style.color = "black";
    card.children[0].children[0].style.scale = "1";
    card.style.filter = "blur(0px)";
    enter = false;



})

