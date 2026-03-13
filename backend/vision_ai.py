import os
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def detect_product(file_path):

    with open(file_path, "rb") as f:
        image_bytes = f.read()

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite-preview",
        contents=[
            """
            Analyze this product image and generate:

            1. Product Name
            2. Short Description
            3. Marketing Description
            4. SEO Keywords

            Return the result clearly formatted.
            """,
            types.Part.from_bytes(
                data=image_bytes,
                mime_type="image/jpeg"
            )
        ]
    )

    return response.text