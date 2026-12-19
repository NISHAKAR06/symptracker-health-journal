from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas import AnalyticsResponse, MAX_PATIENT_ID_LENGTH
from app.services.analytics import compute_patient_analytics

router = APIRouter(prefix="/api", tags=["Analytics"])


@router.get(
    "/analytics/{patient_id}",
    response_model=AnalyticsResponse,
)
def get_patient_analytics(
    patient_id: str = Path(..., description="Patient identifier"),
    db: Session = Depends(get_db),
) -> AnalyticsResponse:
    """Return 30-day rolling daily average severity analytics for a patient."""
    normalized_id = patient_id.strip()
    if not normalized_id:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Patient ID cannot be empty or whitespace only.",
        )
    if len(normalized_id) > MAX_PATIENT_ID_LENGTH:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=f"Patient ID must be at most {MAX_PATIENT_ID_LENGTH} characters.",
        )
    return compute_patient_analytics(db, normalized_id, days=30)

