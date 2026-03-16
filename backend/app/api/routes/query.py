from fastapi import APIRouter, HTTPException
from app.models.prompt import PromptRequest
from app.models.dashboard import DashboardResponse
from app.services import dashboard_service

router = APIRouter()

@router.post("/generate", response_model=DashboardResponse)
async def generate_dashboard(request: PromptRequest):
    try:
        response = dashboard_service.generate_dashboard(request)
        return response
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))
