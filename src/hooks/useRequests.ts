import { useState, useEffect, useCallback } from 'react';
import { RepairRequest } from '../types';
import { requestsApi } from '../utils/api';
import { transformApiRequestsToRepairRequests } from '../utils/transformers';
import { mockRequests } from '../data/mockData';

export function useRequests() {
  const [requests, setRequests] = useState<RepairRequest[]>(mockRequests);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await requestsApi.getAll();
      
      if (response.success && response.data && response.data.length > 0) {
        const transformedRequests = transformApiRequestsToRepairRequests(response.data);
        setRequests(transformedRequests);
      }
    } catch (err) {
      console.error('Error loading requests:', err);
      setError(err instanceof Error ? err.message : 'Ошибка загрузки заявок');
      // Используем mock данные в случае ошибки
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const refreshRequests = useCallback(() => {
    loadRequests();
  }, [loadRequests]);

  return {
    requests,
    loading,
    error,
    refreshRequests,
  };
}


