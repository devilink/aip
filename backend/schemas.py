from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# Base User
class UserBase(BaseModel):
    email: str
    role: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    created_at: datetime
    class Config:
        from_attributes = True

# Farmer
class FarmerProfileCreate(BaseModel):
    full_name: str
    location: str
    experience_years: int

class FarmerRegister(BaseModel):
    user: UserCreate
    profile: FarmerProfileCreate

class FarmerProfile(BaseModel):
    id: int
    user_id: int
    full_name: str
    location: str
    experience_years: int
    class Config:
        from_attributes = True

# Investor
class InvestorProfileCreate(BaseModel):
    full_name: str
    budget: float
    preferred_crop_type: str
    risk_tolerance: int

class InvestorRegister(BaseModel):
    user: UserCreate
    profile: InvestorProfileCreate

class InvestorProfile(BaseModel):
    id: int
    user_id: int
    full_name: str
    budget: float
    preferred_crop_type: str
    risk_tolerance: int
    class Config:
        from_attributes = True

# Project
class ProjectCreate(BaseModel):
    farmer_id: int
    title: str
    description: str
    crop_type: str
    land_size_acres: float
    funding_required: float
    duration_months: int
    historical_yield_score: float
    environmental_score: float
    risk_factor: int

class Project(ProjectCreate):
    id: int
    funding_secured: float
    status: str
    class Config:
        from_attributes = True

# Investment
class InvestmentCreate(BaseModel):
    project_id: int
    investor_id: int
    amount: float

class Investment(BaseModel):
    id: int
    project_id: int
    investor_id: int
    amount: float
    status: str
    timestamp: datetime
    class Config:
        from_attributes = True
