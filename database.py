from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")

db = client["snapsort_db"]

participants_collection = db["participants"]
events_collection = db["events"]
event_photos_collection = db["event_photos"]

print("Connected to MongoDB successfully!")