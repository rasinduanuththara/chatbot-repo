from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import ollama

from database import search_phones, get_available_phones

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

def format_phone_data(phones):
    if not phones:
        return "No matching phones found in database."

    data = ""
    for phone in phones:
        data += f"""
Brand: {phone['brand']}
Model: {phone['model']}
Price: Rs.{phone['price']}
Storage: {phone['storage']}
RAM: {phone['ram']}
Color: {phone['color']}
Stock: {phone['stock_status']}
"""
    return data

def ask_ollama(user_message, phone_data):
    prompt = f"""
You are a phone store chatbot.
Answer only phone store related questions.
Use only this phone data:

{phone_data}

Customer question:
{user_message}
"""

    response = ollama.chat(
        model="llama3.2",
        messages=[{"role": "user", "content": prompt}]
    )

    return response["message"]["content"]

@app.post("/chat")
def chat(request: ChatRequest):
    message = request.message.lower()

    if "show" in message or "available" in message or "all phones" in message:
        phones = get_available_phones()
    else:
        phones = search_phones(request.message)

    phone_data = format_phone_data(phones)
    reply = ask_ollama(request.message, phone_data)

    return {
        "reply": reply,
        "products": phones
    }