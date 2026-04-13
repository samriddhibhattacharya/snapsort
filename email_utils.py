import smtplib
from email.message import EmailMessage
import os

SENDER_EMAIL = "sbhattacharya2510@gmail.com"
APP_PASSWORD = "vffomginsnzymmma"

def send_email(receiver_email, image_paths):

    msg = EmailMessage()
    msg["Subject"] = "Your Event Photos - SnapSort"
    msg["From"] = SENDER_EMAIL
    msg["To"] = receiver_email

    msg.set_content("Hello! Here are your photos from the event.")

    for image_path in image_paths:
        with open(image_path, "rb") as f:
            file_data = f.read()
            file_name = os.path.basename(image_path)

        msg.add_attachment(
            file_data,
            maintype="image",
            subtype="jpeg",
            filename=file_name
        )

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
        smtp.login(SENDER_EMAIL, APP_PASSWORD)
        smtp.send_message(msg)

    print("Email sent to:", receiver_email)