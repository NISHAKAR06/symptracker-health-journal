import { apiClient } from './api';

export async function fetchPatientAnalytics(patientId) {
  const trimmed = encodeURIComponent(patientId.trim());
  const response = await apiClient.get(`/api/analytics/${trimmed}`);
  return response.data;
}

