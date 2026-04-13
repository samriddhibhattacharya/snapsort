from fastapi import FastAPI, UploadFile, File, Form
from database import participants_collection, events_collection, event_photos_collection
import os
from face_utils import generate_embedding, cosine_similarity
from fastapi.middleware.cors import CORSMiddleware
from bson import ObjectId
from datetime import datetime
from email_utils import send_email
from fastapi.staticfiles import StaticFiles

app = FastAPI()

os.makedirs("uploads", exist_ok=True)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow all for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

@app.get("/")
def home():
    return {"message": "SnapSort Backend Running"}

@app.post("/add-participant")
async def add_participant(
    name: str = Form(...),
    email: str = Form(...),
    photo: UploadFile = File(...)
):
    email = email.strip().lower()

    # CHECK IF EMAIL ALREADY EXISTS
    existing_participant = participants_collection.find_one({"email": email})

    if existing_participant:
        return {"error": "Participant already registered"}

    file_path = f"uploads/{photo.filename}"

    # Save image
    with open(file_path, "wb") as buffer:
        buffer.write(await photo.read())

    # Generate embedding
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
        "status": "Participant Registered Successfully",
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

    from bson.errors import InvalidId

    try:
        event_object_id = ObjectId(event_id)
    except InvalidId:
        return {"error": "Invalid event id"}

    try:
        photos = list(event_photos_collection.find({"event_id": event_object_id}))
    except Exception as e:
        return {"error": str(e)}

    grouped = {}

    for photo in photos:

        matched = photo.get("matched_emails", [])
        filename = photo.get("filename")

        for email in matched:
            if email not in grouped:
                grouped[email] = []

            grouped[email].append(f"uploads/{filename}")

    # send emails safely
    for email, images in grouped.items():
        try:
            send_email(email,images)
        except Exception as e:
            print("Email error:", e)
    return{
        "grouped_photos": grouped,
        "mail_status": "Emails sent successfully"
    }

        
