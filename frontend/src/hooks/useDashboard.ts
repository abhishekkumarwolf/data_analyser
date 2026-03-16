import { useState } from 'react';
import { generateDashboard } from '../lib/api';
import { DashboardResponse } from '../lib/types';

export function useDashboard() {
    const [dashboard, setDashboard] = useState<DashboardResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchDashboard = async (query: string, datasetId: string, sessionId?: string) => {
        setLoading(true);
        setError(null);
        try {
            const data = await generateDashboard(query, datasetId, sessionId, dashboard?.applied_filters);
            setDashboard(data);
        } catch (err: any) {
            setError(err.message || 'Error generating dashboard');
        } finally {
            setLoading(false);
        }
    };

    return {
        dashboard,
        loading,
        error,
        fetchDashboard,
    };
}
