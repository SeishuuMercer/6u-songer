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
const playIcon = playButton.querySelector('#play-icon');
const pauseIcon = playButton.querySelector('#pause-icon');
const volumeIcon = muteButton.querySelector('#volume-icon');
const muteIcon = muteButton.querySelector('#mute-icon');
let playState = 'pause';
let muteState = 'unmute';
export let isFullDuration = false;
let totalDuration = 30.05;

// I was using this a lot of times, so I got it out of the event listener and created a variable
const pauseAudio = () => {
    audio.pause();
    playState = 'pause';
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden"); // ▶
    cancelAnimationFrame(rAF);
}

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

extraTimeButton.addEventListener('click', () => {
    isFullDuration = true;
    totalDuration = audio.duration;
    extraTimeButton.setAttribute("disabled", ""); // Reactivar: extraTimeButton.removeAttribute("disabled");
    displayDuration();
    setSliderMax();
    updateVisualPlayerProgress();
})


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


/* WHEN A NEW SONG IS LOADED */
const newSongButton = document.getElementById('new-song');
newSongButton.addEventListener('click', () => {
    isFullDuration = false;
    newSongLoaded();
});

function newSongLoaded() {
    if (isFullDuration) {
        totalDuration = audio.duration
    } else {totalDuration = audio.duration / 2}
    displayDuration();
    setSliderMax();
    updateVisualPlayerProgress();
}

if (audio.readyState > 0) {
    newSongLoaded();
} else {
    audio.addEventListener('loadedmetadata', () => {
        newSongLoaded();
    });
}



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
