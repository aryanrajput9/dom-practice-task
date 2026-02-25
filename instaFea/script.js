
let card = document.querySelectorAll(".card");

card.forEach((elem) => {
    let btn = elem.children[2];
    let status = elem.children[1];
    console.log(elem)

    btn.addEventListener("click", () => {

        if (btn.innerText === "Add Friends") {

            status.textContent = "Request send";
            status.style.color = "red";
            btn.innerText = "Friends"


        }
        else {

            status.textContent = "Strange";
            status.style.color = "white";
            btn.innerText = "Add Friends"
        }
    })

})






