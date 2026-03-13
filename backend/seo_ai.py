import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_seo(product_info):

    prompt = f"""
    Product information:
    {product_info}

    Generate:

    1. Primary SEO keywords
    2. Long-tail keywords
    3. Product tags
    4. Search-optimized title

    Format clearly.
    """

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite-preview",
        contents=prompt
    )

    return response.text