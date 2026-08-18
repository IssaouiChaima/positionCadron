from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.alert import Alert, AlertStatus
from app.models.tool import Tool
from app.schemas.alert import AlertCreate, AlertUpdate, AlertOut

router = APIRouter(prefix="/api/alerts", tags=["Alertes"])


@router.get("/", response_model=list[AlertOut])
def list_alerts(db: Session = Depends(get_db)):
    return db.query(Alert).order_by(Alert.created_at.desc()).all()


@router.get("/{alert_id}", response_model=AlertOut)
def get_alert(alert_id: int, db: Session = Depends(get_db)):
    alert = db.query(Alert).filter(Alert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alerte introuvable")
    return alert


@router.post("/", response_model=AlertOut, status_code=status.HTTP_201_CREATED)
def create_alert(payload: AlertCreate, db: Session = Depends(get_db)):
    if not db.query(Tool).filter(Tool.id == payload.tool_id).first():
        raise HTTPException(status_code=400, detail="Outil inexistant")

    alert = Alert(
        tool_id=payload.tool_id,
        reporter_name=payload.reporter_name,
        description=payload.description,
        priority=payload.priority,
    )
    db.add(alert)
    db.commit()
    db.refresh(alert)
    return alert


@router.put("/{alert_id}", response_model=AlertOut)
def update_alert(alert_id: int, payload: AlertUpdate, db: Session = Depends(get_db)):
    alert = db.query(Alert).filter(Alert.id == alert_id).first()
    if not alert:
        raise HTTPException(status_code=404, detail="Alerte introuvable")

    data = payload.model_dump(exclude_unset=True)
    for field, value in data.items():
        setattr(alert, field, value)

    if data.get("status") == AlertStatus.RESOLUE:
        alert.resolved_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(alert)
    return alert
