from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app = FastAPI()
app.mount("/static", StaticFiles(directory="frontend"), name="frontend")

@app.get("/")
def homepage():
    return FileResponse("frontend/index.html")

@app.get("/games/classic")
def games():
    return FileResponse("frontend/games/classic.html")