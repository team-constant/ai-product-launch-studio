from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from background_remove import remove_background
import shutil
from auth import router as auth_router
from vision_ai import detect_product
from packaging_ai import generate_packaging
from seo_ai import generate_seo
import os
from price_scraper import scrape_prices
from price_ai import suggest_price
from poster_ai import generate_poster

app = FastAPI()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home route
@app.get("/")
def home():
    return {"message": "AI Product Launch Studio Backend Running"}

# Auth routes
app.include_router(auth_router)

# Upload product route
@app.post("/upload-product")
async def upload_product(file: UploadFile = File(...)):

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    output_path = os.path.join(UPLOAD_DIR, "clean_" + file.filename)

    remove_background(file_path, output_path)

    return {
        "message": "Background removed",
        "clean_image": output_path
    }

@app.post("/detect-product")
def detect(file_path: str):

    result = detect_product(file_path)

    return {"product_details": result}

@app.post("/generate-packaging")
def packaging(product_info: str):

    result = generate_packaging(product_info)

    return {"packaging": result}

@app.post("/generate-seo")
def seo(product_info: str):

    result = generate_seo(product_info)

    return {"seo": result}


@app.post("/suggest-price")
def price(product_name: str):

    prices = scrape_prices(product_name)

    result = suggest_price(product_name, prices)

    return {
        "competitor_prices": prices,
        "price_suggestion": result
    }


@app.post("/generate-poster")
def poster(product_name: str, description: str):

    poster_path = generate_poster(product_name, description)

    return {
        "poster_image": poster_path
    }

@app.post("/launch-product")
def launch_product(file_path: str):

    # Step 1 — detect product
    product_info = detect_product(file_path)

    # Step 2 — generate SEO
    seo_data = generate_seo(product_info)

    # Step 3 — packaging instructions
    packaging_data = generate_packaging(product_info)

    # Step 4 — competitor prices
    prices = scrape_prices(product_info)

    # Step 5 — price suggestion
    price_data = suggest_price(product_info, prices)

    return {
        "product_info": product_info,
        "seo": seo_data,
        "packaging": packaging_data,
        "competitor_prices": prices,
        "price_suggestion": price_data
    }
