import { stopSong, setIsFullDuration, disableButtons, enableButtons, updateButtonsListener } from "./audio-player.js";
import { renderSongInfo, renderCassette } from "./render.js";
import { updateVisualPlayerProgress } from "./visual-players.js";
import { downloadSong } from "./api.js";

const audioPlayerContainer = document.getElementById('audio-player-container');
const startGameButton = document.getElementById('start-game');
const newSongButton = document.getElementById('new-song');
const audioElement = document.getElementById('audio-element');
let songsJson = [];
let actualSong = {};

const songsData = JSON.parse(sessionStorage.getItem("songsData"))[0]; // resulting songs from the category selection
console.log("GAME SONGS:"); console.log(songsData);

function getRandomInt(max) {return Math.floor(Math.random()*max)};

// Change song audio
function changeAudio() {
    stopSong();
    audioElement.src = `/audio/${actualSong.id}.webm`;
}


/* LOAD NEW SONG */
newSongButton.addEventListener('click', () => {
    setIsFullDuration(false);
    loadNewSong();
});


async function loadNewSong() {
    actualSong = songsData[getRandomInt(songsData.length)];
    console.log("actual_song:"); console.log(actualSong);

    const downloadedSong = await downloadSong(actualSong);

    changeAudio();
    renderSongInfo(actualSong);
    updateButtonsListener();
    enableButtons();
    renderCassette();
    updateVisualPlayerProgress("moving-seek-slider");
}