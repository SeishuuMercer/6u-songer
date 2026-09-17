from fastapi import FastAPI, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import json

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
        # Tests offline
        if "offline" in categories:
            with open("frontend/assets/classic-songs/offline.json", "r", encoding="utf-8") as file:
                file_result = json.load(file)[0]
                songs_data.append(file_result)

    return songs_data