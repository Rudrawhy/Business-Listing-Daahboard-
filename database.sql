CREATE DATABASE IF NOT EXISTS business_listings_db;
USE business_listings_db;

CREATE TABLE IF NOT EXISTS listing_master (
    id INT AUTO_INCREMENT PRIMARY KEY,
    business_name VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    city VARCHAR(100),
    address TEXT,
    phone VARCHAR(50),
    source VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
