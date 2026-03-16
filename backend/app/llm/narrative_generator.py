from app.llm.gemini_client import gemini_client

def generate_insights(query_prompt: str, data_sample: list, chart_type: str) -> dict:
    prompt = f"""
    You are an expert business analyst presenting data to a CEO.
    User asked: '{query_prompt}'
    
    Data returned (sample): {data_sample}
    Main chart chosen: {chart_type}
    
    Please provide brief, punchy insights based ONLY on the data provided. Do not invent numbers.
    Provide exactly this JSON format:
    {{
        "title": "A short, catchy dashboard title",
        "subtitle": "Brief description of what is shown",
        "insights": [
            "Insight bullet 1 based on actual numbers",
            "Insight bullet 2 based on actual numbers"
        ],
        "kpi_cards": [
            {{"title": "Total Metric", "value": "123.45", "description": "Short reasoning / text"}}
        ]
    }}
    """
    
    return gemini_client.generate_json_response(prompt)
