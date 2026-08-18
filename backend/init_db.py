"""
Script utilitaire : crée toutes les tables dans MySQL à partir des modèles SQLAlchemy.
A lancer UNE FOIS que la base MySQL 'position_cadron' existe (voir docs/schema.sql).

Usage : python init_db.py
"""
from sqlalchemy import inspect, text

from app.database import Base, engine
from app.models import user, machine, tool, alert  # noqa: F401 - importe tous les modèles


def remove_legacy_tool_status_column():
    inspector = inspect(engine)
    if not inspector.has_table("tools"):
        return

    columns = [column["name"] for column in inspector.get_columns("tools")]
    if "status" not in columns:
        return

    with engine.begin() as conn:
        try:
            conn.execute(text("ALTER TABLE tools DROP INDEX idx_tools_status"))
        except Exception:
            pass

        conn.execute(text("ALTER TABLE tools DROP COLUMN status"))

    print("Colonne legacy 'tools.status' supprimée.")


if __name__ == "__main__":
    remove_legacy_tool_status_column()
    Base.metadata.create_all(bind=engine)
    print("Tables créées avec succès dans la base de données.")
