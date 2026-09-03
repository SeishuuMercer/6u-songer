import { isFullDuration } from "./audio-player.js";

const audio = document.querySelector('audio');
const seekSlider = document.getElementById('seek-slider');
const cassetteContainer = document.getElementById('cassette-container');

export function updateVisualPlayerProgress(trigger="audio-progress", isFullDur=isFullDuration) {
    // GLOBAL PREPARATION
    let current = 0;
    let total = 0;
    if (trigger === "audio-progress") {
        current = audio.currentTime;
        total = audio.duration;
        if (!isFullDur) {
            total /= 2;
        }
    } 
    else if (trigger === "moving-seek-slider") {
        current = seekSlider.value;
        total = seekSlider.max;
    }


    // FOR EACH VISUAL PLAYER
    if (cassetteContainer) {
        cassetteContainer.style.setProperty('--tape-left-progress', Math.round((18 + (current / total * 24)) * 10) / 10 + '%');
        cassetteContainer.style.setProperty('--tape-right-progress', Math.round((42 - (current / total * 24)) * 10) / 10 + '%');
    }
}