import { stopSong, setIsFullDuration, disableButtons, enableButtons, updateButtonsListener } from "./audio-player.js";
import { renderSongInfo, renderCassette } from "./render.js";
import { updateVisualPlayerProgress } from "./visual-players.js";

const audioPlayerContainer = document.getElementById('audio-player-container');
const startGameButton = document.getElementById('start-game');
const newSongButton = document.getElementById('new-song');
const audioElement = document.getElementById('audio-element');
let songsJson = [];
let actualSong = {}

const songsData = JSON.parse(sessionStorage.getItem("songsData")); // resulting songs from the category selection
console.log("RESULTING SONGS:"); console.log(songsData);

function getRandomInt(max) {return Math.floor(Math.random()*max)};

// Change song audio
function changeAudio() {
    stopSong();
    audioElement.src = `/static/assets/classic-songs/offline/${actualSong.id}.mp3`;
}


/* LOAD NEW SONG */
newSongButton.addEventListener('click', () => {
    setIsFullDuration(false);
    loadNewSong();
});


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
    fetch("/static/assets/classic-songs/offline.json")
        .then(response => response.json())
        .then(data => {
            songsJson.push({"offline": data});
            enableButtons();
            console.log("songsJson:"); console.log(songsJson); console.log("");
            loadNewSong();
        })
});
