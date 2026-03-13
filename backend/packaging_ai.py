import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_packaging(product_info):

    prompt = f"""
    The product is: {product_info}

    Generate packaging instructions including:
    1. Recommended box dimensions (cm)
    2. Packing materials required
    3. Step-by-step packing instructions
    4. Estimated package weight
    5. Protection tips for shipping

    Format the output clearly.
    """

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite-preview",
        contents=prompt
    )

    return response.text