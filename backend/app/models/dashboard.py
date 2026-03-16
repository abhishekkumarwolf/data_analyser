from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class ChartSeries(BaseModel):
    name: str
    data: List[Any]

class ChartConfig(BaseModel):
    id: str
    type: str  # e.g., 'line', 'bar', 'pie', 'table', 'kpi'
    title: str
    description: Optional[str] = None
    x_axis: Optional[str] = None
    y_axis: Optional[str] = None
    series: List[ChartSeries] = []
    data: Optional[List[Dict[str, Any]]] = None # Array of records if direct binding is preferred

class InsightCard(BaseModel):
    title: str
    value: str
    description: Optional[str] = None

class DashboardResponse(BaseModel):
    dashboard_id: str
    title: str
    subtitle: Optional[str] = None
    applied_filters: Dict[str, Any] = {}
    insights: List[str] = []
    charts: List[ChartConfig] = []
    kpi_cards: List[InsightCard] = []
    warnings: List[str] = []
    followup_suggestions: List[str] = []
