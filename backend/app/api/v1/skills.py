from fastapi import APIRouter
from typing import List
from app.schemas.career_goal import StudentSkillSchema

router = APIRouter(prefix="/skills", tags=["Skills"])

@router.get("", response_model=List[StudentSkillSchema])
async def get_skills():
    return [
        StudentSkillSchema(id="s1", name="React", category="Frontend", current_score=78, target_score=85, confidence=82, priority="HIGH"),
        StudentSkillSchema(id="s2", name="JavaScript", category="Language", current_score=72, target_score=85, confidence=78, priority="MEDIUM"),
        StudentSkillSchema(id="s3", name="Node.js", category="Backend", current_score=52, target_score=80, confidence=55, priority="CRITICAL"),
        StudentSkillSchema(id="s4", name="PostgreSQL", category="Database", current_score=68, target_score=75, confidence=70, priority="MEDIUM"),
        StudentSkillSchema(id="s5", name="Docker", category="DevOps", current_score=31, target_score=65, confidence=35, priority="CRITICAL"),
        StudentSkillSchema(id="s6", name="AWS", category="Cloud", current_score=22, target_score=60, confidence=25, priority="HIGH")
    ]
