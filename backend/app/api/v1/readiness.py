from fastapi import APIRouter
from app.schemas.readiness import ReadinessResponse
from app.services.readiness_service import CareerReadinessService

router = APIRouter(prefix="/readiness", tags=["Readiness"])

@router.get("", response_model=ReadinessResponse)
async def get_readiness():
    return CareerReadinessService.get_readiness("demo-user")
