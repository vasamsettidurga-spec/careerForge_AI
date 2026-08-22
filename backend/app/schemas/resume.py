from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class ResumeSectionInput(BaseModel):
    summary: Optional[str] = None
    skills: List[str] = []
    experience: List[Dict[str, Any]] = []
    projects: List[Dict[str, Any]] = []
    education: List[Dict[str, Any]] = []

class ResumeResponse(BaseModel):
    id: str
    title: str
    summary: str
    ats_score: float
    completeness: float
    missing_keywords: List[str]
    sections: Dict[str, Any]

class ResumeImproveInput(BaseModel):
    section_name: str
    content: str
    target_job: Optional[str] = None
