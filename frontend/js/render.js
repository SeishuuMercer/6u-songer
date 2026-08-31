import { createSongInfo } from "./components.js";

export function renderSongInfo(song) {
    const info = createSongInfo(song);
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