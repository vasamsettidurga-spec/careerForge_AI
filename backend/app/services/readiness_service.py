from app.schemas.readiness import ReadinessResponse

class CareerReadinessService:
    @staticmethod
    def get_readiness(user_id: str = "demo-user") -> ReadinessResponse:
        return ReadinessResponse(
            overall_score=72.0,
            technical_skills_score=78.0,
            project_score=82.0,
            resume_score=88.0,
            interview_score=64.0,
            job_match_score=76.0,
            strengths=[
                "React Component Architecture",
                "Git Workflow & Collaboration",
                "SQL Querying & PostgreSQL Schema Design"
            ],
            weaknesses=[
                "Node.js Backend Architecture",
                "Docker Containerization",
                "Technical Interview Communication Depth"
            ],
            recommendations=[
                "Complete Node.js Backend API Deep Dive module",
                "Add Docker Compose milestone to Task Analytics project",
                "Practice 3 technical backend interview questions"
            ],
            next_best_action="Complete Node.js API Fundamentals module in Roadmap"
        )
