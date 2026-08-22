from fastapi import APIRouter
from app.schemas.career_goal import CareerGoalInput, CareerGoalAnalysisResponse
from app.services.career_goal_service import CareerGoalAnalyzer

router = APIRouter(prefix="/career-goal", tags=["Career Goal"])

@router.post("/analyze", response_model=CareerGoalAnalysisResponse)
async def analyze_career_goal(goal_input: CareerGoalInput):
    analyzer = CareerGoalAnalyzer()
    return await analyzer.analyze_goal(goal_input)
