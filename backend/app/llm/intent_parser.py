from app.llm.gemini_client import gemini_client

def parse_user_intent(query: str, schema: dict) -> dict:
    prompt = f"""
    You are an expert data analyst. Convert the following user request into a structured JSON intent.
    
    User Query: "{query}"
    
    Available Dataset Schema:
    {schema}
    
    Respond in EXACTLY this JSON format (no other text):
    {{
        "metrics": ["list", "of", "metrics"],
        "dimensions": ["list", "of", "dimensions_to_group_by"],
        "filters": {{"column_name": "filter_condition"}},
        "time_range": "extracted or deduced time range",
        "chart_goals": "e.g., comparison, trend, distribution"
    }}
    """
    
    return gemini_client.generate_json_response(prompt)
