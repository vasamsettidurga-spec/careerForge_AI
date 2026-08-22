from fastapi import APIRouter
from app.schemas.roadmap import RoadmapResponse, ModuleUpdateInput
from app.services.roadmap_service import LearningRoadmapService

router = APIRouter(prefix="/roadmap", tags=["Roadmap"])

@router.get("", response_model=RoadmapResponse)
async def get_roadmap():
    service = LearningRoadmapService()
    return await service.generate_roadmap()

@router.post("/generate", response_model=RoadmapResponse)
async def generate_roadmap(target_role: str = "Full Stack Developer"):
    service = LearningRoadmapService()
    return await service.generate_roadmap(target_role)

@router.patch("/module/{module_id}")
async def update_module_status(module_id: str, payload: ModuleUpdateInput):
    return {"status": "success", "module_id": module_id, "updated_status": payload.status}
