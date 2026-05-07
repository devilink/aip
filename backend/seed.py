import requests
import json

BASE_URL = "http://127.0.0.1:8000"

def seed_db():
    print("Seeding database...")
    
    # 1. Create a Farmer
    farmer_data = {
        "user": {"email": "farmer1@example.com", "password": "password123", "role": "farmer"},
        "profile": {"full_name": "John Doe", "location": "Iowa", "experience_years": 10}
    }
    r = requests.post(f"{BASE_URL}/register/farmer", json=farmer_data)
    print("Farmer Registration:", r.status_code, r.json())
    farmer_id = r.json().get('id') if r.status_code == 200 else 1

    # 2. Create an Investor
    investor_data = {
        "user": {"email": "investor1@example.com", "password": "password123", "role": "investor"},
        "profile": {"full_name": "Jane Smith", "budget": 100000.0, "preferred_crop_type": "Wheat", "risk_tolerance": 2}
    }
    r = requests.post(f"{BASE_URL}/register/investor", json=investor_data)
    print("Investor Registration:", r.status_code, r.json())
    investor_id = r.json().get('id') if r.status_code == 200 else 1

    # 3. Create Projects
    projects = [
        {
            "farmer_id": farmer_id,
            "title": "Winter Wheat Expansion",
            "description": "Looking to expand our winter wheat crop over 100 acres.",
            "crop_type": "Wheat",
            "land_size_acres": 100.0,
            "funding_required": 50000.0,
            "duration_months": 8,
            "historical_yield_score": 8.5,
            "environmental_score": 7.0,
            "risk_factor": 2
        },
        {
            "farmer_id": farmer_id,
            "title": "Organic Corn Trial",
            "description": "Trying out organic corn farming methods.",
            "crop_type": "Corn",
            "land_size_acres": 50.0,
            "funding_required": 25000.0,
            "duration_months": 6,
            "historical_yield_score": 6.0,
            "environmental_score": 8.5,
            "risk_factor": 4
        },
        {
            "farmer_id": farmer_id,
            "title": "Soybean Harvest",
            "description": "Standard soybean operation.",
            "crop_type": "Soybeans",
            "land_size_acres": 200.0,
            "funding_required": 75000.0,
            "duration_months": 5,
            "historical_yield_score": 9.2,
            "environmental_score": 6.0,
            "risk_factor": 3
        }
    ]

    for p in projects:
        r = requests.post(f"{BASE_URL}/projects", json=p)
        print(f"Project '{p['title']}' Created:", r.status_code)
    
    print("\nGetting AI Matches for Investor...")
    r = requests.get(f"{BASE_URL}/matches/{investor_id}")
    if r.status_code == 200:
        matches = r.json().get('recommended_projects', [])
        for m in matches:
            print(f"Match Score: {m['match_score']}% | Project: {m['project']['title']} ({m['project']['crop_type']})")
    else:
        print("Failed to get matches:", r.json())

if __name__ == "__main__":
    try:
        seed_db()
    except requests.exceptions.ConnectionError:
        print("Backend is not running. Please start it with 'uvicorn main:app --reload'")
