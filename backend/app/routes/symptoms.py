from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.orm import Session

from app.crud import create_symptom, get_symptoms_by_patient
from app.database import get_db
from app.schemas import (
    MAX_PATIENT_ID_LENGTH,
    SymptomCreate,
    SymptomCreateResponse,
    SymptomListResponse,
    SymptomOut,
)

router = APIRouter(prefix="/api", tags=["Symptoms"])


def _normalize_patient_id(patient_id: str) -> str:
    cleaned = patient_id.strip()
    if not cleaned:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Patient ID cannot be empty or whitespace only.",
        )
    if len(cleaned) > MAX_PATIENT_ID_LENGTH:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Patient ID must be at most {MAX_PATIENT_ID_LENGTH} characters.",
        )
    return cleaned


@router.post(
    "/symptoms",
    response_model=SymptomCreateResponse,
    status_code=status.HTTP_201_CREATED,
)
def log_symptom(
    payload: SymptomCreate,
    db: Session = Depends(get_db),
) -> SymptomCreateResponse:
    """Create a new symptom log entry with a server-generated UTC timestamp."""
    record = create_symptom(db, payload)
    return SymptomCreateResponse(
        message="Symptom logged successfully",
        data=SymptomOut.model_validate(record),
    )


@router.get(
    "/symptoms/{patient_id}",
    response_model=SymptomListResponse,
)
def list_patient_symptoms(
    patient_id: str = Path(..., description="Patient identifier"),
    db: Session = Depends(get_db),
) -> SymptomListResponse:
    """Retrieve all symptom entries for a patient sorted ascending by timestamp."""
    normalized_id = _normalize_patient_id(patient_id)
    records = get_symptoms_by_patient(db, normalized_id)
    return SymptomListResponse(
        patient_id=normalized_id,
        total=len(records),
        data=[SymptomOut.model_validate(record) for record in records],
    )

