import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def suggest_price(product, prices):

    prompt = f"""
    Product: {product}

    Competitor prices:
    {prices}

    Analyze the prices and suggest:

    1. Recommended selling price
    2. Minimum price
    3. Premium price
    4. Short explanation
    """

    response = client.models.generate_content(
        model="gemini-3.1-flash-lite-preview",
        contents=prompt
    )

    return response.text