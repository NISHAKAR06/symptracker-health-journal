from datetime import datetime, timedelta, timezone

from app.crud import create_symptom
from app.schemas import SymptomCreate


def test_create_valid_symptom_returns_201(client):
    payload = {
        "patient_id": "  PAT001  ",
        "description": "  Throbbing headache  ",
        "severity": 7,
    }
    response = client.post("/api/symptoms", json=payload)
    assert response.status_code == 201
    body = response.json()
    assert body["message"] == "Symptom logged successfully"
    data = body["data"]
    assert isinstance(data["id"], int)
    assert data["patient_id"] == "PAT001"
    assert data["description"] == "Throbbing headache"
    assert data["severity"] == 7
    assert "timestamp" in data
    # Verify ISO 8601 UTC parseable timestamp
    parsed_ts = datetime.fromisoformat(data["timestamp"].replace("Z", "+00:00"))
    assert parsed_ts.tzinfo is not None


def test_empty_description_returns_422(client):
    response = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT001", "description": "", "severity": 5},
    )
    assert response.status_code == 422


def test_whitespace_only_description_returns_422(client):
    response = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT001", "description": "   \t\n  ", "severity": 5},
    )
    assert response.status_code == 422


def test_severity_zero_is_rejected(client):
    response = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT001", "description": "Headache", "severity": 0},
    )
    assert response.status_code == 422


def test_severity_eleven_is_rejected(client):
    response = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT001", "description": "Headache", "severity": 11},
    )
    assert response.status_code == 422


def test_severity_one_is_accepted(client):
    response = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT001", "description": "Tiny discomfort", "severity": 1},
    )
    assert response.status_code == 201
    assert response.json()["data"]["severity"] == 1


def test_severity_ten_is_accepted(client):
    response = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT001", "description": "Extreme migraine", "severity": 10},
    )
    assert response.status_code == 201
    assert response.json()["data"]["severity"] == 10


def test_non_integer_severity_is_rejected(client):
    for bad_value in [5.5, "7", True, False, None, "high"]:
        response = client.post(
            "/api/symptoms",
            json={"patient_id": "PAT001", "description": "Headache", "severity": bad_value},
        )
        assert response.status_code == 422, f"Expected 422 for severity={bad_value!r}"


def test_patient_id_is_required(client):
    missing_response = client.post(
        "/api/symptoms",
        json={"description": "Headache", "severity": 4},
    )
    assert missing_response.status_code == 422

    blank_response = client.post(
        "/api/symptoms",
        json={"patient_id": "   ", "description": "Headache", "severity": 4},
    )
    assert blank_response.status_code == 422


def test_five_entries_stored_with_unique_timestamps_and_sorted_asc(client, db_session):
    base_time = datetime(2026, 12, 1, 9, 0, 0, tzinfo=timezone.utc)
    # Intentionally insert out of chronological order to prove ascending DB sort
    offsets_minutes = [120, 0, 240, 60, 180]
    descriptions = [
        "Fatigue",
        "Morning nausea",
        "Sharp back pain",
        "Mild headache",
        "Dizziness",
    ]
    severities = [5, 4, 8, 6, 3]

    for offset, desc, sev in zip(offsets_minutes, descriptions, severities):
        create_symptom(
            db_session,
            SymptomCreate(patient_id="PAT001", description=desc, severity=sev),
            timestamp=base_time + timedelta(minutes=offset),
        )

    response = client.get("/api/symptoms/PAT001")
    assert response.status_code == 200
    body = response.json()
    assert body["patient_id"] == "PAT001"
    assert body["total"] == 5
    items = body["data"]
    assert len(items) == 5

    timestamps = [item["timestamp"] for item in items]
    # All five timestamps must be unique
    assert len(set(timestamps)) == 5
    # Must be sorted ascending
    assert timestamps == sorted(timestamps)
    # First entry is offset 0 (Morning nausea), last entry is offset 240 (Sharp back pain)
    assert items[0]["description"] == "Morning nausea"
    assert items[-1]["description"] == "Sharp back pain"


def test_patient_isolation_prevents_cross_patient_leakage(client):
    res_a = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT_A", "description": "Patient A cough", "severity": 4},
    )
    res_b = client.post(
        "/api/symptoms",
        json={"patient_id": "PAT_B", "description": "Patient B fever", "severity": 8},
    )
    assert res_a.status_code == 201
    assert res_b.status_code == 201

    get_a = client.get("/api/symptoms/PAT_A")
    assert get_a.status_code == 200
    body_a = get_a.json()
    assert body_a["total"] == 1
    assert body_a["data"][0]["patient_id"] == "PAT_A"
    assert body_a["data"][0]["description"] == "Patient A cough"


def test_empty_patient_history_returns_empty_array(client):
    response = client.get("/api/symptoms/UNKNOWN_PAT")
    assert response.status_code == 200
    assert response.json() == {
        "patient_id": "UNKNOWN_PAT",
        "total": 0,
        "data": [],
    }

