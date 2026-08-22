from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class InterviewStartInput(BaseModel):
    role: str = "Full Stack Developer"
    interview_type: str = "Technical" # Technical, HR, Behavioral, System Design
    difficulty: str = "Medium" # Easy, Medium, Hard, Expert
    company: Optional[str] = "TechScale Solutions"

class InterviewAnswerInput(BaseModel):
    session_id: str
    question_id: str
    user_answer: str

class InterviewQuestionSchema(BaseModel):
    id: str
    session_id: str
    question_text: str
    tested_skill: str
    difficulty: str
    user_answer: Optional[str] = None
    ai_feedback: Optional[str] = None
    score: float = 0.0

class AdaptiveNextQuestionResponse(BaseModel):
    next_question: InterviewQuestionSchema
    current_difficulty: str
    performance_trend: str
    follow_up_reason: Optional[str] = None
