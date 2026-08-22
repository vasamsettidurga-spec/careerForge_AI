import sys
import os

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.session import SessionLocal, engine
from app.db.base import Base
from app.db.models import User, Profile, CareerGoal, Skill, StudentSkill, CareerReadiness
from datetime import datetime

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        # 1. Create Demo User
        user = db.query(User).filter(User.id == "user-alex").first()
        if not user:
            user = User(id="user-alex", email="alex.kumar@example.com", full_name="Alex Kumar")
            db.add(user)
        
        # 2. Create Profile
        profile = db.query(Profile).filter(Profile.user_id == "user-alex").first()
        if not profile:
            profile = Profile(
                id="prof-alex",
                user_id="user-alex",
                headline="Aspiring Full Stack Engineer",
                education="B.Tech in Computer Science & Engineering",
                experience_years=1.0,
                location="Bangalore, India",
                daily_study_time_hours=3.0
            )
            db.add(profile)
            
        # 3. Create Career Goal
        goal = db.query(CareerGoal).filter(CareerGoal.user_id == "user-alex").first()
        if not goal:
            goal = CareerGoal(
                id="goal-alex",
                user_id="user-alex",
                target_role="Full Stack Developer",
                target_industry="SaaS & FinTech",
                target_salary="₹8–10 LPA",
                target_location="Bangalore / Remote",
                target_timeline_months=6
            )
            db.add(goal)

        # 4. Create Readiness
        readiness = db.query(CareerReadiness).filter(CareerReadiness.user_id == "user-alex").first()
        if not readiness:
            readiness = CareerReadiness(
                id="cr-alex",
                user_id="user-alex",
                overall_score=72.0,
                technical_skills_score=78.0,
                project_score=82.0,
                resume_score=88.0,
                interview_score=64.0,
                job_match_score=76.0,
                strengths=["React Component Architecture", "Git Workflow", "SQL Querying"],
                weaknesses=["Node.js Backend Architecture", "Docker Containerization"],
                recommendations=["Complete Node.js API Fundamentals module", "Practice backend technical interview questions"]
            )
            db.add(readiness)

        db.commit()
        print("Database seeded successfully with baseline student Alex Kumar!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
