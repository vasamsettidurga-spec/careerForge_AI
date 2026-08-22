import json
from typing import Dict, Any, Optional, List
from app.core.ai.base import AIProvider

class MockProvider(AIProvider):
    """
    Deterministic Mock AI Provider for testing and local operation 
    when external LLM API credentials are not provided.
    """

    async def generate(self, prompt: str, system_instruction: Optional[str] = None, **kwargs) -> str:
        prompt_lower = prompt.lower()
        if "summary" in prompt_lower:
            return "Passionate Full Stack Software Engineer with expertise in modern Web applications, React, Node.js, and database design. Proven track record building production-ready projects and optimizing backend performance."
        elif "bullet" in prompt_lower or "achievement" in prompt_lower:
            return "Engineered a scalable RESTful microservice handling 10,000+ daily active users, reducing API response latency by 35% through Redis caching and PostgreSQL query optimization."
        elif "interview" in prompt_lower:
            return "That's a solid explanation. You accurately identified PostgreSQL's ACID compliance and indexing features. To improve, mention how connection pooling affects high-concurrency Node.js microservices."
        return "CareerForge AI recommendation: Focus on strengthening core backend architectural concepts and practicing system design interview questions."

    async def generate_structured(
        self, prompt: str, schema: Dict[str, Any], system_instruction: Optional[str] = None, **kwargs
    ) -> Dict[str, Any]:
        prompt_lower = prompt.lower()
        
        # 1. Career Goal Analysis Mock
        if "goal" in prompt_lower or "career" in prompt_lower:
            return {
                "target_profile": {
                    "role": "Full Stack Developer",
                    "expected_salary": "₹8–10 LPA",
                    "required_skills": ["React", "JavaScript", "Node.js", "PostgreSQL", "Docker", "AWS", "System Design"],
                    "industry_demand": "Very High (32% YoY growth)"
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

        # 2. Roadmap Generation Mock
        elif "roadmap" in prompt_lower:
            return {
                "title": "Full Stack Developer Mastery Path",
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
                        "stage_name": "DevOps & Deployment",
                        "modules": [
                            {"id": "mod-5", "title": "Docker & Containerization", "status": "not_started", "difficulty": "Advanced", "time": "10 hours", "skills": ["Docker", "Docker Compose"], "priority": "HIGH"},
                            {"id": "mod-6", "title": "AWS Cloud Services", "status": "not_started", "difficulty": "Advanced", "time": "12 hours", "skills": ["AWS EC2", "S3"]}
                        ]
                    }
                ]
            }

        # 3. Project Generator Mock
        elif "project" in prompt_lower:
            return {
                "title": "Real-time Task & Team Analytics Engine",
                "problem_statement": "Engineering teams struggle to track productivity metrics across multiple tools in real-time.",
                "description": "A full-stack dashboard utilizing Node.js, Express, PostgreSQL, and React websockets for real-time team workflow management.",
                "difficulty": "Intermediate",
                "estimated_hours": 24,
                "tech_stack": ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "WebSockets"],
                "skills_practiced": ["Node.js", "PostgreSQL", "React", "System Design"],
                "milestones": [
                    {"id": "m1", "title": "Database Schema & Migration Setup", "completed": False},
                    {"id": "m2", "title": "Authentication & JWT Middleware API", "completed": False},
                    {"id": "m3", "title": "Real-time Event WebSockets Server", "completed": False},
                    {"id": "m4", "title": "React Frontend Dashboard Integration", "completed": False}
                ],
                "evaluation_criteria": [
                    "Clean separation of API layers",
                    "Database query indexing for fast analytics retrieval",
                    "Responsive user dashboard interface"
                ]
            }

        # 4. Resume Optimization Mock
        elif "resume" in prompt_lower or "ats" in prompt_lower:
            return {
                "ats_score": 88,
                "completeness": 92,
                "skills_coverage": 82,
                "missing_keywords": ["Docker Containerization", "CI/CD Pipeline", "Microservices"],
                "improvements": [
                    "Quantify impact in the Expense Management project section.",
                    "Add Docker to skills list once containerization milestone is finished.",
                    "Strengthen technical summary with targeted job keywords."
                ]
            }

        # 5. Interview Question & Feedback Mock
        elif "interview" in prompt_lower:
            return {
                "question": "Can you explain how connection pooling works in PostgreSQL and why it is important for Node.js microservices?",
                "difficulty": "Medium",
                "tested_skill": "PostgreSQL & Node.js Architecture",
                "follow_up_hint": "Consider what happens when hundreds of concurrent API instances open direct connections to Postgres."
            }

        # 6. Job Description Analysis Mock
        elif "job" in prompt_lower:
            return {
                "role": "Full Stack Engineer",
                "company": "TechScale Solutions",
                "match_percentage": 76,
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

        # Default fallback structure
        return {"status": "success", "message": "Mock structured AI response delivered successfully."}

    async def embed(self, text: str) -> List[float]:
        # Return mock 128-dim vector embedding
        import random
        random.seed(hash(text) % 10000)
        return [round(random.uniform(-1.0, 1.0), 4) for _ in range(128)]
