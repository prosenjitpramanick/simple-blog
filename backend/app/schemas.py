from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List


# ---------- Auth ----------
class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=50)
    password: str = Field(min_length=8)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class UserOut(BaseModel):
    id: int
    email: str
    username: str
    created_at: datetime

    class Config:
        from_attributes = True


# ---------- Categories ----------
class CategoryOut(BaseModel):
    id: int
    name: str
    slug: str
    description: Optional[str] = None
    post_count: Optional[int] = None

    class Config:
        from_attributes = True


# ---------- Posts ----------
class PostCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    content: str = Field(min_length=1)
    category_id: Optional[int] = None


class PostUpdate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    content: str = Field(min_length=1)
    category_id: Optional[int] = None


class CommentCreate(BaseModel):
    content: str = Field(min_length=1)


class CommentOut(BaseModel):
    id: int
    content: str
    post_id: int
    author_id: int
    created_at: datetime

    class Config:
        from_attributes = True


class CategoryBrief(BaseModel):
    id: int
    name: str
    slug: str

    class Config:
        from_attributes = True


class PostOut(BaseModel):
    id: int
    title: str
    content: str
    author_id: int
    created_at: datetime
    updated_at: datetime
    category: Optional[CategoryBrief] = None
    comments: list[CommentOut] = []

    class Config:
        from_attributes = True


class PostPaginated(BaseModel):
    total: int
    skip: int
    limit: int
    items: List[PostOut]


# ---------- OAuth ----------
class OAuth2Login(BaseModel):
    username: str
    password: str