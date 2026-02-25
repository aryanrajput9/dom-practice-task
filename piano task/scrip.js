let button = document.querySelectorAll("button");



let sounds = [
    "https://www.musicca.com/files/audio/tools/piano/63.mp3",
    "https://www.musicca.com/files/audio/tools/piano/62.mp3",
    "https://www.musicca.com/files/audio/tools/piano/61.mp3",
    "https://www.musicca.com/files/audio/tools/piano/60.mp3",
    "https://www.musicca.com/files/audio/tools/piano/60.mp3",
    "https://www.musicca.com/files/audio/tools/piano/57.mp3",
    "https://www.musicca.com/files/audio/tools/piano/55.mp3",
    "https://www.musicca.com/files/audio/tools/piano/48.mp3",
    "https://www.musicca.com/files/audio/tools/piano/39.mp3",
    "https://www.musicca.com/files/audio/tools/piano/36.mp3"
];

let audio = new Audio();

button.forEach((element, idx) => {

    element.addEventListener("click", () => {
        audio.src = sounds[idx];
        audio.currentTime = 0;
        audio.play();
    })

});

let audio1 = new Audio;

document.addEventListener("keypress", (e) => {
    let sounds = {
        a: "https://www.musicca.com/files/audio/tools/piano/63.mp3",
        b: "https://www.musicca.com/files/audio/tools/piano/62.mp3",
        c: "https://www.musicca.com/files/audio/tools/piano/61.mp3",
        d: "https://www.musicca.com/files/audio/tools/piano/60.mp3",
        e: "https://www.musicca.com/files/audio/tools/piano/60.mp3",
        f: "https://www.musicca.com/files/audio/tools/piano/57.mp3",
        g: "https://www.musicca.com/files/audio/tools/piano/48.mp3",
        h: "https://www.musicca.com/files/audio/tools/piano/39.mp3",
        i: "https://www.musicca.com/files/audio/tools/piano/36.mp3",
        j: "https://www.musicca.com/files/audio/tools/piano/34.mp3"
    };

    if (sounds[e.key]) {
        audio.src = sounds[e.key];
        audio.currentTime = 0;
        audio.play();
    }

})