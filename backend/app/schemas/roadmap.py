from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class LearningModuleSchema(BaseModel):
    id: str
    stage_name: str
    title: str
    description: Optional[str] = None
    difficulty: str = "Intermediate"
    estimated_time: Optional[str] = "10 hours"
    skills: List[str] = []
    priority: str = "MEDIUM"
    status: str = "not_started" # not_started, in_progress, completed

class StageSchema(BaseModel):
    stage_name: str
    modules: List[LearningModuleSchema]

class RoadmapResponse(BaseModel):
    id: str
    title: str
    career_goal: str
    total_modules: int
    completed_modules: int
    stages: List[StageSchema]

class ModuleUpdateInput(BaseModel):
    status: str # completed, in_progress, not_started
