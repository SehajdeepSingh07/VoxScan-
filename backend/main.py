from pathlib import Path

from fastapi import FastAPI, File, Form, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

BASE_DIR = Path(__file__).resolve().parents[1]

app = FastAPI(title="VoxScan API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory=str(BASE_DIR)), name="static")


@app.post("/api/image-to-text")
async def image_to_text(file: UploadFile = File(...)):
    return {"filename": file.filename, "extracted_text": "Sample text extracted from image..."}


@app.post("/api/text-to-audio")
async def text_to_audio(text: str = Form(...)):
    return {"message": "Audio generated successfully", "audio_url": "/downloads/sample.mp3"}


@app.post("/api/image-to-audio")
async def image_to_audio(file: UploadFile = File(...)):
    return {"message": "Image analyzed and audio generated"}
