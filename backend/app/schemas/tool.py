from pydantic import BaseModel, ConfigDict
from datetime import datetime
from app.schemas.machine import MachineOut


class ToolBase(BaseModel):
    matricule: str
    machine_id: int
    dimension_cuivre: str | None = None
    dimension_isolation: str | None = None


class ToolCreate(ToolBase):
    pass


class ToolUpdate(BaseModel):
    matricule: str | None = None
    machine_id: int | None = None
    dimension_cuivre: str | None = None
    dimension_isolation: str | None = None


class ToolOut(BaseModel):
    id: int
    matricule: str
    dimension_cuivre: str | None
    dimension_isolation: str | None
    photo_path: str | None
    created_at: datetime
    updated_at: datetime
    machine: MachineOut

    model_config = ConfigDict(from_attributes=True)
