import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, posts, comments, categories
from .database import Base, engine
from alembic import command
from alembic.config import Config

# Disable public docs (Swagger/ReDoc) — set DOCS_ENABLED=true in .env to re-enable
docs_enabled = os.getenv("DOCS_ENABLED", "false").lower() == "true"

app = FastAPI(
    title="Blog API",
    version="1.0.0",
    docs_url="/docs" if docs_enabled else None,
    redoc_url="/redoc" if docs_enabled else None,
    openapi_url="/openapi.json" if docs_enabled else None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(posts.router, prefix="/api/posts", tags=["posts"])
app.include_router(comments.router, prefix="/api/comments", tags=["comments"])
app.include_router(categories.router, prefix="/api/categories", tags=["categories"])


def run_migrations():
    """Apply pending Alembic migrations on startup."""
    alembic_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "alembic")
    if not os.path.isdir(alembic_dir):
        Base.metadata.create_all(bind=engine)
        return
    alembic_cfg = Config(os.path.join(os.path.dirname(os.path.dirname(__file__)), "alembic.ini"))
    alembic_cfg.set_main_option("script_location", alembic_dir)
    command.upgrade(alembic_cfg, "head")


@app.on_event("startup")
def on_startup():
    run_migrations()


@app.get("/")
def root():
    return {"message": "Welcome to the Blog API"}