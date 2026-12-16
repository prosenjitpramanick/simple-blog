from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from .. import models
from ..database import get_db
from ..schemas import CategoryOut

router = APIRouter()


@router.get("/", response_model=list[CategoryOut])
def get_categories(db: Session = Depends(get_db)):
    categories = (
        db.query(
            models.Category,
            func.count(models.Post.id).label("post_count"),
        )
        .outerjoin(models.Post, models.Post.category_id == models.Category.id)
        .group_by(models.Category.id)
        .order_by(models.Category.name)
        .all()
    )
    result = []
    for category, post_count in categories:
        cat = CategoryOut.model_validate(category)
        cat.post_count = post_count
        result.append(cat)
    return result


@router.get("/{slug}", response_model=CategoryOut)
def get_category(slug: str, db: Session = Depends(get_db)):
    category = db.query(models.Category).filter(models.Category.slug == slug).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    return category