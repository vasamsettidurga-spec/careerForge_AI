from sqlalchemy import Column, Integer, String, Text, Float, Boolean, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.base import Base

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    profile = relationship("Profile", back_populates="user", uselist=False)

class Profile(Base):
    __tablename__ = "profiles"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    avatar_url = Column(String, nullable=True)
    headline = Column(String, nullable=True)
    education = Column(String, nullable=True)
    experience_years = Column(Float, default=0.0)
    location = Column(String, nullable=True)
    daily_study_time_hours = Column(Float, default=2.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    user = relationship("User", back_populates="profile")

class CareerGoal(Base):
    __tablename__ = "career_goals"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    target_role = Column(String, nullable=False)
    target_industry = Column(String, nullable=True)
    target_companies = Column(JSON, default=list)
    target_salary = Column(String, nullable=True)
    target_location = Column(String, nullable=True)
    target_timeline_months = Column(Integer, default=6)
    analysis_result = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Skill(Base):
    __tablename__ = "skills"
    id = Column(String, primary_key=True)
    name = Column(String, unique=True, index=True, nullable=False)
    category = Column(String, nullable=False)
    description = Column(Text, nullable=True)

class StudentSkill(Base):
    __tablename__ = "student_skills"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    skill_id = Column(String, ForeignKey("skills.id"), nullable=False)
    current_score = Column(Float, default=0.0)
    target_score = Column(Float, default=100.0)
    confidence = Column(Float, default=0.0)
    priority = Column(String, default="MEDIUM")
    last_evaluated = Column(DateTime, default=datetime.utcnow)
    
    evidences = relationship("SkillEvidence", back_populates="student_skill")

class SkillEvidence(Base):
    __tablename__ = "skill_evidences"
    id = Column(String, primary_key=True)
    student_skill_id = Column(String, ForeignKey("student_skills.id"), nullable=False)
    source_type = Column(String, nullable=False) # Assessment, Project, Interview, Resume, Job Analysis
    source_id = Column(String, nullable=True)
    impact_score = Column(Float, default=0.0)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    student_skill = relationship("StudentSkill", back_populates="evidences")

class SkillGap(Base):
    __tablename__ = "skill_gaps"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    skill_name = Column(String, nullable=False)
    category = Column(String, nullable=False) # Critical, Moderate, Strengths
    current_score = Column(Float, default=0.0)
    required_score = Column(Float, default=80.0)
    recommendation = Column(Text, nullable=True)

class LearningRoadmap(Base):
    __tablename__ = "learning_roadmaps"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    career_goal = Column(String, nullable=False)
    total_modules = Column(Integer, default=0)
    completed_modules = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    modules = relationship("LearningModule", back_populates="roadmap")

class LearningModule(Base):
    __tablename__ = "learning_modules"
    id = Column(String, primary_key=True)
    roadmap_id = Column(String, ForeignKey("learning_roadmaps.id"), nullable=False)
    stage_name = Column(String, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    difficulty = Column(String, default="Intermediate")
    estimated_time = Column(String, nullable=True)
    skills = Column(JSON, default=list)
    priority = Column(String, default="MEDIUM")
    status = Column(String, default="not_started") # not_started, in_progress, completed
    order_index = Column(Integer, default=0)
    
    roadmap = relationship("LearningRoadmap", back_populates="modules")

class Project(Base):
    __tablename__ = "projects"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    problem_statement = Column(Text, nullable=True)
    description = Column(Text, nullable=True)
    difficulty = Column(String, default="Intermediate")
    estimated_hours = Column(Integer, default=20)
    tech_stack = Column(JSON, default=list)
    skills_practiced = Column(JSON, default=list)
    status = Column(String, default="in_progress")
    github_url = Column(String, nullable=True)
    live_url = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    milestones = relationship("ProjectMilestone", back_populates="project")

class ProjectMilestone(Base):
    __tablename__ = "project_milestones"
    id = Column(String, primary_key=True)
    project_id = Column(String, ForeignKey("projects.id"), nullable=False)
    title = Column(String, nullable=False)
    completed = Column(Boolean, default=False)
    completed_at = Column(DateTime, nullable=True)
    
    project = relationship("Project", back_populates="milestones")

class Resume(Base):
    __tablename__ = "resumes"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, default="Full Stack Developer Resume")
    summary = Column(Text, nullable=True)
    ats_score = Column(Float, default=85.0)
    completeness = Column(Float, default=90.0)
    sections_json = Column(JSON, default=dict)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class InterviewSession(Base):
    __tablename__ = "interview_sessions"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    role = Column(String, nullable=False)
    interview_type = Column(String, default="Technical") # Technical, HR, Behavioral, System Design
    difficulty = Column(String, default="Medium") # Easy, Medium, Hard, Expert
    overall_score = Column(Float, default=0.0)
    feedback_rubric = Column(JSON, default=dict)
    status = Column(String, default="active") # active, completed
    created_at = Column(DateTime, default=datetime.utcnow)
    
    questions = relationship("InterviewQuestion", back_populates="session")

class InterviewQuestion(Base):
    __tablename__ = "interview_questions"
    id = Column(String, primary_key=True)
    session_id = Column(String, ForeignKey("interview_sessions.id"), nullable=False)
    question_text = Column(Text, nullable=False)
    tested_skill = Column(String, nullable=True)
    difficulty = Column(String, default="Medium")
    user_answer = Column(Text, nullable=True)
    ai_feedback = Column(Text, nullable=True)
    score = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    session = relationship("InterviewSession", back_populates="questions")

class JobMatch(Base):
    __tablename__ = "job_matches"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    job_title = Column(String, nullable=False)
    company = Column(String, nullable=True)
    match_percentage = Column(Float, default=0.0)
    extracted_skills = Column(JSON, default=list)
    missing_skills = Column(JSON, default=list)
    recommendations = Column(JSON, default=list)
    created_at = Column(DateTime, default=datetime.utcnow)

class CareerReadiness(Base):
    __tablename__ = "career_readiness"
    id = Column(String, primary_key=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    overall_score = Column(Float, default=72.0)
    technical_skills_score = Column(Float, default=78.0)
    project_score = Column(Float, default=82.0)
    resume_score = Column(Float, default=88.0)
    interview_score = Column(Float, default=64.0)
    job_match_score = Column(Float, default=76.0)
    strengths = Column(JSON, default=list)
    weaknesses = Column(JSON, default=list)
    recommendations = Column(JSON, default=list)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
