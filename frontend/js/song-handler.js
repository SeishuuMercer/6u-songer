import { stopSong, setIsFullDuration, disableButtons, enableButtons, updateButtonsListener } from "./audio-player.js";
import { renderSongInfo, renderCassette } from "./render.js";
import { updateVisualPlayerProgress } from "./visual-players.js";
import { downloadSong } from "./api.js";

const audioPlayerContainer = document.getElementById('audio-player-container');
const startGameButton = document.getElementById('start-game');
const newSongButton = document.getElementById('new-song');
const audioElement = document.getElementById('audio-element');
let songsJson = [];
let actualCategoryIndex = 0;
let actualCategoryName = "";
let actualCategory = {};
let actualSong = {};
let actualSongIndex = 0;

const songsData = JSON.parse(sessionStorage.getItem("songsData")); // resulting songs from the categories selection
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
    
    console.log(songsData.length);
    if (!songsData.length > 0) { // Avoid repeating songs
        console.log("¡NO QUEDAN MÁS CANCIONES!");
    } else {
        actualCategoryIndex = getRandomInt(songsData.length); // Int
        actualCategory = songsData[actualCategoryIndex]; // Object {}
        actualCategoryName = Object.keys(actualCategory)[0]; // String ""
        actualSong = actualCategory[actualCategoryName][getRandomInt(actualCategory[actualCategoryName].length)]; // Object {}

        const downloadedSong = await downloadSong(actualSong);
        
        changeAudio();
        renderSongInfo(actualSong, actualCategoryName);
        updateButtonsListener();
        enableButtons();
        renderCassette();
        updateVisualPlayerProgress("moving-seek-slider");

        // Remove song from category:
        actualSongIndex = songsData[actualCategoryIndex][actualCategoryName].indexOf(actualSong);
        songsData[actualCategoryIndex][actualCategoryName].splice(actualSongIndex, 1);

        // Remove category if empty:
        if (songsData[actualCategoryIndex][actualCategoryName].length <= 0) {
            songsData.splice(actualCategoryIndex, 1);
        }

        
        console.log("ACTUAL SONG:"); console.log(actualSong);
        console.log("songsData:"); console.log(songsData);
    }
}