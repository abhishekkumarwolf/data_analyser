import os
from fastapi import APIRouter, File, UploadFile, HTTPException
from app.data_access.csv_adapter import CSVAdapter
from app.models.dataset import DatasetSchema
from app.config.settings import settings

router = APIRouter()
csv_adapter = CSVAdapter(upload_dir=settings.UPLOAD_DIR)

# In-memory store for datasets across the session (can be moved to SQLite later)
datasets_db = {}

import shutil
import uuid

@router.post("/upload", response_model=DatasetSchema)
async def upload_dataset(file: UploadFile = File(...)):
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Only CSV files are supported")
        
    dataset_id = str(uuid.uuid4())
    ext = os.path.splitext(file.filename)[1]
    saved_filename = f"{dataset_id}{ext}"
    filepath = os.path.join(settings.UPLOAD_DIR, saved_filename)
    
    # Stream large files to disk instead of loading fully into memory
    with open(filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        schema_info = csv_adapter.infer_schema(filepath)
    except Exception as e:
        # File is corrupted or not a real CSV disguised with a .csv extension
        raise HTTPException(status_code=400, detail=f"Invalid or corrupted CSV file. Unable to parse data. Error: {str(e)}")
        
    dataset_schema = DatasetSchema(
        dataset_id=dataset_id,
        filename=file.filename,
        columns=schema_info["columns"],
        row_count=schema_info["row_count"]
    )
    
    # Store schema
    datasets_db[dataset_id] = dataset_schema
    
    return dataset_schema

@router.get("/load-default", response_model=DatasetSchema)
async def load_default_dataset():
    """Immediately loads the synthetic amazon_sales.csv from sample_data."""
    # Build absolute path to the sample Data
    # __file__ is backend/app/api/routes/datasets.py
    # dirname x4 gets us to backend/
    # dirname x5 gets us to conversational-bi-dashboard/
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))))
    filepath = os.path.join(base_dir, "sample_data", "amazon_sales.csv")
    
    if not os.path.exists(filepath):
        raise HTTPException(status_code=404, detail="Default Amazon Sales dataset not found. Have you generated it?")
        
    dataset_id = "default_amazon_sales"
    
    # We copy it into the active upload directory to ensure DuckDB finds it seamlessly
    dest_path = os.path.join(settings.UPLOAD_DIR, f"{dataset_id}.csv")
    shutil.copyfile(filepath, dest_path)
    
    try:
        schema_info = csv_adapter.infer_schema(dest_path)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse default CSV: {str(e)}")
        
    dataset_schema = DatasetSchema(
        dataset_id=dataset_id,
        filename="amazon_sales.csv",
        columns=schema_info["columns"],
        row_count=schema_info["row_count"]
    )
    
    datasets_db[dataset_id] = dataset_schema
    return dataset_schema

@router.get("/{dataset_id}", response_model=DatasetSchema)
async def get_dataset(dataset_id: str):
    if dataset_id not in datasets_db:
        raise HTTPException(status_code=404, detail="Dataset not found")
    return datasets_db[dataset_id]
