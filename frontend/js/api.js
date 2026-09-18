export async function gameStart(mode, categoriesSelected) {

    const params = new URLSearchParams();

    params.append("mode", mode); // P. ej.: "classic" o "tracks"

    categoriesSelected.forEach(category => {
        params.append("categories", category);
    }); // P. ej.: ["1960", "1970", "goty"]

    const response = await fetch(`/game-start?${params}`);

    if (!response.ok) {
        throw new Error("Error al iniciar el juego");
    }

    const songsData = await response.json();

    // Guardar los datos temporalmente en el navegador para que se carguen en la nueva página
    sessionStorage.setItem("songsData", JSON.stringify(songsData));

    window.location.href = "/games/classic";
}

export async function downloadSong(song) {
    // DOWNLOAD SONG
    const params = new URLSearchParams();


    // Offline testing
    const offline_songs = ["frjdcnINxxU", "AEz6K83bq-4", "Qv71wGCKBA0"];
    if (offline_songs.includes(song.id)) {
        params.append("url", song.id);
    }



    const response = await fetch(`/download?${params}`);
    const resultSong = await response.json();

    return resultSong;
}