from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class ReadinessResponse(BaseModel):
    overall_score: float
    technical_skills_score: float
    project_score: float
    resume_score: float
    interview_score: float
    job_match_score: float
    strengths: List[str]
    weaknesses: List[str]
    recommendations: List[str]
    next_best_action: str
