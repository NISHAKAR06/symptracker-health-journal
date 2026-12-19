"""Development-only seed script for Symptora.

Usage:
    python scripts/seed.py          # Idempotently insert sample data for PAT001
    python scripts/seed.py --reset  # Clear all rows and re-seed sample data
"""

import argparse
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

# Allow running from either backend/ or repo root
BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from sqlalchemy import delete, select

from app.crud import create_symptom
from app.database import Base, SessionLocal, engine
from app.models import SymptomLog
from app.schemas import SymptomCreate


def _build_sample_entries(now_utc: datetime) -> list[tuple[SymptomCreate, datetime]]:
    """Build deterministic, distinct sample entries across the last 30 days."""
    base_date = now_utc.date()

    def ts(days_ago: int, hour: int, minute: int) -> datetime:
        d = base_date - timedelta(days=days_ago)
        return datetime(d.year, d.month, d.day, hour, minute, 0, tzinfo=timezone.utc)

    return [
        (SymptomCreate(patient_id="PAT001", description="Mild morning dizziness upon standing", severity=3), ts(24, 8, 15)),
        (SymptomCreate(patient_id="PAT001", description="Dull tension headache after screen time", severity=5), ts(20, 14, 30)),
        (SymptomCreate(patient_id="PAT001", description="Lower back stiffness after sitting", severity=6), ts(16, 17, 45)),
        (SymptomCreate(patient_id="PAT001", description="Persistent fatigue throughout the afternoon", severity=5), ts(12, 15, 10)),
        (SymptomCreate(patient_id="PAT001", description="Nausea after lunch with mild stomach upset", severity=4), ts(9, 13, 20)),
        (SymptomCreate(patient_id="PAT001", description="Throbbing headache on the right temple", severity=7), ts(5, 9, 40)),
        (SymptomCreate(patient_id="PAT001", description="Sharp upper back pain during movement", severity=8), ts(5, 18, 25)),
        (SymptomCreate(patient_id="PAT001", description="Lightheadedness and brief fatigue", severity=3), ts(2, 11, 5)),
        (SymptomCreate(patient_id="PAT001", description="Moderate headache easing with rest", severity=4), ts(0, 9, 0)),
    ]


def seed_database(reset: bool = False) -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        if reset:
            db.execute(delete(SymptomLog))
            db.commit()
            print("Cleared all existing symptom records.")

        now_utc = datetime.now(timezone.utc)
        entries = _build_sample_entries(now_utc)
        inserted = 0
        skipped = 0

        for payload, entry_ts in entries:
            existing = db.scalar(
                select(SymptomLog).where(
                    SymptomLog.patient_id == payload.patient_id,
                    SymptomLog.description == payload.description,
                    SymptomLog.severity == payload.severity,
                    SymptomLog.timestamp == entry_ts,
                )
            )
            if existing is not None:
                skipped += 1
                continue
            create_symptom(db, payload, timestamp=entry_ts)
            inserted += 1

        print(f"Seed complete: {inserted} inserted, {skipped} already existed.")
    finally:
        db.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Seed development sample data for Symptora.")
    parser.add_argument(
        "--reset",
        action="store_true",
        help="Clear all existing records before seeding.",
    )
    args = parser.parse_args()
    seed_database(reset=args.reset)

