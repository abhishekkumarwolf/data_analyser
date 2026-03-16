from google import genai
from app.config.settings import settings
import json
import logging

logger = logging.getLogger(__name__)

class GeminiClient:
    def __init__(self):
        self.current_key_idx = 0
            
    def _get_active_model(self):
        # Always fetch fresh keys from settings property
        keys = settings.GEMINI_API_KEYS
        if not keys:
            logger.warning("No GEMINI_API_KEY provided in .env")
            return None, 0
            
        # Ensure index hasn't overshot if keys were removed
        self.current_key_idx = self.current_key_idx % len(keys)
        
        # Use the modern thread-safe Client instantiation instead of legacy global configs
        active_key = keys[self.current_key_idx]
        client = genai.Client(api_key=active_key)
        
        return client, len(keys)

    def generate_json_response(self, prompt: str, retry_count: int = 0) -> dict:
        """
        Calls Gemini and expects a JSON response back. Handles basic formatting and rotates API Keys on 429 Rate Limits.
        """
        client, total_keys = self._get_active_model()
        if not client:
            raise RuntimeError("No Gemini API Keys configured. Please add them to .env")
            
        try:
            full_prompt = f"Respond ONLY with valid JSON.\n\n{prompt}"
            response = client.models.generate_content(
                model=settings.MODEL_NAME,
                contents=full_prompt,
            )
            
            content = response.text.strip()
            if content.startswith("```json"):
                content = content[7:]
            if content.startswith("```"):
                content = content[3:]
            if content.endswith("```"):
                content = content[:-3]
                
            return json.loads(content.strip())
            
        except Exception as e:
            error_msg = str(e)
            # Check if this is a Rate Limit Error (429)
            if "429" in error_msg and retry_count < total_keys:
                logger.warning(f"Key {self.current_key_idx + 1} hit rate limit (429). Rotating to next key...")
                # Rotate sequentially to the next key
                self.current_key_idx = (self.current_key_idx + 1) % total_keys
                # Retry with the newly rotated active key
                return self.generate_json_response(prompt, retry_count + 1)
                
            raise RuntimeError(f"Failed to generate valid JSON from LLM: {error_msg}")
            
gemini_client = GeminiClient()
