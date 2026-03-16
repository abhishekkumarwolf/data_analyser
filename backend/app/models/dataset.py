from pydantic import BaseModel
from typing import List

class DatasetSchemaColumn(BaseModel):
    name: str
    type: str # e.g., "number", "category", "date", "text"
    sample_values: List[str] = []

class DatasetSchema(BaseModel):
    dataset_id: str
    filename: str
    columns: List[DatasetSchemaColumn]
    row_count: int
