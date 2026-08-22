from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class ProjectMilestoneSchema(BaseModel):
    id: str
    title: str
    completed: bool = False

class ProjectCreateInput(BaseModel):
    target_role: str = "Full Stack Developer"
    preferred_tech: List[str] = ["React", "Node.js", "PostgreSQL"]
    difficulty: str = "Intermediate"
    available_hours: int = 24

class ProjectResponse(BaseModel):
    id: str
    title: str
    problem_statement: str
    description: str
    difficulty: str
    estimated_hours: int
    tech_stack: List[str]
    skills_practiced: List[str]
    status: str
    milestones: List[ProjectMilestoneSchema]
    github_url: Optional[str] = None
    live_url: Optional[str] = None

class MilestoneSubmitInput(BaseModel):
    milestone_id: str
    github_link: Optional[str] = None
    notes: Optional[str] = None
