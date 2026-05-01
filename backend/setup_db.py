import os
import mysql.connector
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
database_url = os.getenv("DATABASE_URL")

if not database_url:
    print("Error: DATABASE_URL not found in .env file.")
    exit(1)

# Extract password from the connection string
# Format: mysql+mysqlconnector://root:PASSWORD@localhost:3306/business_listings_db
try:
    auth_part = database_url.split("://")[1].split("@")[0]
    username = auth_part.split(":")[0]
    password = auth_part.split(":")[1] if ":" in auth_part else ""
except Exception as e:
    print("Could not parse database URL. Did you update the .env file?")
    exit(1)

try:
    print(f"Connecting to MySQL as '{username}'...")
    # Connect without specifying a database to create it first
    connection = mysql.connector.connect(
        host='localhost',
        user=username,
        password=password,
        port=3306
    )
    cursor = connection.cursor()
    
    print("Creating database 'business_listings_db' if it doesn't exist...")
    cursor.execute("CREATE DATABASE IF NOT EXISTS business_listings_db;")
    connection.commit()
    cursor.close()
    connection.close()
    print("✅ Database created successfully!")
    
    # Now that the DB exists, let SQLAlchemy create the tables
    print("Creating tables...")
    from database import engine
    from models import Base
    Base.metadata.create_all(bind=engine)
    print("✅ Tables created successfully! You are good to go.")

except Exception as e:
    print(f"❌ Error connecting to MySQL: {e}")
    print("Please double check your password in the .env file.")
