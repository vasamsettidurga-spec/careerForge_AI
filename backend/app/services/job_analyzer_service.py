from app.core.ai.factory import get_ai_provider
from app.schemas.job import JobAnalysisInput, JobAnalysisResponse, JobRequirementItem
from typing import Dict, Any

class JobAnalyzerService:
    def __init__(self):
        self.ai = get_ai_provider()

    async def analyze_job(self, input_data: JobAnalysisInput) -> JobAnalysisResponse:
        prompt = f"Analyze job description for company '{input_data.company}' role '{input_data.role}':\n{input_data.job_description[:500]}"
        schema = {
            "role": input_data.role or "Full Stack Engineer",
            "company": input_data.company or "TechScale Solutions",
            "match_percentage": 76.0,
            "extracted_requirements": [
                {"name": "React", "required": True, "student_has": True, "level": "Matching"},
                {"name": "Node.js", "required": True, "student_has": True, "level": "Needs Improvement"},
                {"name": "PostgreSQL", "required": True, "student_has": True, "level": "Matching"},
                {"name": "Docker", "required": True, "student_has": False, "level": "Missing"},
                {"name": "AWS", "required": False, "student_has": False, "level": "Missing"}
            ],
            "missing_skills": ["Docker", "AWS"],
            "recommendations": [
                "Complete Docker Containerization module in Roadmap",
                "Add a containerized deployment milestone to your latest project"
            ]
        }
        res = await self.ai.generate_structured(prompt, schema)
        reqs = [JobRequirementItem(**r) for r in res["extracted_requirements"]]
        return JobAnalysisResponse(
            id="job-match-101",
            role=res["role"],
            company=res["company"],
            match_percentage=res["match_percentage"],
            extracted_requirements=reqs,
            missing_skills=res["missing_skills"],
            recommendations=res["recommendations"]
        )
