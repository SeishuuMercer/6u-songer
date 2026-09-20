import { createSongInfo } from "./components.js";
import { createCassette } from "./components.js";

const visualPlayer = document.getElementById('visual-player');
export let cassetteContainer = document.getElementById('cassette-container');

export function renderSongInfo(song, category) {
    const info = createSongInfo(song, category);
    const container = document.getElementById("song-info-container");
    // Empty previous song info
    Array.from(container.children).forEach(kid => {
        while (container.firstChild) {
            container.removeChild(container.lastChild);
        }
    });

    // Render new song info
    container.appendChild(info);
}

function cleanVisualPlayers() {
    Array.from(visualPlayer.children).forEach(kid => {
        while (visualPlayer.firstChild) {
            visualPlayer.removeChild(visualPlayer.lastChild);
        }
    });
}

export function renderCassette() {
    cleanVisualPlayers();
    const cassette = createCassette();
    visualPlayer.append(cassette);
    cassetteContainer = document.getElementById('cassette-container');
}