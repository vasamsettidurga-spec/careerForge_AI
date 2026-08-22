from app.core.ai.factory import get_ai_provider
from app.schemas.interview import InterviewStartInput, InterviewQuestionSchema, AdaptiveNextQuestionResponse
from typing import Dict, Any

class InterviewCoachService:
    def __init__(self):
        self.ai = get_ai_provider()

    async def start_session(self, input_data: InterviewStartInput) -> InterviewQuestionSchema:
        prompt = f"Generate an initial interview question for role '{input_data.role}' with difficulty '{input_data.difficulty}' and type '{input_data.interview_type}'."
        schema = {
            "question": "Can you explain how connection pooling works in PostgreSQL and why it is important for high-concurrency Node.js microservices?",
            "difficulty": input_data.difficulty,
            "tested_skill": "PostgreSQL & Node.js Architecture"
        }
        res = await self.ai.generate_structured(prompt, schema)
        return InterviewQuestionSchema(
            id="q-1",
            session_id="sess-101",
            question_text=res["question"],
            tested_skill=res["tested_skill"],
            difficulty=res["difficulty"]
        )

    async def evaluate_and_get_next(self, session_id: str, question_id: str, user_answer: str) -> AdaptiveNextQuestionResponse:
        # Adaptive Engine Logic
        answer_length = len(user_answer.split())
        
        if answer_length < 15:
            # Low depth answer triggers follow-up and difficulty adjustment
            next_q = InterviewQuestionSchema(
                id=f"q-followup-{question_id}",
                session_id=session_id,
                question_text="That answer is quite brief. Can you elaborate on the specific mechanism PostgreSQL uses to reuse client handles under heavy throughput?",
                tested_skill="PostgreSQL Internal Architecture",
                difficulty="Medium",
                ai_feedback="Your previous answer lacked depth. Strengthen technical details."
            )
            return AdaptiveNextQuestionResponse(
                next_question=next_q,
                current_difficulty="Medium",
                performance_trend="Needs Depth",
                follow_up_reason="Answer was shallow; requesting specific technical mechanics."
            )
        else:
            # Good depth answer increases difficulty level
            next_q = InterviewQuestionSchema(
                id="q-2",
                session_id=session_id,
                question_text="Great depth! Now, how would you design a distributed caching strategy with Redis to protect PostgreSQL from read spikes?",
                tested_skill="System Design & Redis Caching",
                difficulty="Hard",
                ai_feedback="Excellent response! Demonstrates solid knowledge of PostgreSQL connections."
            )
            return AdaptiveNextQuestionResponse(
                next_question=next_q,
                current_difficulty="Hard",
                performance_trend="Improving 🚀",
                follow_up_reason="Strong answer! Escalating difficulty to System Design."
            )
