import requests
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Get HuggingFace API key from .env
API_KEY = os.getenv("HUGGINGFACE_API_KEY")

# Faster diffusion model
API_URL = "https://router.huggingface.co/hf-inference/models/stabilityai/sdxl-turbo"

# Request headers
headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
    "Accept": "image/png"
}


def generate_poster(product_name, description):

    # Poster prompt
    prompt = f"""
    Professional ecommerce advertisement poster for {product_name}.
    Product photography style.
    Studio lighting.
    Modern marketing design.
    Bold typography.
    Tagline: {description}.
    Clean background.
    """

    try:
        response = requests.post(
            API_URL,
            headers=headers,
            json={"inputs": prompt}
        )

        # Debug info
        print("STATUS:", response.status_code)
        print("TYPE:", response.headers.get("content-type"))

        # Ensure uploads folder exists
        os.makedirs("uploads", exist_ok=True)

        # Clean filename
        safe_name = product_name.replace(" ", "_")
        filename = f"poster_{safe_name}.png"
        output_path = f"uploads/{filename}"

        # If API returns an image
        if "image" in response.headers.get("content-type", ""):

            with open(output_path, "wb") as f:
                f.write(response.content)

            return output_path

        else:
            print("HF RESPONSE:", response.text)
            return "Poster generation failed"

    except Exception as e:
        print("POSTER ERROR:", str(e))
        return "Poster generation error"