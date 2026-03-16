import { DatasetSchema, DashboardResponse } from './types';

const API_BASE = 'http://localhost:8001/api/v1';

export async function uploadDataset(file: File): Promise<DatasetSchema> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_BASE}/datasets/upload`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
    }

    return response.json();
}

export async function loadDefaultDataset(): Promise<DatasetSchema> {
    const response = await fetch(`${API_BASE}/datasets/load-default`, {
        method: 'GET',
    });

    if (!response.ok) {
        let err;
        try {
            err = await response.json();
        } catch (e) {
            err = { detail: response.statusText };
        }
        throw new Error(err.detail || 'Failed to load default dataset');
    }

    return response.json();
}

export async function generateDashboard(
    query: string, 
    datasetId: string, 
    sessionId?: string,
    appliedFilters?: Record<string, any>
): Promise<DashboardResponse> {
    const response = await fetch(`${API_BASE}/query/generate`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            query,
            dataset_id: datasetId,
            session_id: sessionId,
            applied_filters: appliedFilters
        })
    });

    if (!response.ok) {
        throw new Error(`Query failed: ${response.statusText}`);
    }

    return response.json();
}
