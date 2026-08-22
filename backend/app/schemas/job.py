from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class JobAnalysisInput(BaseModel):
    job_description: str
    company: Optional[str] = "TechScale Solutions"
    role: Optional[str] = "Full Stack Engineer"

class JobRequirementItem(BaseModel):
    name: str
    required: bool
    student_has: bool
    level: str # Matching, Needs Improvement, Missing

class JobAnalysisResponse(BaseModel):
    id: str
    role: str
    company: str
    match_percentage: float
    extracted_requirements: List[JobRequirementItem]
    missing_skills: List[str]
    recommendations: List[str]
