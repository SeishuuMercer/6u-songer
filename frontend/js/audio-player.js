import { cassetteContainer } from "./render.js";
import { updateVisualPlayerProgress } from "./visual-players.js";

const audioPlayerContainer = document.getElementById('audio-player-container');
const playButton = document.getElementById('play-button');
const seekSlider = document.getElementById('seek-slider');
const volumeSlider = document.getElementById('volume-slider');
const outputContainer = document.getElementById('volume-output');
const muteButton = document.getElementById('mute-button');
const backButton = document.getElementById('back10s-button');
const forwButton = document.getElementById('forw10s-button');
const stopButton = document.getElementById('stop-button');
const extraTimeButton = document.getElementById('extraTime');
const infoButtons = document.getElementsByClassName('info-button');
const playIcon = playButton.querySelector('#play-icon');
const pauseIcon = playButton.querySelector('#pause-icon');
const volumeIcon = muteButton.querySelector('#volume-icon');
const muteIcon = muteButton.querySelector('#mute-icon');
let playState = 'pause';
let muteState = 'unmute';
export let isFullDuration = false;
let totalDuration = 30.49;
let disableableButtons = [];

// Variables for when loading a new song
const allButtons = document.getElementsByTagName('button');
const allInputs = document.getElementsByTagName('input');
const newSongButton = document.getElementById('new-song');
const loadingCircles = document.getElementsByClassName('loading-circle');
const visualPlayer = document.getElementById('visual-player');

// I was using this a lot of times, so I got it out of the event listener and created a variable
const pauseAudio = () => {
    audio.pause();
    playState = 'pause';
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden"); // ▶
    cancelAnimationFrame(rAF);
}



// BUTTONS (play, stop...)
// toggles between play and pause when icon is clicked
playButton.addEventListener('click', () => {
    if (playState === 'pause') {
        if (audio.currentTime >= totalDuration) {audio.currentTime = 0}
        audio.play();
        playState = 'play';
        pauseIcon.classList.remove("hidden");
        playIcon.classList.add("hidden"); // ⏸
        requestAnimationFrame(whilePlaying);
    } else {
        pauseAudio();
    }
});

// toggles between mute and unmute when icon is clicked
muteButton.addEventListener('click', () => {
    if (muteState === 'unmute') {
        audio.muted = true;
        muteState = 'mute';
        muteIcon.classList.remove("hidden");
        volumeIcon.classList.add("hidden"); // 🔇
    } else {
        audio.muted = false;
        muteState = 'unmute';
        volumeIcon.classList.remove("hidden");
        muteIcon.classList.add("hidden"); // 🔊
    }
});

// go back or forward 10 seconds ← →
backButton.addEventListener('click', () => {
    audio.currentTime -= 10;
    updateSliderToCurrentTime();
    updateVisualPlayerProgress();
});
forwButton.addEventListener('click', () => {
    audio.currentTime += 10;
    updateSliderToCurrentTime();
    updateVisualPlayerProgress();
});

// stop ⏹
export function stopSong() {
    pauseAudio();
    audio.currentTime = 0;
    updateSliderToCurrentTime();
    updateVisualPlayerProgress();
}
stopButton.addEventListener('click', () => {
    stopSong();
});

// extra time button
extraTimeButton.addEventListener('click', () => {
    isFullDuration = true;
    totalDuration = audio.duration;
    extraTimeButton.setAttribute("disabled", ""); // Reactivar: extraTimeButton.removeAttribute("disabled");
    displayDuration();
    setSliderMax();
    updateVisualPlayerProgress();
});

/* HANDLE INFO BUTTONS */
// disable/enable buttons and inputs when loading a new song
Array.from(allButtons).forEach(element => {
    disableableButtons.push(element);
});
Array.from(allInputs).forEach(element => {
    disableableButtons.push(element);
});

