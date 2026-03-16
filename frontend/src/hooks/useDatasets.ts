import { useState } from 'react';
import { uploadDataset } from '../lib/api';
import { DatasetSchema } from '../lib/types';

export function useDatasets() {
    const [dataset, setDataset] = useState<DatasetSchema | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleUpload = async (file: File) => {
        setLoading(true);
        setError(null);
        try {
            const data = await uploadDataset(file);
            setDataset(data);
            return data;
        } catch (err: any) {
            setError(err.message || 'Error uploading file');
            return null;
        } finally {
            setLoading(false);
        }
    };
    const handleLoadDefault = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await import('../lib/api').then(m => m.loadDefaultDataset());
            setDataset(data);
            return data;
        } catch (err: any) {
            setError(err.message || 'Error loading default dataset');
            return null;
        } finally {
            setLoading(false);
        }
    };

    return {
        dataset,
        loading,
        error,
        handleUpload,
        handleLoadDefault
    };
}
