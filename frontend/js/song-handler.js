import { stopSong } from "./audio-player.js";

const audioPlayerContainer = document.getElementById('audio-player-container');
const startGameButton = document.getElementById('start-game');
const newSongButton = document.getElementById('new-song');
const audioElement = document.getElementById('audio-element');
let songsJson = [];
let disableableButtons = [];
let actualSong = {};

Array.from(audioPlayerContainer.children).forEach(element => {
    if (['BUTTON', 'INPUT'].includes(element.tagName)) {
        disableableButtons.push(element);
    }
});

function getRandomInt(max) {return Math.floor(Math.random()*max)};

// Deshabilitar/Habilitar botones e inputs
function disableButtons() {
    disableableButtons.forEach(button => {
        button.setAttribute("disabled", "");
    });
}
function enableButtons() {
    disableableButtons.forEach(button => {
        button.removeAttribute("disabled");
    });
}

// Cargar audio de la canción
function changeAudio() {
    stopSong();
    audioElement.src = `/static/assets/songs/offline/${actualSong.id}.mp3`;
}

/* CARGAR NUEVA CANCIÓN */
function loadNewSong() {
    // Categoría aleatoria
    const category = songsJson[getRandomInt(songsJson.length)];
    const categoryName = Object.keys(category)[0];
    const songIndex = getRandomInt(category[categoryName].length);
    const song = category[categoryName][songIndex];
    console.log("song:"); console.log(song); console.log("");
    actualSong = song;
    changeAudio();
}

/* IMPORTAR ARCHIVOS JSON */
startGameButton.addEventListener('click', () => {
    disableButtons();
    fetch("/static/assets/songs/offline.json")
        .then(response => response.json())
        .then(data => {
            songsJson.push({"offline": data});
            enableButtons();
            console.log("songsJson:"); console.log(songsJson); console.log("");
            loadNewSong();
        })
});

newSongButton.addEventListener('click', () => {
    loadNewSong();
});