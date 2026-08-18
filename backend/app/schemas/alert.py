from pydantic import BaseModel, ConfigDict
from datetime import datetime
from app.models.alert import AlertPriority, AlertStatus


class AlertBase(BaseModel):
    description: str
    priority: AlertPriority = AlertPriority.MOYENNE
    reporter_name: str | None = None


class AlertCreate(AlertBase):
    tool_id: int


class AlertUpdate(BaseModel):
    """Utilisé côté admin pour faire évoluer une alerte"""
    status: AlertStatus | None = None
    admin_comment: str | None = None


class AlertOut(AlertBase):
    id: int
    tool_id: int
    status: AlertStatus
    admin_comment: str | None
    created_at: datetime
    updated_at: datetime
    resolved_at: datetime | None

    model_config = ConfigDict(from_attributes=True)
