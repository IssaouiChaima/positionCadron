from sqlalchemy import Column, Integer, String, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.database import Base


class Tool(Base):
    __tablename__ = "tools"

    id = Column(Integer, primary_key=True, index=True)
    matricule = Column(String(20), unique=True, nullable=False, index=True)
    machine_id = Column(Integer, ForeignKey("machines.id"), nullable=False)
    dimension_cuivre = Column(String(50), nullable=True)
    dimension_isolation = Column(String(50), nullable=True)
    photo_path = Column(String(255), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    machine = relationship("Machine", back_populates="tools")
    alerts = relationship("Alert", back_populates="tool", cascade="all, delete-orphan")
