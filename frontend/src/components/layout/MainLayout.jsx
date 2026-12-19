import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

const ROUTE_META = {
  '/': {
    title: 'Overview',
    description: 'Understand Your Symptoms. Track Your Health.',
  },
  '/log': {
    title: 'Log Symptoms',
    description: 'Record a new symptom entry with severity rating.',
  },
  '/history': {
    title: 'Symptom History',
    description: 'Review and filter previously logged entries.',
  },
  '/analytics': {
    title: 'Health Analytics',
    description: '30-day rolling daily average severity patterns.',
  },
};

export function MainLayout({ patientId, onPatientIdChange, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const meta = ROUTE_META[location.pathname] || ROUTE_META['/'];

  return (
    <div className="flex min-h-screen bg-transparent text-ink">
      <Sidebar
        patientId={patientId}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={meta.title}
          description={meta.description}
          patientId={patientId}
          onPatientIdChange={onPatientIdChange}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="mx-auto w-full max-w-container flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10">
          {children}
        </main>
      </div>
    </div>
  );
}
