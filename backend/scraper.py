import requests
from bs4 import BeautifulSoup
import time
import json

def scrape_yellowpages(pages=17):
    base_url = "https://www.yellowpages.com/search"
    search_terms = "restaurants"
    location = "New York, NY"
    
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }

    all_listings = []

    for page in range(1, pages + 1):
        print(f"Scraping page {page}...")
        params = {
            "search_terms": search_terms,
            "geo_location_terms": location,
            "page": page
        }
        
        response = requests.get(base_url, params=params, headers=headers)
        if response.status_code != 200:
            print(f"Failed to fetch page {page}")
            continue

        soup = BeautifulSoup(response.content, "html.parser")
        results = soup.find_all("div", class_="result")

        for result in results:
            name_tag = result.find("a", class_="business-name")
            name = name_tag.text.strip() if name_tag else None

            categories_tag = result.find("div", class_="categories")
            category = categories_tag.find("a").text.strip() if categories_tag and categories_tag.find("a") else "Restaurant"

            street_tag = result.find("div", class_="street-address")
            street = street_tag.text.strip() if street_tag else ""
            
            locality_tag = result.find("div", class_="locality")
            locality = locality_tag.text.strip() if locality_tag else ""
            
            address = f"{street}, {locality}".strip(", ")
            city = locality.split(",")[0].strip() if locality else "New York"

            phone_tag = result.find("div", class_="phones phone primary")
            phone = phone_tag.text.strip() if phone_tag else None

            if name:
                all_listings.append({
                    "business_name": name,
                    "category": category,
                    "city": city,
                    "address": address,
                    "phone": phone,
                    "source": "YellowPages"
                })

        # Be polite
        time.sleep(1)

    return all_listings

def upload_to_api(listings):
    api_url = "http://localhost:8000/api/listings/bulk"
    print(f"Uploading {len(listings)} listings to {api_url}...")
    
    # We can chunk it if it's too large, but 500 items is small enough for one request
    try:
        response = requests.post(api_url, json=listings)
        response.raise_for_status()
        print("Upload successful!")
        print(response.json())
    except requests.exceptions.RequestException as e:
        print(f"Failed to upload data: {e}")
        if hasattr(e, 'response') and e.response is not None:
            print(e.response.text)

if __name__ == "__main__":
    print("Starting scraper...")
    # Target 500+ listings (approx 30 per page, 17 pages = 510)
    data = scrape_yellowpages(pages=17)
    print(f"Scraped {len(data)} listings.")
    
    if data:
        upload_to_api(data)
    else:
        print("No data scraped.")
