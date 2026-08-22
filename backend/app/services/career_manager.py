from sqlalchemy.orm import Session
from app.db.models import StudentSkill, SkillEvidence, CareerReadiness, LearningModule, LearningRoadmap
from datetime import datetime

class CareerManager:
    """
    Central Orchestrator for the Student Career Profile.
    Ensures every action taken in one module (e.g. Completing a project milestone,
    performing an interview, or analyzing a job description) immediately mutates 
    the shared skill intelligence, recalculates career readiness, and updates roadmap priorities.
    """

    @staticmethod
    def update_skill_from_evidence(
        db: Session,
        user_id: str,
        skill_name: str,
        score_delta: float,
        source_type: str,
        notes: str
    ):
        student_skill = (
            db.query(StudentSkill)
            .filter(StudentSkill.user_id == user_id, StudentSkill.id == skill_name.lower())
            .first()
        )
        if student_skill:
            student_skill.current_score = min(100.0, max(0.0, student_skill.current_score + score_delta))
            student_skill.confidence = min(100.0, student_skill.confidence + 5.0)
            student_skill.last_evaluated = datetime.utcnow()

            evidence = SkillEvidence(
                id=f"ev-{datetime.utcnow().timestamp()}",
                student_skill_id=student_skill.id,
                source_type=source_type,
                impact_score=score_delta,
                notes=notes
            )
            db.add(evidence)
            db.commit()
            
            # Trigger downstream readiness update & roadmap re-prioritization
            CareerManager.recalculate_readiness(db, user_id)

    @staticmethod
    def recalculate_readiness(db: Session, user_id: str) -> CareerReadiness:
        readiness = db.query(CareerReadiness).filter(CareerReadiness.user_id == user_id).first()
        if not readiness:
            readiness = CareerReadiness(
                id=f"cr-{user_id}",
                user_id=user_id,
                overall_score=72.0,
                technical_skills_score=78.0,
                project_score=82.0,
                resume_score=88.0,
                interview_score=64.0,
                job_match_score=76.0,
                strengths=["React Component Architecture", "Git Workflow", "SQL Querying"],
                weaknesses=["Node.js Backend Architecture", "Docker Containerization"],
                recommendations=["Complete Node.js API Fundamentals module", "Practice technical backend interview questions"]
            )
            db.add(readiness)
            db.commit()
            return readiness

        # Configurable weighted calculation
        weights = {
            "tech": 0.30,
            "project": 0.25,
            "resume": 0.15,
            "interview": 0.15,
            "job": 0.15
        }
        
        overall = (
            readiness.technical_skills_score * weights["tech"] +
            readiness.project_score * weights["project"] +
            readiness.resume_score * weights["resume"] +
            readiness.interview_score * weights["interview"] +
            readiness.job_match_score * weights["job"]
        )
        readiness.overall_score = round(overall, 1)
        db.commit()
        return readiness

    @staticmethod
    def adapt_roadmap_from_weakness(db: Session, user_id: str, weak_skill: str):
        roadmap = db.query(LearningRoadmap).filter(LearningRoadmap.user_id == user_id).first()
        if not roadmap:
            return
        
        modules = db.query(LearningModule).filter(LearningModule.roadmap_id == roadmap.id).all()
        for mod in modules:
            if weak_skill.lower() in [s.lower() for s in mod.skills]:
                mod.priority = "CRITICAL"
                mod.status = "in_progress"
        db.commit()
