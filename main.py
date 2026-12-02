from fastapi import FastAPI, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import json

import yt_dlp
from yt_dlp.utils import download_range_func
from pathlib import Path

DOWNLOAD_DIR = Path("downloads")
DOWNLOAD_DIR.mkdir(exist_ok=True)

# info for admin; not used in real website
list_of_files = [f.stem for f in DOWNLOAD_DIR.iterdir()]
print(f"|6-U| THERE'S [{len(list_of_files)}] SONGS ALREADY DOWNLOADED.")

app = FastAPI()
app.mount("/static", StaticFiles(directory="frontend"), name="frontend")


@app.get("/")
def homepage():
    return FileResponse("frontend/index.html")


@app.get("/games/classic")
def games():
    return FileResponse("frontend/games/classic.html")


@app.get("/game-start")
async def game_start(
    mode: str,
    categories: list[str] = Query(default=["offline"])
):
    print("MODE:", mode)
    print("CATEGORIES:", categories)

    songs_data = []

    if mode == "classic":
        for category in categories:
            with open(f"frontend/assets/classic-songs/{category}.json", "r", encoding="utf-8") as file:
                file_result = json.load(file)
                songs_data.append(
                    {category: file_result}
                )

    return songs_data



# # YT-DLP
# Download song
@app.get("/download")
def download_song(url: str, time: int):
    # Check if the song is already downloaded in "downloads" folder
    # (Offline songs should always be in "downloads" folder)
    list_of_files = [f.stem for f in DOWNLOAD_DIR.iterdir()]
    if url in list_of_files:
        print(f"|6-U| Song already downloaded [{url}.webm].")
        return {
            "url": f"/audio/{url}.webm"
        }



    # Download song
    options = {
        "format": "bestaudio/best",
        "outtmpl": str(DOWNLOAD_DIR / "%(id)s.%(ext)s"),
        "noplaylist": True,
        "download_ranges": download_range_func(None, [(0+time, 30+time)]),
        "force_keyframes_at_cuts": True # for yt links. necessary for the start time of "download_ranges"
    }

    with yt_dlp.YoutubeDL(options) as ydl:
        info = ydl.extract_info(url, download=True)
        filename = ydl.prepare_filename(info)

    return {
        "title": info["title"],
        "url": f"/audio/{Path(filename).name}"
    }

# Upload song to an url
@app.get("/audio/{filename}")
def get_audio(filename: str):
    file_path = DOWNLOAD_DIR / filename

    return FileResponse(
        file_path,
        media_type="audio/mpeg",
        filename=filename
    )