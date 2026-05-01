from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from sqlalchemy import func

import models
import schemas
from database import engine, get_db

# Create tables if they don't exist
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Business Listings API")

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, modify in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/listings/bulk", response_model=dict)
def create_bulk_listings(listings: List[schemas.ListingCreate], db: Session = Depends(get_db)):
    try:
        db_listings = [models.Listing(**listing.model_dump()) for listing in listings]
        db.add_all(db_listings)
        db.commit()
        return {"message": f"Successfully inserted {len(db_listings)} listings."}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/dashboard/city-count")
def get_city_count(db: Session = Depends(get_db)):
    result = db.query(models.Listing.city, func.count(models.Listing.id).label('count')).group_by(models.Listing.city).all()
    return [{"name": row.city or "Unknown", "value": row.count} for row in result]

@app.get("/api/dashboard/category-count")
def get_category_count(db: Session = Depends(get_db)):
    result = db.query(models.Listing.category, func.count(models.Listing.id).label('count')).group_by(models.Listing.category).all()
    return [{"name": row.category or "Unknown", "value": row.count} for row in result]

@app.get("/api/dashboard/source-count")
def get_source_count(db: Session = Depends(get_db)):
    result = db.query(models.Listing.source, func.count(models.Listing.id).label('count')).group_by(models.Listing.source).all()
    return [{"name": row.source or "Unknown", "value": row.count} for row in result]
