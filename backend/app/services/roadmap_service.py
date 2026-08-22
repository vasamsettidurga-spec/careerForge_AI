from app.core.ai.factory import get_ai_provider
from app.schemas.roadmap import RoadmapResponse, StageSchema, LearningModuleSchema
from typing import Dict, Any

class LearningRoadmapService:
    def __init__(self):
        self.ai = get_ai_provider()

    async def generate_roadmap(self, target_role: str = "Full Stack Developer") -> RoadmapResponse:
        prompt = f"Generate a dynamic learning roadmap for a student aiming to become a '{target_role}'."
        schema = {
            "title": f"{target_role} Learning Roadmap",
            "total_modules": 6,
            "estimated_weeks": 8,
            "stages": [
                {
                    "stage_name": "Foundations",
                    "modules": [
                        {"id": "mod-1", "title": "Modern JavaScript & TypeScript", "status": "completed", "difficulty": "Beginner", "time": "8 hours", "skills": ["JavaScript", "TypeScript"]},
                        {"id": "mod-2", "title": "React Frontend Mastery", "status": "completed", "difficulty": "Intermediate", "time": "12 hours", "skills": ["React", "Tailwind CSS"]}
                    ]
                },
                {
                    "stage_name": "Core Backend Skills",
                    "modules": [
                        {"id": "mod-3", "title": "Node.js REST API Architecture", "status": "in_progress", "difficulty": "Intermediate", "time": "15 hours", "skills": ["Node.js", "Express", "REST API"], "priority": "CRITICAL"},
                        {"id": "mod-4", "title": "PostgreSQL & Database Design", "status": "not_started", "difficulty": "Intermediate", "time": "10 hours", "skills": ["PostgreSQL", "SQL", "ORMs"]}
                    ]
                },
                {
                    "stage_name": "DevOps & Cloud",
                    "modules": [
                        {"id": "mod-5", "title": "Docker & Containerization", "status": "not_started", "difficulty": "Advanced", "time": "10 hours", "skills": ["Docker", "Docker Compose"], "priority": "HIGH"},
                        {"id": "mod-6", "title": "AWS Cloud Services", "status": "not_started", "difficulty": "Advanced", "time": "12 hours", "skills": ["AWS EC2", "S3"]}
                    ]
                }
            ]
        }
        res = await self.ai.generate_structured(prompt, schema)
        stages = [
            StageSchema(
                stage_name=s["stage_name"],
                modules=[LearningModuleSchema(**m) for m in s["modules"]]
            ) for s in res["stages"]
        ]
        return RoadmapResponse(
            id="rm-1",
            title=res["title"],
            career_goal=target_role,
            total_modules=6,
            completed_modules=2,
            stages=stages
        )
