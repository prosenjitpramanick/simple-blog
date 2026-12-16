from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from .. import models
from ..database import get_db
from ..schemas import PostCreate, PostOut, PostUpdate, PostPaginated
from .auth import get_current_user

router = APIRouter()


@router.get("/", response_model=PostPaginated)
def get_posts(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 5,
    category: Optional[str] = Query(None, description="Filter by category slug"),
):
    query = db.query(models.Post)
    if category:
        query = query.join(models.Category).filter(models.Category.slug == category)
    total = query.count()
    posts = (
        query.order_by(models.Post.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return {"total": total, "skip": skip, "limit": limit, "items": posts}


@router.get("/{post_id}", response_model=PostOut)
def get_post(post_id: int, db: Session = Depends(get_db)):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post


@router.post("/", response_model=PostOut, status_code=status.HTTP_201_CREATED)
def create_post(
    post_data: PostCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    if post_data.category_id is not None:
        category = (
            db.query(models.Category)
            .filter(models.Category.id == post_data.category_id)
            .first()
        )
        if not category:
            raise HTTPException(status_code=404, detail="Category not found")

    new_post = models.Post(
        title=post_data.title,
        content=post_data.content,
        author_id=current_user.id,
        category_id=post_data.category_id,
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post


@router.put("/{post_id}", response_model=PostOut)
def update_post(
    post_id: int,
    post_data: PostUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to update this post")

    if post_data.category_id is not None:
        category = (
            db.query(models.Category)
            .filter(models.Category.id == post_data.category_id)
            .first()
        )
        if not category:
            raise HTTPException(status_code=404, detail="Category not found")

    post.title = post_data.title
    post.content = post_data.content
    post.category_id = post_data.category_id
    db.commit()
    db.refresh(post)
    return post


@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user),
):
    post = db.query(models.Post).filter(models.Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    if post.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this post")
    db.delete(post)
    db.commit()
    return None