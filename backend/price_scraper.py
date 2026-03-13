import requests
from bs4 import BeautifulSoup


def scrape_prices(product_name):

    query = product_name.replace(" ", "+")
    url = f"https://www.google.com/search?q={query}+price"

    headers = {
        "User-Agent": "Mozilla/5.0"
    }

    response = requests.get(url, headers=headers)

    soup = BeautifulSoup(response.text, "html.parser")

    prices = []

    for span in soup.find_all("span"):
        text = span.get_text()

        if "₹" in text:
            prices.append(text)

    return prices[:5]