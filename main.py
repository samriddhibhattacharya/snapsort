from fastapi import FastAPI, UploadFile, File, Form
from database import participants_collection, events_collection, event_photos_collection
import os
from face_utils import generate_embedding, cosine_similarity
from fastapi import UploadFile, File
from typing import List
import shutil
from fastapi.middleware.cors import CORSMiddleware
from database import events_collection
from bson import ObjectId
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow all for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "SnapSort Backend Running"}

@app.post("/add-participant")
async def add_participant(
    name: str = Form(...),
    email: str = Form(...),
    photo: UploadFile = File(...)
):
    file_path = f"uploads/{photo.filename}"

    # Save image
    with open(file_path, "wb") as buffer:
        buffer.write(await photo.read())

    # Generate face embedding
    embedding = generate_embedding(file_path)

    if embedding is None:
        return {"error": "No face detected. Please upload a clear front-facing image."}

    participant_data = {
        "name": name,
        "email": email,
        "photo_filename": photo.filename,
        "embedding": embedding
    }

    participants_collection.insert_one(participant_data)

    return {
        "status": "Participant Added with Face Encoding",
        "name": name,
        "email": email
    }
@app.get("/participants")
def get_participants():
    participants = list(participants_collection.find({}, {"_id": 0}))
    return participants

@app.post("/upload-event")
async def upload_event(
    event_id: str = Form(...),
    files: list[UploadFile] = File(...)
):

    participants = list(participants_collection.find({}))

    for file in files:

        file_path = f"uploads/{file.filename}"

        # Save file
        with open(file_path, "wb") as buffer:
            buffer.write(await file.read())

        embedding = generate_embedding(file_path)

        if embedding is None:
            continue

        matched_emails = []

        for participant in participants:

            similarity = cosine_similarity(
                embedding,
                participant["embedding"]
            )

            if similarity > 0.5:
                matched_emails.append(participant["email"])

        # Store photo record linked to event
        event_photos_collection.insert_one({
            "event_id": ObjectId(event_id),
            "filename": file.filename,
            "matched_emails": matched_emails
        })

    return {"message": "Photos processed and stored under event"}


@app.post("/create-event")
async def create_event(
    event_title: str = Form(...),
    event_date: str = Form(...)
):
    event_data = {
        "event_title": event_title,
        "event_date": event_date,
        "created_at": datetime.utcnow()
    }

    result = events_collection.insert_one(event_data)

    return {
        "message": "Event created successfully",
        "event_id": str(result.inserted_id),
        "event_title": event_title
    }

@app.get("/get-event-results/{event_id}")
def get_event_results(event_id: str):

    photos = list(event_photos_collection.find(
        {"event_id": ObjectId(event_id)}
    ))

    grouped = {}

    for photo in photos:
        for email in photo["matched_emails"]:
            if email not in grouped:
                grouped[email] = []
            grouped[email].append(photo["filename"])

    return grouped