from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import pandas as pd

from database import engine, get_db
import models
import schemas
from ml_recommender import AgriculturalMatchmaker

# Create all tables (In production, use Alembic for migrations)
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="FarmEmpower API", description="AI-Powered Agricultural Investment Platform")

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize AI Matchmaker
matchmaker = AgriculturalMatchmaker()

@app.get("/")
def read_root():
    return {"message": "Welcome to FarmEmpower API"}

# --- Auth & Onboarding Routes ---

@app.post("/register/farmer", response_model=schemas.FarmerProfile)
def register_farmer(data: schemas.FarmerRegister, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == data.user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = models.User(email=data.user.email, hashed_password=data.user.password, role="farmer")
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    new_profile = models.FarmerProfile(
        user_id=new_user.id,
        full_name=data.profile.full_name,
        location=data.profile.location,
        experience_years=data.profile.experience_years
    )
    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)
    
    return new_profile

@app.post("/register/investor", response_model=schemas.InvestorProfile)
def register_investor(data: schemas.InvestorRegister, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == data.user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    new_user = models.User(email=data.user.email, hashed_password=data.user.password, role="investor")
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    new_profile = models.InvestorProfile(
        user_id=new_user.id,
        full_name=data.profile.full_name,
        budget=data.profile.budget,
        preferred_crop_type=data.profile.preferred_crop_type,
        risk_tolerance=data.profile.risk_tolerance
    )
    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)
    
    return new_profile

# --- Project & Farming Routes ---

@app.post("/projects", response_model=schemas.Project)
def create_project(project: schemas.ProjectCreate, db: Session = Depends(get_db)):
    db_project = models.Project(**project.model_dump())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@app.get("/projects", response_model=List[schemas.Project])
def list_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).filter(models.Project.status == "open").all()

# --- Investment & Transaction Routes ---

@app.post("/invest", response_model=schemas.Investment)
def invest_in_project(inv: schemas.InvestmentCreate, db: Session = Depends(get_db)):
    # Check if project exists
    project = db.query(models.Project).filter(models.Project.id == inv.project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Check if investor exists
    investor = db.query(models.InvestorProfile).filter(models.InvestorProfile.id == inv.investor_id).first()
    if not investor:
        raise HTTPException(status_code=404, detail="Investor not found")
    
    if investor.budget < inv.amount:
        raise HTTPException(status_code=400, detail="Insufficient budget")
    
    # Process Investment
    new_investment = models.Investment(
        project_id=inv.project_id,
        investor_id=inv.investor_id,
        amount=inv.amount
    )
    
    # Update Project and Investor Budget
    project.funding_secured += inv.amount
    investor.budget -= inv.amount
    
    if project.funding_secured >= project.funding_required:
        project.status = "funded"
        
    db.add(new_investment)
    db.commit()
    db.refresh(new_investment)
    
    return new_investment

# --- AI Matchmaking Routes ---

@app.get("/matches/{investor_id}")
def get_project_matches(investor_id: int, db: Session = Depends(get_db)):
    investor = db.query(models.InvestorProfile).filter(models.InvestorProfile.id == investor_id).first()
    if not investor:
        raise HTTPException(status_code=404, detail="Investor not found")
    
    projects = db.query(models.Project).filter(models.Project.status == "open").all()
    if not projects:
        return {"recommended_projects": []}
    
    # Convert projects to DataFrame
    projects_data = []
    for p in projects:
        projects_data.append({
            'id': p.id,
            'crop_type': p.crop_type,
            'land_size_acres': p.land_size_acres,
            'historical_yield_score': p.historical_yield_score,
            'environmental_score': p.environmental_score,
            'risk_factor': p.risk_factor
        })
    projects_df = pd.DataFrame(projects_data)
    
    try:
        # Fit model on current open projects
        matchmaker.fit_projects(projects_df)
        
        investor_pref = {
            'preferred_crop_type': investor.preferred_crop_type,
            'target_land_size': 50, # Dummy fallback if not in profile
            'expected_yield': 7.0, # Dummy fallback
            'preferred_environmental_score': 8.0, # Dummy fallback
            'risk_tolerance': investor.risk_tolerance
        }
        
        recs = matchmaker.get_recommendations(investor_pref, top_n=5)
        
        # Enrich recommendations with full project data
        enriched_recs = []
        for r in recs:
            full_proj = db.query(models.Project).filter(models.Project.id == r['project_id']).first()
            if full_proj:
                enriched_recs.append({
                    "match_score": r['match_score'],
                    "project": full_proj
                })
        
        return {"recommended_projects": enriched_recs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Run with: uvicorn main:app --reload
