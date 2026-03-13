import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("REMOVE_BG_API_KEY")

def remove_background(input_path, output_path):

    with open(input_path, 'rb') as image_file:

        response = requests.post(
            "https://api.remove.bg/v1.0/removebg",
            files={"image_file": image_file},
            data={"size": "auto"},
            headers={"X-Api-Key": API_KEY}
        )

    if response.status_code == 200:
        with open(output_path, "wb") as out:
            out.write(response.content)
        return output_path
    else:
        return f"Error: {response.status_code}, {response.text}"