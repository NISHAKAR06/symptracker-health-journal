import { useCallback, useEffect, useState } from 'react';
import { getApiErrorMessage } from '../services/api';
import { fetchPatientAnalytics } from '../services/analyticsService';

export function useAnalytics(patientId, refreshKey = 0) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    const trimmed = (patientId || '').trim();
    if (!trimmed) {
      setAnalytics(null);
      setError('Please select a valid Patient ID.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await fetchPatientAnalytics(trimmed);
      setAnalytics(result);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load health analytics.'));
      setAnalytics(null);
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  return { analytics, loading, error, refetch: load };
}

