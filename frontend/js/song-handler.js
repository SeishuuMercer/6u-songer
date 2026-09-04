import { stopSong } from "./audio-player.js";
import { renderSongInfo } from "./render.js";
import { renderCassette } from "./render.js";
import { updateVisualPlayerProgress } from "./visual-players.js";

const audioPlayerContainer = document.getElementById('audio-player-container');
const startGameButton = document.getElementById('start-game');
const newSongButton = document.getElementById('new-song');
const audioElement = document.getElementById('audio-element');
const infoButtons = document.getElementsByClassName('info-button');
let songsJson = [];
let disableableButtons = [];
let actualSong = {};

Array.from(audioPlayerContainer.children).forEach(element => {
    if (['BUTTON', 'INPUT'].includes(element.tagName)) {
        disableableButtons.push(element);
    }
});

function getRandomInt(max) {return Math.floor(Math.random()*max)};

// Disable/Enable song buttons and inputs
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

// Change song audio
function changeAudio() {
    stopSong();
    audioElement.src = `/static/assets/songs/offline/${actualSong.id}.mp3`;
}


/* LOAD NEW SONG */
function loadNewSong() {
    // Categoría aleatoria
    const category = songsJson[getRandomInt(songsJson.length)];
    const categoryName = Object.keys(category)[0];
    const songIndex = getRandomInt(category[categoryName].length);
    const song = category[categoryName][songIndex];
    console.log("song:"); console.log(song); console.log("");
    actualSong = song;
    changeAudio();
    renderSongInfo(actualSong);
    updateButtonsListener();
    enableButtons();
    renderCassette();
    updateVisualPlayerProgress("moving-seek-slider");
}


/* IMPORT JSON FILES */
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


/* HANDLE INFO BUTTONS */
function updateButtonsListener() {
    Array.from(infoButtons).forEach(button => {
        button.addEventListener('click', () => {
            button.classList.add("hidden");

            // Botón global (Mostrar todo)
            if (button.id === "info-thumb-button") {
                Array.from(infoButtons).forEach(button => {button.classList.add("hidden");});
            }
        });
    });
}
// for tests:
updateButtonsListener();