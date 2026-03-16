import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "Conversational BI Dashboard API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = "sqlite:///./bi_dashboard.db"
    
    # LLM Settings
    GEMINI_API_KEY: str = ""
    MODEL_NAME: str = "gemini-2.5-flash"

    @property
    def GEMINI_API_KEYS(self) -> list[str]:
        # Force re-read from .env on every property access to support hot-swapping
        from dotenv import load_dotenv
        load_dotenv(override=True)
        raw_keys = os.getenv("GEMINI_API_KEY", "")
        if not raw_keys:
            return []
        # Strip quotes and split by commas to support multiple keys seamlessly
        raw_keys = raw_keys.replace('"', '').replace("'", "")
        return [k.strip() for k in raw_keys.split(",") if len(k.strip()) > 10]
    
    # File Upload Settings
    UPLOAD_DIR: str = "storage/uploads"
    MAX_UPLOAD_SIZE: int = 10 * 1024 * 1024  # 10 MB

    class Config:
        case_sensitive = True
        env_file = ".env"

settings = Settings()
