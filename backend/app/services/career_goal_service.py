from app.core.ai.factory import get_ai_provider
from app.schemas.career_goal import CareerGoalInput, CareerGoalAnalysisResponse
from typing import Dict, Any

class CareerGoalAnalyzer:
    def __init__(self):
        self.ai = get_ai_provider()

    async def analyze_goal(self, goal_input: CareerGoalInput) -> CareerGoalAnalysisResponse:
        prompt = (
            f"Analyze the student's career goal: '{goal_input.target_role}' in '{goal_input.target_industry}'. "
            f"Target salary: '{goal_input.target_salary}'. Target location: '{goal_input.target_location}'. "
            f"Existing skills: {goal_input.existing_skills}. Daily study time: {goal_input.daily_study_time} hours."
        )
        schema = {
            "target_profile": {
                "role": goal_input.target_role,
                "expected_salary": goal_input.target_salary,
                "required_skills": ["React", "JavaScript", "Node.js", "PostgreSQL", "Docker", "AWS", "System Design"],
                "industry_demand": "High"
            },
            "current_vs_required_skills": [
                {"name": "React", "current_score": 78, "required_score": 85, "status": "Close"},
                {"name": "JavaScript", "current_score": 72, "required_score": 85, "status": "Moderate"},
                {"name": "Node.js", "current_score": 52, "required_score": 80, "status": "Critical Gap"},
                {"name": "PostgreSQL", "current_score": 68, "required_score": 75, "status": "Close"},
                {"name": "Docker", "current_score": 31, "required_score": 65, "status": "Critical Gap"},
                {"name": "AWS", "current_score": 22, "required_score": 60, "status": "High Gap"}
            ],
            "skill_gaps": {
                "critical": ["Node.js API Development", "Docker Containerization"],
                "moderate": ["AWS Fundamentals", "System Design Concepts"],
                "strengths": ["React Component Architecture", "Git Workflow", "SQL Querying"]
            },
            "strategy": [
                "Complete Node.js Backend API Deep Dive module",
                "Build a containerized SaaS project with Docker & PostgreSQL",
                "Practice 5 backend system design interview questions",
                "Optimize resume bullet points for backend developer keywords"
            ]
        }
        res = await self.ai.generate_structured(prompt, schema)
        return CareerGoalAnalysisResponse(**res)
