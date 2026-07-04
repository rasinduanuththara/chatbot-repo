import ollama
from database import search_phones

def format_phone_data(phones):
    if not phones:
        return "No matching phones found in the database."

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
You are a chatbot for a phone store.

Rules:
- Answer only phone store related questions.
- Use only the phone data provided below.
- Do not invent phone models, prices, or stock.
- If the user asks unrelated questions, say:
  "Sorry, I can only answer phone store related questions."

Phone data:
{phone_data}

Customer question:
{user_message}
"""

    response = ollama.chat(
        model="llama3.2",
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return response["message"]["content"]


while True:
    user_input = input("You: ")

    if user_input.lower() in ["bye", "exit", "quit"]:
        print("Bot: Thank you for contacting our phone store.")
        break

    phone_results = search_phones(user_input)
    phone_data = format_phone_data(phone_results)

    reply = ask_ollama(user_input, phone_data)

    print("Bot:", reply)