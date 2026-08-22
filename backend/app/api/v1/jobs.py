from fastapi import APIRouter
from app.schemas.job import JobAnalysisInput, JobAnalysisResponse
from app.services.job_analyzer_service import JobAnalyzerService

router = APIRouter(prefix="/jobs", tags=["Jobs"])

@router.post("/analyze", response_model=JobAnalysisResponse)
async def analyze_job_description(input_data: JobAnalysisInput):
    service = JobAnalyzerService()
    return await service.analyze_job(input_data)
