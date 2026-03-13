import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Sriganthk@03",
    database="ai_product_studio"
)

cursor = db.cursor()