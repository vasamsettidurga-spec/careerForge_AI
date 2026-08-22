from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# Database session setup (supports SQLite fallback for effortless local dev if Postgres is inactive)
db_url = settings.DATABASE_URL
if db_url.startswith("postgresql+asyncpg://"):
    db_url = db_url.replace("postgresql+asyncpg://", "postgresql://")

try:
    engine = create_engine(db_url, pool_pre_ping=True)
except Exception:
    # Local fallback to SQLite memory/file engine
    engine = create_engine("sqlite:///./careerforge.db", connect_args={"check_same_thread": False})

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
