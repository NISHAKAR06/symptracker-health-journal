import { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { Analytics } from './pages/Analytics';
import { Dashboard } from './pages/Dashboard';
import { LogSymptoms } from './pages/LogSymptoms';
import { SymptomHistory } from './pages/SymptomHistory';

const STORAGE_KEY = 'symptora_active_patient_id';
const DEFAULT_PATIENT_ID = 'PAT001';

function readInitialPatientId() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved.trim()) {
      return saved.trim();
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  return DEFAULT_PATIENT_ID;
}

export default function App() {
  const [patientId, setPatientId] = useState(readInitialPatientId);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, patientId);
    } catch {
      // Ignore storage access errors
    }
  }, [patientId]);

  const handlePatientIdChange = (nextId) => {
    const cleaned = (nextId || '').trim();
    if (cleaned) {
      setPatientId(cleaned);
    }
  };

  const handleSymptomSaved = (_record, savedPatientId) => {
    if (savedPatientId && savedPatientId !== patientId) {
      setPatientId(savedPatientId);
    }
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#FFFFFF',
            color: '#172033',
            border: '1px solid #E7ECF2',
            borderRadius: '12px',
            fontSize: '13px',
            boxShadow: '0 4px 12px -2px rgba(23, 32, 51, 0.08)',
          },
          success: {
            iconTheme: { primary: '#16A34A', secondary: '#FFFFFF' },
          },
          error: {
            iconTheme: { primary: '#DC2626', secondary: '#FFFFFF' },
          },
        }}
      />

      <MainLayout patientId={patientId} onPatientIdChange={handlePatientIdChange}>
        <Routes>
          <Route
            path="/"
            element={<Dashboard patientId={patientId} refreshKey={refreshKey} />}
          />
          <Route
            path="/log"
            element={
              <LogSymptoms
                patientId={patientId}
                onSymptomSaved={handleSymptomSaved}
              />
            }
          />
          <Route
            path="/history"
            element={<SymptomHistory patientId={patientId} refreshKey={refreshKey} />}
          />
          <Route
            path="/analytics"
            element={<Analytics patientId={patientId} refreshKey={refreshKey} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

