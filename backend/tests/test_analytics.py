from datetime import datetime, timedelta, timezone

from app.crud import create_symptom
from app.schemas import SymptomCreate
from app.services.analytics import compute_patient_analytics


def test_analytics_daily_averages_and_missing_days(client, db_session):
    today = datetime.now(timezone.utc).date()
    day_0_ts = datetime(today.year, today.month, today.day, 9, 0, tzinfo=timezone.utc)
    day_3_date = today - timedelta(days=3)
    day_3_ts = datetime(day_3_date.year, day_3_date.month, day_3_date.day, 10, 0, tzinfo=timezone.utc)

    # Same day entries: 6, 8, 4 -> average = 6.0
    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Headache", severity=6), day_0_ts)
    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Fatigue", severity=8), day_0_ts + timedelta(hours=2))
    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Nausea", severity=4), day_0_ts + timedelta(hours=4))

    # Another active day: severity 9
    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Back pain", severity=9), day_3_ts)

    # Different patient entry must not contaminate PAT001
    create_symptom(db_session, SymptomCreate(patient_id="PAT002", description="Fever", severity=10), day_0_ts)

    response = client.get("/api/analytics/PAT001")
    assert response.status_code == 200
    body = response.json()

    assert body["patient_id"] == "PAT001"
    assert body["period_days"] == 30
    assert body["total_records"] == 4
    assert body["highest_severity"] == 9
    assert body["active_days"] == 2
    # Overall average: (6 + 8 + 4 + 9) / 4 = 6.75
    assert body["average_severity"] == 6.75

    trend = body["daily_trend"]
    assert len(trend) == 30
    dates = [pt["date"] for pt in trend]
    assert dates == sorted(dates)

    by_date = {pt["date"]: pt for pt in trend}
    assert by_date[today.isoformat()]["average_severity"] == 6.0
    assert by_date[today.isoformat()]["count"] == 3
    assert by_date[day_3_date.isoformat()]["average_severity"] == 9.0
    assert by_date[day_3_date.isoformat()]["count"] == 1

    # Missing day must be None, not 0
    missing_date = (today - timedelta(days=1)).isoformat()
    assert by_date[missing_date]["average_severity"] is None
    assert by_date[missing_date]["count"] == 0


def test_analytics_excludes_records_outside_30_days(db_session):
    today = datetime.now(timezone.utc).date()
    old_date = today - timedelta(days=35)
    old_ts = datetime(old_date.year, old_date.month, old_date.day, 12, 0, tzinfo=timezone.utc)
    recent_date = today - timedelta(days=29)
    recent_ts = datetime(recent_date.year, recent_date.month, recent_date.day, 12, 0, tzinfo=timezone.utc)

    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Too old", severity=10), old_ts)
    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Boundary day", severity=5), recent_ts)

    result = compute_patient_analytics(db_session, "PAT001", days=30, reference_date=today)
    assert result.total_records == 1
    assert result.average_severity == 5.0
    assert result.highest_severity == 5
    assert result.active_days == 1


def test_analytics_excludes_future_records(db_session):
    today = datetime.now(timezone.utc).date()
    future_date = today + timedelta(days=2)
    future_ts = datetime(future_date.year, future_date.month, future_date.day, 12, 0, tzinfo=timezone.utc)
    today_ts = datetime(today.year, today.month, today.day, 12, 0, tzinfo=timezone.utc)

    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Future entry", severity=10), future_ts)
    create_symptom(db_session, SymptomCreate(patient_id="PAT001", description="Today entry", severity=4), today_ts)

    result = compute_patient_analytics(db_session, "PAT001", days=30, reference_date=today)
    assert result.total_records == 1
    assert result.average_severity == 4.0
    assert result.highest_severity == 4
    assert result.active_days == 1


def test_empty_analytics_return_valid_empty_state(client):
    response = client.get("/api/analytics/EMPTY_PATIENT")
    assert response.status_code == 200
    body = response.json()
    assert body["patient_id"] == "EMPTY_PATIENT"
    assert body["period_days"] == 30
    assert body["total_records"] == 0
    assert body["average_severity"] is None
    assert body["highest_severity"] is None
    assert body["active_days"] == 0
    assert len(body["daily_trend"]) == 30
    assert all(pt["average_severity"] is None and pt["count"] == 0 for pt in body["daily_trend"])