export function disableButtons() {
    // Disable all buttons
    disableableButtons.forEach(button => {button.setAttribute("disabled", "");});
    // Animate visual-player
    visualPlayer.classList.add("loading");
    // Show loading circle
    Array.from(loadingCircles).forEach(element => {element.classList.remove("hidden");});
    // Toggle text from newSongButton
    Array.from(newSongButton.children).forEach(button => {button.classList.toggle("hidden");});

    // Show and disable 'infoButtons'
    Array.from(infoButtons).forEach(button => {
        button.setAttribute("disabled", "");
        button.classList.remove("hidden");
    })
}
export function enableButtons() {
    disableableButtons.forEach(button => {button.removeAttribute("disabled");});
    visualPlayer.classList.remove("loading");
    Array.from(loadingCircles).forEach(element => {element.classList.add("hidden");});
    Array.from(newSongButton.children).forEach(element => {element.classList.toggle("hidden");});
}

// update buttons when new song is loaded
export function updateButtonsListener() {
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
updateButtonsListener(); // inmediately use, for testing


// detect change in sliders (both duration and volume)
const showRangeProgress = (rangeInput) => {
    if (rangeInput === seekSlider) {
        audioPlayerContainer.style.setProperty('--seek-before-width', rangeInput.value / rangeInput.max * 100 + '%');
        updateVisualPlayerProgress("moving-seek-slider");
    } else {
    audioPlayerContainer.style.setProperty('--volume-before-width', rangeInput.value / rangeInput.max * 100 + '%');
    }
}

seekSlider.addEventListener('input', (e) => {
    showRangeProgress(e.target);
});
volumeSlider.addEventListener('input', (e) => {
    showRangeProgress(e.target);
});



/* FUNCTIONALITY OF THE AUDIO PLAYER (MOST OF IT) */
const audio = document.querySelector('audio');
const durationContainer = document.getElementById('duration');
const currentTimeContainer = document.getElementById('current-time');

let rAF = null; // requestAnimationFrame()

const calculateTime = (secs) => {
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    const returnedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    return `${minutes}:${returnedSeconds}`;
}

const displayDuration = () => {
    durationContainer.textContent = calculateTime(totalDuration);
}

const setSliderMax = () => {
    seekSlider.max = Math.floor(totalDuration);
}

const updateSliderToCurrentTime = () => {
    seekSlider.value = Math.floor(audio.currentTime);
    currentTimeContainer.textContent = calculateTime(seekSlider.value);
}

const whilePlaying = () => {
    if (audio.currentTime >= totalDuration) { // end of audio
        console.log("FIN");
        pauseAudio();
        return;
    }
    updateSliderToCurrentTime();
    updateVisualPlayerProgress();
    audioPlayerContainer.style.setProperty('--seek-before-width', `${(seekSlider.value / seekSlider.max) * 100}%`);
    rAF = requestAnimationFrame(whilePlaying);
}

// sliders event listeners
seekSlider.addEventListener('input', () => {
    currentTimeContainer.textContent = calculateTime(seekSlider.value);
    if (!audio.paused) {
        cancelAnimationFrame(rAF);
    }
});

seekSlider.addEventListener('change', () => {
    audio.currentTime = seekSlider.value;
    if (!audio.paused) {
        requestAnimationFrame(whilePlaying);
    }
});

volumeSlider.addEventListener('input', (e) => {
    const value = e.target.value;

    outputContainer.textContent = value;
    audio.volume = value / 100;
});



/* WHEN A NEW SONG IS LOADED */
export function setIsFullDuration(bool) {isFullDuration = bool} // true or false

function newSongLoaded() {
    if (isFullDuration) {
        totalDuration = audio.duration;
    } else {totalDuration = audio.duration / 2}
    displayDuration();
    setSliderMax();
    updateVisualPlayerProgress();
}

export function checkNewSongLoaded() {
    if (audio.readyState > 0) {
        newSongLoaded();
    } else {
        audio.addEventListener('loadedmetadata', () => {
            newSongLoaded();
        });
    }
}
checkNewSongLoaded();




visualPlayer.addEventListener('click', () => {
    disableButtons();
})