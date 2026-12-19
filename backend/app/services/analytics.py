from collections import defaultdict
from datetime import date, datetime, time, timedelta, timezone
from typing import Optional
from sqlalchemy.orm import Session

from app.crud import get_symptoms_in_window
from app.schemas import AnalyticsResponse, DailyTrendPoint


def compute_patient_analytics(
    db: Session,
    patient_id: str,
    days: int = 30,
    reference_date: Optional[date] = None,
) -> AnalyticsResponse:
    """Compute 30-day rolling analytics for a patient using UTC calendar dates.

    - Includes `days` calendar days ending on `reference_date` (defaults to today UTC).
    - Excludes entries before `start_date` and future-dated entries after `end_date`.
    - Days with no logged symptoms are represented with `average_severity=None` (not 0).
    """
    end_date = reference_date or datetime.now(timezone.utc).date()
    start_date = end_date - timedelta(days=days - 1)

    start_dt = datetime.combine(start_date, time.min, tzinfo=timezone.utc)
    end_dt = datetime.combine(end_date, time.max, tzinfo=timezone.utc)

    records = get_symptoms_in_window(db, patient_id, start_dt, end_dt)

    grouped: dict[date, list[int]] = defaultdict(list)
    all_severities: list[int] = []

    for record in records:
        ts = record.timestamp
        if ts.tzinfo is None:
            ts = ts.replace(tzinfo=timezone.utc)
        else:
            ts = ts.astimezone(timezone.utc)

        entry_date = ts.date()
        # Defensive check to strictly exclude anything outside [start_date, end_date]
        if start_date <= entry_date <= end_date:
            grouped[entry_date].append(record.severity)
            all_severities.append(record.severity)

    daily_trend: list[DailyTrendPoint] = []
    for offset in range(days):
        current_date = start_date + timedelta(days=offset)
        severities = grouped.get(current_date, [])
        if severities:
            daily_avg = round(sum(severities) / len(severities), 2)
            daily_trend.append(
                DailyTrendPoint(
                    date=current_date.isoformat(),
                    average_severity=daily_avg,
                    count=len(severities),
                )
            )
        else:
            daily_trend.append(
                DailyTrendPoint(
                    date=current_date.isoformat(),
                    average_severity=None,
                    count=0,
                )
            )

    total_records = len(all_severities)
    avg_severity = round(sum(all_severities) / total_records, 2) if total_records > 0 else None
    highest_severity = max(all_severities) if total_records > 0 else None
    active_days = len(grouped)

    return AnalyticsResponse(
        patient_id=patient_id,
        period_days=days,
        start_date=start_date.isoformat(),
        end_date=end_date.isoformat(),
        total_records=total_records,
        average_severity=avg_severity,
        highest_severity=highest_severity,
        active_days=active_days,
        daily_trend=daily_trend,
    )

