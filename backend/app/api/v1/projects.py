from fastapi import APIRouter
from app.schemas.project import ProjectResponse, ProjectCreateInput, MilestoneSubmitInput
from app.services.project_service import ProjectGeneratorService

router = APIRouter(prefix="/projects", tags=["Projects"])

@router.get("", response_model=ProjectResponse)
async def get_current_project():
    service = ProjectGeneratorService()
    return await service.generate_project(ProjectCreateInput())

@router.post("/generate", response_model=ProjectResponse)
async def generate_project(input_data: ProjectCreateInput):
    service = ProjectGeneratorService()
    return await service.generate_project(input_data)

@router.post("/milestone/submit")
async def submit_milestone(input_data: MilestoneSubmitInput):
    return {"status": "success", "milestone_id": input_data.milestone_id, "evidence_added": True}
