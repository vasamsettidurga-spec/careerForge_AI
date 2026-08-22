from app.core.ai.factory import get_ai_provider
from app.schemas.project import ProjectResponse, ProjectCreateInput, ProjectMilestoneSchema
from typing import Dict, Any

class ProjectGeneratorService:
    def __init__(self):
        self.ai = get_ai_provider()

    async def generate_project(self, input_data: ProjectCreateInput) -> ProjectResponse:
        prompt = f"Generate a portfolio project spec for target role '{input_data.target_role}' using preferred tech {input_data.preferred_tech}."
        schema = {
            "title": "Real-time Task & Team Analytics Engine",
            "problem_statement": "Engineering teams struggle to track productivity metrics across multiple tools in real-time.",
            "description": "A full-stack dashboard utilizing Node.js, Express, PostgreSQL, and React websockets for real-time team workflow management.",
            "difficulty": input_data.difficulty,
            "estimated_hours": input_data.available_hours,
            "tech_stack": ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "WebSockets"],
            "skills_practiced": ["Node.js", "PostgreSQL", "React", "System Design"],
            "milestones": [
                {"id": "m1", "title": "Database Schema & Migration Setup", "completed": True},
                {"id": "m2", "title": "Authentication & JWT Middleware API", "completed": True},
                {"id": "m3", "title": "Real-time Event WebSockets Server", "completed": False},
                {"id": "m4", "title": "React Frontend Dashboard Integration", "completed": False}
            ]
        }
        res = await self.ai.generate_structured(prompt, schema)
        milestones = [ProjectMilestoneSchema(**m) for m in res["milestones"]]
        return ProjectResponse(
            id="proj-1",
            title=res["title"],
            problem_statement=res["problem_statement"],
            description=res["description"],
            difficulty=res["difficulty"],
            estimated_hours=res["estimated_hours"],
            tech_stack=res["tech_stack"],
            skills_practiced=res["skills_practiced"],
            status="in_progress",
            milestones=milestones,
            github_url="https://github.com/alexkumar/task-analytics-engine",
            live_url="https://task-analytics-demo.vercel.app"
        )
