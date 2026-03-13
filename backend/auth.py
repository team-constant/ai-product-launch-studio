from fastapi import APIRouter
from database import db, cursor
from security import hash_password, verify_password
import mysql.connector

router = APIRouter()

# Register User
@router.post("/register")
def register(name: str, email: str, password: str):

    try:
        hashed = hash_password(password)

        query = "INSERT INTO users (name,email,password) VALUES (%s,%s,%s)"
        cursor.execute(query, (name, email, hashed))
        db.commit()

        return {"message": "User registered successfully"}

    except mysql.connector.Error as err:
        return {"error": str(err)}


# Login User
@router.post("/login")
def login(email: str, password: str):

    try:
        query = "SELECT * FROM users WHERE email=%s"
        cursor.execute(query, (email,))
        user = cursor.fetchone()

        if not user:
            return {"error": "User not found"}

        stored_password = user[3]

        if not verify_password(password, stored_password):
            return {"error": "Incorrect password"}

        return {"message": "Login successful"}

    except mysql.connector.Error as err:
        return {"error": str(err)}