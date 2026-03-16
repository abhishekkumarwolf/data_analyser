from app.llm.gemini_client import gemini_client

def recommend_charts(query_plan: dict, data_shape: dict) -> dict:
    prompt = f"""
    You are a data visualization expert. Recommend the best chart types to represent the result of this query run.
    
    Query Logic Planned:
    {query_plan}
    
    Data Shape (Rows: {data_shape.get('rows')}, Columns: {data_shape.get('columns')}):
    
    You must recommend exactly 1 to 3 charts to construct a dashboard. Valid chart types: 'line', 'bar', 'pie', 'histogram', 'heatmap', 'table', 'kpi'.
    CRITICAL INSTRUCTION:
    - 'line' / 'bar': Use for representing a trend over time, and ENSURE the date column is set as `x_axis_col`.
    - 'histogram': Use to show distributions of continuous numerical datasets or frequency.
    - 'heatmap': Use to show comparisons across two categorical or grouped variables (correlation, intensity).
    - 'pie': Use for parts-of-a-whole categorical distributions (less than 8 categories).
    - `x_axis_col` should be the grouping category or date.
    - `y_axis_col` should be the actual numerical metric name we aggregated or calculated (or leave empty if we should plot all remaining numeric columns).
    
    Respond with EXACTLY this JSON format:
    {{
        "charts": [
            {{
                "id": "chart_1",
                "type": "bar",
                "title": "Clear descriptive title",
                "description": "Short reasoning",
                "x_axis_col": "dimension_column",
                "y_axis_col": "metric_column"
            }}
        ]
    }}
    """
    
    return gemini_client.generate_json_response(prompt)
