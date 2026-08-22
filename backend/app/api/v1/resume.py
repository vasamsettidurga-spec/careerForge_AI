from fastapi import APIRouter
from app.schemas.resume import ResumeResponse, ResumeImproveInput
from app.services.resume_service import ResumeBuilderService

router = APIRouter(prefix="/resume", tags=["Resume"])

@router.get("", response_model=ResumeResponse)
async def get_resume():
    service = ResumeBuilderService()
    return await service.get_resume("user-alex")

@router.post("/improve")
async def improve_section(input_data: ResumeImproveInput):
    service = ResumeBuilderService()
    improved_text = await service.improve_section(input_data)
    return {"status": "success", "improved_text": improved_text}
