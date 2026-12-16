"""Add categories table and category_id to posts

Revision ID: 0002_add_categories
Revises: 0001_initial
Create Date: 2026-12-15

"""
from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision = "0002_add_categories"
down_revision = "0001_initial"
branch_labels = None
depends_on = None

PREDEFINED_CATEGORIES = [
    ("Technology", "technology", "Latest in tech, gadgets, and software development."),
    ("Travel", "travel", "Destination guides, itineraries, and travel tips."),
    ("Food", "food", "Recipes, restaurant reviews, and culinary adventures."),
    ("Lifestyle", "lifestyle", "Everyday living, productivity, and personal growth."),
    ("Business", "business", "Entrepreneurship, startups, and market insights."),
    ("Education", "education", "Learning resources, courses, and study tips."),
    ("Health", "health", "Wellness, fitness, and mental health."),
    ("Entertainment", "entertainment", "Movies, music, books, and pop culture."),
]


def upgrade() -> None:
    op.create_table(
        "categories",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("name", sa.String(length=100), nullable=False),
        sa.Column("slug", sa.String(length=100), nullable=False),
        sa.Column("description", sa.Text(), nullable=True),
        sa.Column("created_at", sa.DateTime(), nullable=True),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("name"),
        sa.UniqueConstraint("slug"),
    )
    op.create_index(op.f("ix_categories_id"), "categories", ["id"], unique=False)
    op.create_index(op.f("ix_categories_name"), "categories", ["name"], unique=True)
    op.create_index(op.f("ix_categories_slug"), "categories", ["slug"], unique=True)

    op.add_column("posts", sa.Column("category_id", sa.Integer(), nullable=True))
    op.create_foreign_key(
        "fk_posts_category_id", "posts", "categories", ["category_id"], ["id"]
    )

    # Seed predefined categories
    table = sa.table(
        "categories",
        sa.column("name", sa.String),
        sa.column("slug", sa.String),
        sa.column("description", sa.Text),
    )
    op.bulk_insert(
        table,
        [
            {"name": name, "slug": slug, "description": description}
            for name, slug, description in PREDEFINED_CATEGORIES
        ],
    )


def downgrade() -> None:
    op.drop_constraint("fk_posts_category_id", "posts", type_="foreignkey")
    op.drop_column("posts", "category_id")
    op.drop_index(op.f("ix_categories_slug"), table_name="categories")
    op.drop_index(op.f("ix_categories_name"), table_name="categories")
    op.drop_index(op.f("ix_categories_id"), table_name="categories")
    op.drop_table("categories")