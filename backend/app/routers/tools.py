from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.models.tool import Tool
from app.models.machine import Machine
from app.schemas.tool import ToolCreate, ToolUpdate, ToolOut
from app.utils.qrcode_generator import generate_qrcode_for_tool
from app.utils.file_upload import validate_and_save_photo

router = APIRouter(prefix="/api/tools", tags=["Outils"])


@router.get("/", response_model=list[ToolOut])
def list_tools(
    search: str | None = None,
    db: Session = Depends(get_db),
):
    query = db.query(Tool).options(joinedload(Tool.machine))
    if search:
        query = query.filter(Tool.matricule.ilike(f"%{search}%"))
    return query.all()


@router.get("/{matricule}", response_model=ToolOut)
def get_tool_by_matricule(matricule: str, db: Session = Depends(get_db)):
    """Endpoint appelé après le scan du QR Code : le frontend envoie le matricule lu"""
    tool = (
        db.query(Tool)
        .options(joinedload(Tool.machine))
        .filter(Tool.matricule == matricule)
        .first()
    )
    if not tool:
        raise HTTPException(status_code=404, detail="Aucun outil trouvé avec ce matricule")
    return tool


@router.post("/", response_model=ToolOut, status_code=status.HTTP_201_CREATED)
def create_tool(payload: ToolCreate, db: Session = Depends(get_db)):
    if db.query(Tool).filter(Tool.matricule == payload.matricule).first():
        raise HTTPException(status_code=400, detail="Ce matricule existe déjà")
    if not db.query(Machine).filter(Machine.id == payload.machine_id).first():
        raise HTTPException(status_code=400, detail="Machine inexistante")

    tool = Tool(**payload.model_dump())
    db.add(tool)
    db.commit()
    db.refresh(tool)

    generate_qrcode_for_tool(tool.matricule)

    return tool


@router.put("/{tool_id}", response_model=ToolOut)
def update_tool(tool_id: int, payload: ToolUpdate, db: Session = Depends(get_db)):
    tool = db.query(Tool).filter(Tool.id == tool_id).first()
    if not tool:
        raise HTTPException(status_code=404, detail="Outil introuvable")

    data = payload.model_dump(exclude_unset=True)

    if "matricule" in data and data["matricule"] is not None:
        new_matricule = data["matricule"].strip()
        if not new_matricule:
            raise HTTPException(status_code=400, detail="Le matricule ne peut pas être vide")
        if new_matricule != tool.matricule and db.query(Tool).filter(Tool.matricule == new_matricule).first():
            raise HTTPException(status_code=400, detail="Ce matricule existe déjà")
        data["matricule"] = new_matricule

    if "machine_id" in data and data["machine_id"] is not None:
        if not db.query(Machine).filter(Machine.id == data["machine_id"]).first():
            raise HTTPException(status_code=400, detail="Machine inexistante")

    for field, value in data.items():
        setattr(tool, field, value)

    db.commit()
    db.refresh(tool)

    if "matricule" in data and data["matricule"] != tool.matricule:
        generate_qrcode_for_tool(tool.matricule)

    return tool


@router.post("/{tool_id}/photo", response_model=ToolOut)
def upload_tool_photo(
    tool_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    tool = db.query(Tool).filter(Tool.id == tool_id).first()
    if not tool:
        raise HTTPException(status_code=404, detail="Outil introuvable")

    filepath = validate_and_save_photo(file, tool.matricule)
    tool.photo_path = filepath
    db.commit()
    db.refresh(tool)
    return tool


@router.delete("/{tool_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_tool(tool_id: int, db: Session = Depends(get_db)):
    tool = db.query(Tool).filter(Tool.id == tool_id).first()
    if not tool:
        raise HTTPException(status_code=404, detail="Outil introuvable")
    db.delete(tool)
    db.commit()
