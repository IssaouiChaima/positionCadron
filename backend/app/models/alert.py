import enum
from sqlalchemy import Column, Integer, String, Text, Enum, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.database import Base


class AlertPriority(str, enum.Enum):
    FAIBLE = "faible"
    MOYENNE = "moyenne"
    URGENTE = "urgente"


class AlertStatus(str, enum.Enum):
    NOUVELLE = "nouvelle"
    EN_COURS = "en_cours"
    RESOLUE = "resolue"


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    tool_id = Column(Integer, ForeignKey("tools.id"), nullable=False)
    reporter_name = Column(String(100), nullable=True)  # saisi librement, pas de compte utilisateur
    description = Column(Text, nullable=False)
    priority = Column(
        Enum(AlertPriority, values_callable=lambda obj: [e.value for e in obj]),
        nullable=False,
        default=AlertPriority.MOYENNE,
    )
    status = Column(
        Enum(AlertStatus, values_callable=lambda obj: [e.value for e in obj]),
        nullable=False,
        default=AlertStatus.NOUVELLE,
    )
    admin_comment = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    resolved_at = Column(DateTime(timezone=True), nullable=True)

    tool = relationship("Tool", back_populates="alerts")
