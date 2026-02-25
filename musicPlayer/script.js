let control = document.querySelector(".controls");
let range = document.querySelector("input");
let audio = new Audio;
console.log(control.children)

audio.src = "http://commondatastorage.googleapis.com/codeskulptor-demos/DDR_assets/Sevish_-__nbsp_.mp3";

let play = control.children[1];

let playTrack = false;
play.addEventListener("click", () => {

    if (playTrack === false) {
        play.textContent = "⏸️"
        audio.play();
        playTrack = true;
    } else {
        play.textContent = "▶️"
        audio.pause();
        playTrack = false;
    }

})

range.addEventListener("input", () => {
    audio.currentTime = range.value
})

audio.addEventListener("timeupdate", () => {
    range.max = audio.currentTime
})

let volumee = control.children[3];

volumee.addEventListener("click", () => {
    let soundRange = document.querySelector("#volume");

    soundRange.style.display = "flex";
    audio.volume = soundRange.value;
})