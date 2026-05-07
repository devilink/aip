from sqlalchemy import Column, Integer, String, Float, ForeignKey, Boolean, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String) # 'farmer' or 'investor'
    created_at = Column(DateTime, default=datetime.utcnow)

class FarmerProfile(Base):
    __tablename__ = "farmer_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    full_name = Column(String)
    location = Column(String)
    experience_years = Column(Integer)
    
    user = relationship("User")
    projects = relationship("Project", back_populates="farmer")

class InvestorProfile(Base):
    __tablename__ = "investor_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    full_name = Column(String)
    budget = Column(Float)
    preferred_crop_type = Column(String) # E.g., 'Cereals, Vegetables'
    risk_tolerance = Column(Integer) # 1 (Low) to 5 (High)
    
    user = relationship("User")
    investments = relationship("Investment", back_populates="investor")

class Project(Base):
    __tablename__ = "projects"
    
    id = Column(Integer, primary_key=True, index=True)
    farmer_id = Column(Integer, ForeignKey("farmer_profiles.id"))
    title = Column(String)
    description = Column(String)
    crop_type = Column(String)
    land_size_acres = Column(Float)
    funding_required = Column(Float)
    funding_secured = Column(Float, default=0.0)
    duration_months = Column(Integer)
    historical_yield_score = Column(Float) # Used for ML
    environmental_score = Column(Float) # Used for ML
    risk_factor = Column(Integer) # 1 to 5, Used for ML
    status = Column(String, default="open") # open, funded, in_progress, completed
    
    farmer = relationship("FarmerProfile", back_populates="projects")
    investments = relationship("Investment", back_populates="project")

class Investment(Base):
    __tablename__ = "investments"
    
    id = Column(Integer, primary_key=True, index=True)
    project_id = Column(Integer, ForeignKey("projects.id"))
    investor_id = Column(Integer, ForeignKey("investor_profiles.id"))
    amount = Column(Float)
    status = Column(String, default="active") # active, completed
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    project = relationship("Project", back_populates="investments")
    investor = relationship("InvestorProfile", back_populates="investments")
