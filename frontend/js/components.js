export function createSongInfo(song, category) {

    // Container
    const info = document.createElement("div");
    info.id = "info-container";

    // Title
    const titleContainer = document.createElement("div");
    titleContainer.classList.add("info-attribute");
    titleContainer.id = "info-title-container";
    info.appendChild(titleContainer);

    const titleButton = document.createElement("button");
    titleButton.classList.add("info-button");
    titleButton.id = "info-title-button";
    titleButton.textContent = "Título";
    titleContainer.appendChild(titleButton);

    const title = document.createElement("p");
    title.classList.add("info-element");
    title.id = "info-title";
    title.textContent = song.title;
    titleContainer.appendChild(title);

    // Artist
    const artistContainer = document.createElement("div");
    artistContainer.classList.add("info-attribute");
    artistContainer.id = "info-artist-container";
    info.appendChild(artistContainer);

    const artistButton = document.createElement("button");
    artistButton.classList.add("info-button");
    artistButton.id = "info-artist-button";
    artistButton.textContent = "Artista";
    artistContainer.appendChild(artistButton);

    const artist = document.createElement("p");
    artist.classList.add("info-element");
    artist.id = "info-artist";
    artist.textContent = song.artist;
    artistContainer.appendChild(artist);

    // Image (Thumbnail)
    const thumbContainer = document.createElement("div");
    thumbContainer.classList.add("info-attribute");
    thumbContainer.id = "info-thumb-container";
    info.appendChild(thumbContainer);

    const thumbButton = document.createElement("button");
    thumbButton.classList.add("info-button");
    thumbButton.id = "info-thumb-button";
    thumbButton.textContent = "Mostrar todo";
    thumbContainer.appendChild(thumbButton);

    const thumb = document.createElement("img");
    thumb.classList.add("info-element");
    thumb.id = "info-thumb";
    thumb.src = song.thumbnail;
    thumb.title = song.album;
    thumb.alt = song.album;
    thumbContainer.appendChild(thumb);

    // Album
    const albumContainer = document.createElement("div");
    albumContainer.classList.add("info-attribute");
    albumContainer.id = "info-album-container";
    info.appendChild(albumContainer);

    const albumButton = document.createElement("button");
    albumButton.classList.add("info-button");
    albumButton.id = "info-album-button";
        // change album text depending on the category
    if (["goty"].includes(category)) {albumButton.textContent = "Videojuego";}
    else if (category === "offline") {albumButton.textContent = "Álbum (offline)";}
    else {albumButton.textContent = "Álbum";}
    albumContainer.appendChild(albumButton);

    const album = document.createElement("p");
    album.classList.add("info-element");
    album.id = "info-album";
    album.textContent = song.album;
    albumContainer.appendChild(album);

    // Year
    const yearContainer = document.createElement("div");
    yearContainer.classList.add("info-attribute");
    yearContainer.id = "info-year-container";
    info.appendChild(yearContainer);

    const yearButton = document.createElement("button");
    yearButton.classList.add("info-button");
    yearButton.id = "info-year-button";
    yearButton.textContent = "Año";
    yearContainer.appendChild(yearButton);

    const year = document.createElement("p");
    year.classList.add("info-element");
    year.id = "info-year";
    year.textContent = song.year;
    yearContainer.appendChild(year);

    return info;
}



export function createCassette() {
    const cassetteContainer = document.createElement("div");
    cassetteContainer.id = "cassette-container";

    const cassetteBackground = document.createElement("div");
    cassetteBackground.classList.add("cassette-background");
    cassetteContainer.append(cassetteBackground);

    const cassetteTapeLeft = document.createElement("div");
    cassetteTapeLeft.classList.add("cassette-tape", "left");
    const cassetteTapeRight = document.createElement("div");
    cassetteTapeRight.classList.add("cassette-tape", "right");
    cassetteContainer.append(cassetteTapeLeft, cassetteTapeRight);

    const cassetteBody = document.createElement("img");
    cassetteBody.id = "cassette-body";
    cassetteBody.src = "/static/assets/visual-players/cassette-body.svg";
    cassetteBody.alt = "Cassette";
    cassetteBody.style.setProperty("filter", "hue-rotate(" + Math.floor(Math.random() * 360) + "deg)");
    cassetteContainer.append(cassetteBody);

    const cassetteReelLeft = document.createElement("img");
    cassetteReelLeft.classList.add("cassette-reel", "left");
    cassetteReelLeft.src = "/static/assets/visual-players/cassette-reel.svg";
    const cassetteReelRight = document.createElement("img");
    cassetteReelRight.classList.add("cassette-reel", "right");
    cassetteReelRight.src = "/static/assets/visual-players/cassette-reel.svg";
    cassetteContainer.append(cassetteReelLeft, cassetteReelRight);

    return cassetteContainer;
}