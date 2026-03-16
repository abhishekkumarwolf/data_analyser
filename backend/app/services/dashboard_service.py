import uuid
from app.models.prompt import PromptRequest
from app.models.dashboard import DashboardResponse, ChartConfig, ChartSeries, InsightCard
from app.llm import intent_parser, query_planner, chart_planner, narrative_generator
from app.data_access.query_executor import query_executor

# Using the in-memory store defined in datasets router for prototype
from app.api.routes.datasets import datasets_db

def generate_dashboard(request: PromptRequest) -> DashboardResponse:
    dataset = datasets_db.get(request.dataset_id)
    if not dataset:
        raise ValueError(f"Dataset {request.dataset_id} not found.")
        
    schema_dict = dataset.model_dump()
    
    # 1. Parse Intent
    intent = intent_parser.parse_user_intent(request.query, schema_dict)
    
    # 2. Plan Query
    query_plan = query_planner.generate_query_plan(intent, schema_dict)
    
    # 3. Execute data fetching
    result_data = query_executor.execute_query_plan(
        dataset_id=request.dataset_id,
        filename=dataset.filename,
        query_plan=query_plan
    )
    
    data_shape = {"rows": len(result_data), "columns": len(result_data[0]) if result_data else 0}
    
    # 4. Plan Charts
    charts_recommendation = chart_planner.recommend_charts(query_plan, data_shape)
    
    # Pack actual data into charts
    charts = []
    main_chart_type = "table"
    for idx, c_plan in enumerate(charts_recommendation.get("charts", [])):
        if "type" in c_plan:
            main_chart_type = c_plan["type"]
            
        chart = ChartConfig(
            id=c_plan.get("id", f"chart_{idx}"),
            type=c_plan.get("type", "table"),
            title=c_plan.get("title", "Result Data"),
            description=c_plan.get("description", ""),
            x_axis=c_plan.get("x_axis_col"),
            y_axis=c_plan.get("y_axis_col")
        )
        # Bind the data exactly as returned. The frontend Recharts will use this list of dicts.
        chart.data = result_data 
        charts.append(chart)
        
    # Default chart fallback
    if not charts:
        charts = [ChartConfig(
            id="chart_fallback", type="table", title="Raw Results", data=result_data
        )]
        
    # 5. Generate Narrative
    data_sample = result_data[:5] # Send only first 5 to LLM to prevent long context
    narrative = narrative_generator.generate_insights(request.query, data_sample, main_chart_type)
    
    kpis = []
    for k in narrative.get("kpi_cards", []):
        kpis.append(InsightCard(title=k.get("title", ""), value=str(k.get("value", "")), description=k.get("description")))
        
    dashboard_id = str(uuid.uuid4())
    resp = DashboardResponse(
        dashboard_id=dashboard_id,
        title=narrative.get("title", "Generated Dashboard"),
        subtitle=narrative.get("subtitle", "Data Analysis Result"),
        insights=narrative.get("insights", []),
        charts=charts,
        kpi_cards=kpis,
        warnings=[],
        followup_suggestions=["Can we group this by another dimension?", "Show the data for last year"]
    )
    
    # In a real app we would save session memory here
    return resp
