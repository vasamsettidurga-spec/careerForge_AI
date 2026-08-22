from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

class StudentSkillSchema(BaseModel):
    id: str
    name: str
    category: str
    current_score: float
    target_score: float
    confidence: float
    priority: str
    last_evaluated: Optional[datetime] = None

class ProfileBase(BaseModel):
    full_name: str = "Alex Kumar"
    email: str = "alex.kumar@example.com"
    headline: str = "Aspiring Full Stack Engineer"
    education: str = "B.Tech in Computer Science"
    experience_years: float = 1.0
    location: str = "Bangalore, India"
    daily_study_time_hours: float = 3.0

class ProfileResponse(ProfileBase):
    id: str
    user_id: str
    skills: List[StudentSkillSchema] = []

class CareerGoalInput(BaseModel):
    target_role: str = Field(..., example="Full Stack Developer")
    target_industry: Optional[str] = "SaaS & FinTech"
    target_companies: List[str] = ["Razorpay", "Swiggy", "Zomato", "Stripe"]
    target_salary: Optional[str] = "₹8–10 LPA"
    target_location: Optional[str] = "Bangalore / Remote"
    target_timeline_months: int = 6
    daily_study_time: float = 3.0
    existing_skills: List[str] = ["React", "JavaScript", "SQL", "Git"]

class CareerGoalAnalysisResponse(BaseModel):
    target_profile: Dict[str, Any]
    current_vs_required_skills: List[Dict[str, Any]]
    skill_gaps: Dict[str, List[str]]
    strategy: List[str]
