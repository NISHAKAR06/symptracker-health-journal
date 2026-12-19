import { PageHeader } from '../components/common/PageHeader';
import { SymptomForm } from '../components/symptoms/SymptomForm';

export function LogSymptoms({ patientId, onSymptomSaved }) {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Record a Symptom"
        subtitle="Keep track of how you feel and monitor changes over time."
      />
      <SymptomForm
        defaultPatientId={patientId}
        onSymptomSaved={onSymptomSaved}
      />
    </div>
  );
}

