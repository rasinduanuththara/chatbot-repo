import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password=os.getenv("MYSQL_PASSWORD"),
        database="phone_store"
    )

def search_phones(user_message):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    search_text = "%" + user_message.lower() + "%"

    query = """
    SELECT id, brand, model, price, storage, ram, color, stock_status,
           COALESCE(image, '') AS image
    FROM phones
    WHERE LOWER(brand) LIKE %s
       OR LOWER(model) LIKE %s
       OR LOWER(storage) LIKE %s
       OR LOWER(ram) LIKE %s
       OR LOWER(color) LIKE %s
    """

    cursor.execute(query, (
        search_text,
        search_text,
        search_text,
        search_text,
        search_text
    ))

    phones = cursor.fetchall()

    cursor.close()
    conn.close()

    return phones

def get_available_phones():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
    SELECT id, brand, model, price, storage, ram, color, stock_status,
           COALESCE(image, '') AS image
    FROM phones
    WHERE LOWER(stock_status) = 'available'
    """

    cursor.execute(query)
    phones = cursor.fetchall()

    cursor.close()
    conn.close()

    return phones