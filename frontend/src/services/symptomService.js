import { apiClient } from './api';

export async function createSymptomEntry({ patient_id, description, severity }) {
  const response = await apiClient.post('/api/symptoms', {
    patient_id: patient_id.trim(),
    description: description.trim(),
    severity: Number(severity),
  });
  return response.data;
}

export async function fetchPatientSymptoms(patientId) {
  const trimmed = encodeURIComponent(patientId.trim());
  const response = await apiClient.get(`/api/symptoms/${trimmed}`);
  return response.data;
}

