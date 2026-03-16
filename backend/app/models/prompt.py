from pydantic import BaseModel
from typing import Optional, Dict, Any

class PromptRequest(BaseModel):
    query: str
    dataset_id: str
    session_id: Optional[str] = None
    applied_filters: Optional[Dict[str, Any]] = None
