from app.llm.gemini_client import gemini_client

def generate_query_plan(intent: dict, schema: dict) -> dict:
    prompt = f"""
    Based on the following user intent and dataset schema, create a logical SQL query that we can execute on DuckDB.
    Assume the table is named 'dataset'.
    
    CRITICAL INSTRUCTIONS FOR SQL GENERATION:
    1. If the user asks for data by Month, Year, or Day, ALWAYS use duckdb date functions like `strftime(CAST("DateColumn" AS DATE), '%Y-%m')` or `date_trunc('month', CAST("DateColumn" AS DATE))` and group by it.
    2. Always wrap column names in double quotes in case they have spaces (e.g., "Sales").
    
    User Intent:
    {intent}
    
    Schema:
    {schema}
    
    Provide EXACTLY this JSON format (no other text). The 'sql' field must contain valid DuckDB SQL string:
    {{
        "sql": "SELECT col1, SUM(col2) FROM dataset WHERE ... GROUP BY ... ORDER BY ... LIMIT 50"
    }}
    """
    
    return gemini_client.generate_json_response(prompt)
