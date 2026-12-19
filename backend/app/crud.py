from datetime import datetime, timezone
from typing import Optional
from sqlalchemy import asc, select
from sqlalchemy.orm import Session

from app.models import SymptomLog, utc_now
from app.schemas import SymptomCreate


def create_symptom(
    db: Session,
    payload: SymptomCreate,
    timestamp: Optional[datetime] = None,
) -> SymptomLog:
    """Persist a new SymptomLog with a server-generated UTC timestamp."""
    if timestamp is None:
        entry_timestamp = utc_now()
    elif timestamp.tzinfo is None:
        entry_timestamp = timestamp.replace(tzinfo=timezone.utc)
    else:
        entry_timestamp = timestamp.astimezone(timezone.utc)

    record = SymptomLog(
        patient_id=payload.patient_id,
        description=payload.description,
        severity=payload.severity,
        timestamp=entry_timestamp,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


def get_symptoms_by_patient(db: Session, patient_id: str) -> list[SymptomLog]:
    """Retrieve all symptom entries for a patient sorted ascending by timestamp then id."""
    stmt = (
        select(SymptomLog)
        .where(SymptomLog.patient_id == patient_id)
        .order_by(asc(SymptomLog.timestamp), asc(SymptomLog.id))
    )
    return list(db.scalars(stmt).all())


def get_symptoms_in_window(
    db: Session,
    patient_id: str,
    start_dt: datetime,
    end_dt: datetime,
) -> list[SymptomLog]:
    """Retrieve patient symptom entries within an inclusive UTC datetime range."""
    stmt = (
        select(SymptomLog)
        .where(
            SymptomLog.patient_id == patient_id,
            SymptomLog.timestamp >= start_dt,
            SymptomLog.timestamp <= end_dt,
        )
        .order_by(asc(SymptomLog.timestamp), asc(SymptomLog.id))
    )
    return list(db.scalars(stmt).all())

