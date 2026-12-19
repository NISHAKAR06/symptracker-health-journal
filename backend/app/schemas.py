from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, ConfigDict, Field, field_validator


MAX_PATIENT_ID_LENGTH = 64
MAX_DESCRIPTION_LENGTH = 500


class SymptomCreate(BaseModel):
    """Request payload for creating a new symptom entry."""

    model_config = ConfigDict(str_strip_whitespace=False)

    patient_id: str = Field(..., description="Unique patient identifier (e.g. PAT001)")
    description: str = Field(..., description="Description of the symptom experienced")
    severity: int = Field(..., description="Symptom severity as an integer from 1 to 10")

    @field_validator("patient_id", mode="before")
    @classmethod
    def validate_patient_id(cls, value):
        if not isinstance(value, str):
            raise ValueError("Patient ID must be a string")
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Patient ID cannot be empty or whitespace only")
        if len(cleaned) > MAX_PATIENT_ID_LENGTH:
            raise ValueError(f"Patient ID must be at most {MAX_PATIENT_ID_LENGTH} characters")
        return cleaned

    @field_validator("description", mode="before")
    @classmethod
    def validate_description(cls, value):
        if not isinstance(value, str):
            raise ValueError("Description must be a string")
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Description cannot be empty or whitespace only")
        if len(cleaned) > MAX_DESCRIPTION_LENGTH:
            raise ValueError(f"Description must be at most {MAX_DESCRIPTION_LENGTH} characters")
        return cleaned

    @field_validator("severity", mode="before")
    @classmethod
    def validate_severity(cls, value):
        # Strictly reject booleans, floats, strings, etc. (no silent coercion)
        if isinstance(value, bool) or not isinstance(value, int):
            raise ValueError("Severity must be an integer between 1 and 10")
        if value < 1 or value > 10:
            raise ValueError("Severity must be between 1 and 10 inclusive")
        return value


class SymptomOut(BaseModel):
    """Serialized symptom record returned by the API."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    patient_id: str
    description: str
    severity: int
    timestamp: datetime

    @field_validator("timestamp", mode="after")
    @classmethod
    def ensure_utc_timezone(cls, value: datetime) -> datetime:
        # SQLite strips tzinfo on read; restore explicit UTC timezone
        if value.tzinfo is None:
            return value.replace(tzinfo=timezone.utc)
        return value.astimezone(timezone.utc)


class SymptomCreateResponse(BaseModel):
    message: str
    data: SymptomOut


class SymptomListResponse(BaseModel):
    patient_id: str
    total: int
    data: list[SymptomOut]


class DailyTrendPoint(BaseModel):
    date: str
    average_severity: Optional[float] = None
    count: int = 0


class AnalyticsResponse(BaseModel):
    patient_id: str
    period_days: int
    start_date: str
    end_date: str
    total_records: int
    average_severity: Optional[float] = None
    highest_severity: Optional[int] = None
    active_days: int
    daily_trend: list[DailyTrendPoint]


class HealthResponse(BaseModel):
    status: str
    service: str

