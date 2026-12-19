import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, RotateCcw, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '../../services/api';
import { createSymptomEntry } from '../../services/symptomService';
import { formatLocalDate, formatLocalTime } from '../../utils/dateUtils';
import {
  getSeverityMeta,
  getSeveritySliderGradient,
  SEVERITY_LEVELS,
} from '../../utils/severityUtils';
import { SeverityBadge } from './SeverityBadge';

const MAX_DESCRIPTION_LENGTH = 500;
const MAX_PATIENT_ID_LENGTH = 64;

export function SymptomForm({ defaultPatientId, onSymptomSaved }) {
  const [patientId, setPatientId] = useState(defaultPatientId || 'PAT001');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState(5);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    setPatientId(defaultPatientId || 'PAT001');
  }, [defaultPatientId]);

  const severityMeta = getSeverityMeta(severity);

  const validate = () => {
    const nextErrors = {};
    const trimmedPatient = patientId.trim();
    const trimmedDesc = description.trim();

    if (!trimmedPatient) {
      nextErrors.patientId = 'Patient ID is required.';
    } else if (trimmedPatient.length > MAX_PATIENT_ID_LENGTH) {
      nextErrors.patientId = `Patient ID must be at most ${MAX_PATIENT_ID_LENGTH} characters.`;
    }

    if (!trimmedDesc) {
      nextErrors.description = 'Please enter a symptom description.';
    } else if (trimmedDesc.length > MAX_DESCRIPTION_LENGTH) {
      nextErrors.description = `Description must be at most ${MAX_DESCRIPTION_LENGTH} characters.`;
    }

    const numSeverity = Number(severity);
    if (!Number.isInteger(numSeverity) || numSeverity < 1 || numSeverity > 10) {
      nextErrors.severity = 'Severity must be a whole number between 1 and 10.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleReset = () => {
    setDescription('');
    setSeverity(5);
    setErrors({});
    setSubmitError(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await createSymptomEntry({
        patient_id: patientId.trim(),
        description: description.trim(),
        severity: Number(severity),
      });

      const savedRecord = response?.data || null;
      setLastSaved(savedRecord);
      setDescription('');
      setSeverity(5);
      setErrors({});

      toast.success(response?.message || 'Symptom logged successfully.');

      if (onSymptomSaved) {
        onSymptomSaved(savedRecord, patientId.trim());
      }
    } catch (err) {
      const message = getApiErrorMessage(err, 'Failed to save symptom. Please try again.');
      setSubmitError(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-card border border-line bg-surface p-6 shadow-card sm:p-7"
      >
        <div className="space-y-6">
          {/* Patient ID */}
          <div>
            <label
              htmlFor="patient-id-input"
              className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-muted"
            >
              Patient ID <span className="text-danger">*</span>
            </label>
            <input
              id="patient-id-input"
              type="text"
              value={patientId}
              onChange={(e) => {
                setPatientId(e.target.value);
                if (errors.patientId) setErrors((prev) => ({ ...prev, patientId: null }));
              }}
              maxLength={MAX_PATIENT_ID_LENGTH}
              placeholder="e.g., PAT001"
              disabled={submitting}
              className={`w-full rounded-xl border bg-canvas px-4 py-2.5 text-sm font-semibold tabular-nums text-ink outline-none transition-colors placeholder:text-ink-subtle focus:ring-2 sm:max-w-xs ${
                errors.patientId
                  ? 'border-danger focus:border-danger focus:ring-red-500/20'
                  : 'border-line focus:border-primary-accent focus:ring-primary/20'
              }`}
            />
            {errors.patientId && (
              <p className="mt-1.5 text-xs font-medium text-danger" role="alert">
                {errors.patientId}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label
                htmlFor="symptom-description"
                className="block text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-muted"
              >
                Symptom Description <span className="text-danger">*</span>
              </label>
              <span
                className={`text-xs tabular-nums ${
                  description.length > MAX_DESCRIPTION_LENGTH
                    ? 'font-medium text-danger'
                    : 'text-ink-subtle'
                }`}
              >
                {description.length}/{MAX_DESCRIPTION_LENGTH}
              </span>
            </div>
            <textarea
              id="symptom-description"
              rows={4}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: null }));
              }}
              maxLength={MAX_DESCRIPTION_LENGTH}
              disabled={submitting}
              placeholder="Describe what you're experiencing..."
              className={`w-full resize-y rounded-xl border bg-canvas px-4 py-3 text-sm leading-relaxed text-ink outline-none transition-colors placeholder:text-ink-subtle focus:ring-2 ${
                errors.description
                  ? 'border-danger focus:border-danger focus:ring-red-500/20'
                  : 'border-line focus:border-primary-accent focus:ring-primary/20'
              }`}
            />
            {errors.description && (
              <p className="mt-1.5 text-xs font-medium text-danger" role="alert">
                {errors.description}
              </p>
            )}
          </div>

          {/* Severity Slider */}
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="severity-slider"
                className="text-[11px] font-semibold uppercase tracking-[0.09em] text-ink-muted"
              >
                Severity Rating <span className="text-danger">*</span>
              </label>
              <SeverityBadge severity={severity} />
            </div>

            <div className="rounded-2xl border border-line bg-canvas p-5 sm:p-6">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                  1 · Very Mild
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="text-4xl font-semibold leading-none tabular-nums tracking-[-0.03em]"
                    style={{ color: severityMeta.color }}
                  >
                    {severity}
                  </span>
                  <span className="text-sm font-medium text-ink-subtle">/ 10</span>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                  10 · Very Severe
                </span>
              </div>

              <input
                id="severity-slider"
                type="range"
                min={1}
                max={10}
                step={1}
                value={severity}
                disabled={submitting}
                onChange={(e) => {
                  setSeverity(Number(e.target.value));
                  if (errors.severity) setErrors((prev) => ({ ...prev, severity: null }));
                }}
                style={{
                  background: getSeveritySliderGradient(severity),
                  '--slider-accent': severityMeta.color,
                }}
                className="severity-slider"
              />

              {/* Numeric tick markers */}
              <div className="mt-2.5 flex justify-between px-1 text-[11px] font-medium tabular-nums text-ink-subtle">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    disabled={submitting}
                    onClick={() => setSeverity(num)}
                    className={`h-5 w-5 rounded text-center transition-colors hover:text-ink ${
                      severity === num ? 'font-bold text-white' : ''
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              {/* Scale legend */}
              <div className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4 sm:grid-cols-5">
                {SEVERITY_LEVELS.map((lvl) => {
                  const active = severity >= lvl.min && severity <= lvl.max;
                  return (
                    <div
                      key={lvl.label}
                      className={`rounded-xl border px-2.5 py-2 text-center transition-all ${
                        active ? '' : 'border-transparent bg-surface'
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: lvl.bg,
                              borderColor: lvl.border,
                              color: lvl.text,
                            }
                          : undefined
                      }
                    >
                      <span className="block text-[11px] font-semibold tabular-nums">
                        {lvl.min}–{lvl.max}
                      </span>
                      <span className="block text-[11px] opacity-85">{lvl.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {errors.severity && (
              <p className="mt-1.5 text-xs font-medium text-danger" role="alert">
                {errors.severity}
              </p>
            )}
          </div>

          {/* API Error Banner */}
          {submitError && (
            <div
              className="rounded-xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm font-medium text-red-200"
              role="alert"
            >
              {submitError}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={handleReset}
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-pill border border-line-strong bg-surface-raised px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:border-ink-subtle hover:text-ink disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RotateCcw className="h-4 w-4" />
              Clear Form
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-pill bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary-accent/40 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Symptom
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Confirmation card styled with Whoop deep forest raised surface */}
      {lastSaved && (
        <div className="rounded-card border border-secondary/35 bg-surface-forest/80 p-5 shadow-card">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  Entry recorded for {lastSaved.patient_id}
                </h3>
                <p className="mt-1 text-sm text-[#CFF6E6]">{lastSaved.description}</p>
                <p className="mt-1 text-xs tabular-nums text-[#8ADDBB]">
                  ID #{lastSaved.id} · {formatLocalDate(lastSaved.timestamp)} at{' '}
                  {formatLocalTime(lastSaved.timestamp)}
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <SeverityBadge severity={lastSaved.severity} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
