export interface DatasetSchemaColumn {
    name: string;
    type: string;
    sample_values: string[];
}

export interface DatasetSchema {
    dataset_id: string;
    filename: string;
    columns: DatasetSchemaColumn[];
    row_count: number;
}

export interface ChartSeries {
    name: string;
    data: any[];
}

export interface ChartConfig {
    id: string;
    type: string;
    title: string;
    description?: string;
    x_axis?: string;
    y_axis?: string;
    series: ChartSeries[];
    data?: any[];
}

export interface InsightCard {
    title: string;
    value: string;
    description?: string;
}

export interface DashboardResponse {
    dashboard_id: string;
    title: string;
    subtitle?: string;
    applied_filters: Record<string, any>;
    insights: string[];
    charts: ChartConfig[];
    kpi_cards: InsightCard[];
    warnings: string[];
    followup_suggestions: string[];
}
