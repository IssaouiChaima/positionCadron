from pydantic import BaseModel, ConfigDict
from datetime import datetime


class MachineBase(BaseModel):
    reference: str


class MachineCreate(MachineBase):
    pass


class MachineUpdate(BaseModel):
    reference: str | None = None


class MachineOut(MachineBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
