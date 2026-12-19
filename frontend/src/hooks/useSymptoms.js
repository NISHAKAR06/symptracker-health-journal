import { useCallback, useEffect, useState } from 'react';
import { getApiErrorMessage } from '../services/api';
import { fetchPatientSymptoms } from '../services/symptomService';

export function useSymptoms(patientId, refreshKey = 0) {
  const [symptoms, setSymptoms] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    const trimmed = (patientId || '').trim();
    if (!trimmed) {
      setSymptoms([]);
      setTotal(0);
      setError('Please select a valid Patient ID.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await fetchPatientSymptoms(trimmed);
      setSymptoms(Array.isArray(result.data) ? result.data : []);
      setTotal(typeof result.total === 'number' ? result.total : 0);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load symptom history.'));
      setSymptoms([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  return { symptoms, total, loading, error, refetch: load };
}

