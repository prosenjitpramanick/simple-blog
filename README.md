# Blog CRUD — FastAPI + React + MySQL

A blog application with user authentication (JWT + OAuth2 password flow), posts, and comments.

## Features

- User signup / login (JWT bearer tokens, OAuth2 password flow)
- Create, read, update, delete your own posts
- View everyone's posts
- Comment on any post (edit/delete your own comments)
- Browse posts by category (Technology, Travel, Food, Lifestyle, Business, Education, Health, Entertainment)

## 🐳 Quick Start with Docker (Recommended)

You can use the provided management script:

```bash
chmod +x manage.sh
./manage.sh build  # Build images
./manage.sh up     # Start containers
./manage.sh logs   # View logs
./manage.sh down   # Stop containers
```

Alternatively, use `docker compose` directly:

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Swagger Docs: http://localhost:8000/docs
- MySQL: localhost:3307 (user: blog_user, pass: blog_password, db: blog_db)

---

## Manual Setup (Without Docker)

### Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Create the MySQL database and user:

```sql
CREATE DATABASE blog_db CHARACTER SET utf8mb4;
CREATE USER 'blog_user'@'localhost' IDENTIFIED BY 'blog_password';
GRANT ALL PRIVILEGES ON blog_db.* TO 'blog_user'@'localhost';
FLUSH PRIVILEGES;
```

Adjust `backend/.env` if your credentials differ, then start the server:

```bash
uvicorn app.main:app --reload
```

Tables are created automatically on first startup. Swagger docs: http://localhost:8000/docs

### Frontend setup

```bash
cd frontend
npm install
npm start
```

Runs at http://localhost:3000 and proxies API calls to http://localhost:8000.

## API overview

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/signup | – | Register |
| POST | /api/auth/login | – | Login (JSON), returns JWT |
| POST | /api/auth/login/oauth | – | OAuth2 password flow (Swagger Authorize) |
| GET | /api/auth/me | Bearer | Current user |
| GET | /api/posts/ | – | List all posts |
| GET | /api/posts/{id} | – | Post detail with comments |
| POST | /api/posts/ | Bearer | Create post |
| PUT | /api/posts/{id} | Bearer | Update own post |
| DELETE | /api/posts/{id} | Bearer | Delete own post |
| GET | /api/comments/post/{post_id} | – | List comments for a post |
| POST | /api/comments/post/{post_id} | Bearer | Comment on a post |
| PUT | /api/comments/{id} | Bearer | Edit own comment |
| DELETE | /api/comments/{id} | Bearer | Delete own comment |
| GET | /api/categories/ | – | List all categories with post counts |
