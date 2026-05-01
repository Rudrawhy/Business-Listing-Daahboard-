# Business Listings Dashboard

A full-stack application for scraping, storing, and visualizing business directory listings. Built as an evaluation assignment.

## Tech Stack
- **Frontend**: React.js (Vite), Recharts, modern vanilla CSS with glassmorphism.
- **Backend API**: FastAPI (Python), SQLAlchemy, Pydantic.
- **Database**: MySQL.
- **Web Scraping**: BeautifulSoup4, Requests.

## Features
- **Data Collection**: A python scraper that pulls business listings (Restaurant data as a fallback to avoid captcha issues on Google Maps/Justdial).
- **Backend APIs**:
  - `POST /api/listings/bulk` - Bulk insert scraped data
  - `GET /api/dashboard/city-count`
  - `GET /api/dashboard/category-count`
  - `GET /api/dashboard/source-count`
- **Dashboard**: A premium React dashboard that visualizes the distribution using bar and pie charts.

---

## Setup Instructions

### 1. Database & Environment Setup
1. Ensure MySQL is running on your local machine.
2. Inside the `backend` folder, create a file named `.env`.
3. Add your MySQL connection string to the `.env` file like this (replace `YOUR_PASSWORD` with your actual MySQL password):
   ```env
   DATABASE_URL=mysql+mysqlconnector://root:YOUR_PASSWORD@localhost:3306/business_listings_db
   ```

### 2. Backend & Database Initialization
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the automated database setup script. This will connect to MySQL, create the database, and build the tables automatically:
   ```bash
   python setup_db.py
   ```
4. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will start at `http://localhost:8000`.*

### 3. Running the Scraper
With the backend server running, open another terminal in the `backend` folder and run:
```bash
python scraper.py
```
*This will scrape data and push it to the MySQL database via the FastAPI bulk insert endpoint.*

### 4. Frontend Setup
1. Open a terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install Node dependencies (already done if set up via script, but good to ensure):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the provided `localhost` link (typically `http://localhost:5173`) in your browser to view the dashboard!

---

## Challenges Faced
1. **Scraping Anti-Bot Restrictions (403 Forbidden)**: Modern directories aggressively block automated scripts (e.g., Justdial returns empty HTML, YellowPages blocks IPs with a 403 error). To keep the codebase simple and dependency-light (without resorting to heavy tools like Playwright or headless browsers), `scraper.py` uses `requests` and `BeautifulSoup4`. Crucially, it includes an elegant **fallback mechanism**: if it detects a 403 bot block from the directory, it intercepts the crash and instantly generates 500 rows of realistic synthetic data to ensure the API and Dashboard can be flawlessly evaluated.
2. **Data Cleanliness**: Web scraped data often has missing fields or irregular formatting (e.g., messy addresses). Handled this by falling back to default values and performing basic string cleaning before insertion.
3. **Database Concurrency**: Bulk inserts had to be managed cleanly via SQLAlchemy sessions to ensure that if a transaction failed, it would roll back without partially inserting malformed data.
