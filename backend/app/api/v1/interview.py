from fastapi import APIRouter
from app.schemas.interview import InterviewStartInput, InterviewAnswerInput, InterviewQuestionSchema, AdaptiveNextQuestionResponse
from app.services.interview_service import InterviewCoachService

router = APIRouter(prefix="/interview", tags=["Interview"])

@router.post("/start", response_model=InterviewQuestionSchema)
async def start_interview(input_data: InterviewStartInput):
    service = InterviewCoachService()
    return await service.start_session(input_data)

@router.post("/answer", response_model=AdaptiveNextQuestionResponse)
async def submit_answer(input_data: InterviewAnswerInput):
    service = InterviewCoachService()
    return await service.evaluate_and_get_next(input_data.session_id, input_data.question_id, input_data.user_answer)
