from fastapi import APIRouter, Depends
from app.schemas.career_goal import ProfileResponse, StudentSkillSchema

router = APIRouter(prefix="/profile", tags=["Profile"])

@router.get("", response_model=ProfileResponse)
async def get_profile():
    return ProfileResponse(
        id="prof-1",
        user_id="user-alex",
        full_name="Alex Kumar",
        email="alex.kumar@example.com",
        headline="Aspiring Full Stack Engineer",
        education="B.Tech in Computer Science",
        experience_years=1.0,
        location="Bangalore, India",
        daily_study_time_hours=3.0,
        skills=[
            StudentSkillSchema(id="s1", name="React", category="Frontend", current_score=78, target_score=85, confidence=82, priority="HIGH"),
            StudentSkillSchema(id="s2", name="JavaScript", category="Language", current_score=72, target_score=85, confidence=78, priority="MEDIUM"),
            StudentSkillSchema(id="s3", name="Node.js", category="Backend", current_score=52, target_score=80, confidence=55, priority="CRITICAL"),
            StudentSkillSchema(id="s4", name="PostgreSQL", category="Database", current_score=68, target_score=75, confidence=70, priority="MEDIUM"),
            StudentSkillSchema(id="s5", name="Docker", category="DevOps", current_score=31, target_score=65, confidence=35, priority="CRITICAL"),
            StudentSkillSchema(id="s6", name="AWS", category="Cloud", current_score=22, target_score=60, confidence=25, priority="HIGH")
        ]
    )
