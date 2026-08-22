from app.core.ai.factory import get_ai_provider
from app.schemas.resume import ResumeResponse, ResumeImproveInput
from typing import Dict, Any

class ResumeBuilderService:
    def __init__(self):
        self.ai = get_ai_provider()

    async def get_resume(self, user_id: str) -> ResumeResponse:
        return ResumeResponse(
            id="res-1",
            title="Full Stack Software Engineer Resume",
            summary="Passionate Full Stack Software Engineer with expertise in modern Web applications, React, Node.js, and database design. Proven track record building production-ready projects and optimizing backend performance.",
            ats_score=88.0,
            completeness=92.0,
            missing_keywords=["Docker Containerization", "CI/CD Pipeline", "Microservices Architecture"],
            sections={
                "header": {
                    "full_name": "Alex Kumar",
                    "email": "alex.kumar@example.com",
                    "phone": "+91 98765 43210",
                    "location": "Bangalore, India",
                    "github": "https://github.com/alexkumar",
                    "linkedin": "https://linkedin.com/in/alexkumar"
                },
                "skills": ["React", "JavaScript", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "Git"],
                "experience": [
                    {
                        "role": "Frontend Developer Intern",
                        "company": "WebTech Labs",
                        "period": "Jun 2025 – Nov 2025",
                        "bullets": [
                            "Built 15+ responsive React UI components using Tailwind CSS.",
                            "Optimized web performance, reducing initial load time by 28%.",
                            "Collaborated with backend engineers to integrate RESTful API endpoints."
                        ]
                    }
                ],
                "projects": [
                    {
                        "title": "Expense Management SaaS Platform",
                        "period": "Dec 2025 – Present",
                        "bullets": [
                            "Developed a full-stack expense tracker using React, Node.js, and PostgreSQL.",
                            "Implemented JWT authentication and PostgreSQL query optimization."
                        ]
                    }
                ],
                "education": [
                    {
                        "degree": "B.Tech in Computer Science & Engineering",
                        "institution": "National Institute of Technology",
                        "year": "2022 – 2026",
                        "cgpa": "8.6 / 10.0"
                    }
                ]
            }
        )

    async def improve_section(self, input_data: ResumeImproveInput) -> str:
        prompt = f"Improve this resume section ({input_data.section_name}): '{input_data.content}'."
        return await self.ai.generate(prompt)
