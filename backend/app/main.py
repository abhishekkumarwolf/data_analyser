import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Conversational BI Dashboard API",
    description="API for natural language data querying and dashboard generation",
    version="1.0.0"
)

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Change in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "API is running"}

from app.api.routes import datasets, query

app.include_router(datasets.router, prefix="/api/v1/datasets", tags=["Datasets"])
app.include_router(query.router, prefix="/api/v1/query", tags=["Query"])
