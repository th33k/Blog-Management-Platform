# Blog Management Platform

A backend system for a Blog Management Platform built with **Node.js**, **Express.js**, and **MySQL**. Supports user authentication, role-based access control (RBAC), blog CRUD operations with pagination, and automatic blog summarization.

## Features

- **JWT Authentication** — Secure register/login with token-based auth
- **Role-Based Access Control** — Admin and User roles with permission enforcement
- **Blog Management** — Full CRUD with owner/admin-level permissions
- **Auto Summarization** — Blog summaries generated automatically from content
- **Pagination & Sorting** — Configurable pagination on blog listing
- **Input Validation** — Request validation with Joi schemas
- **Security** — Helmet, CORS, rate limiting
- **Docker** — Full containerized setup with Docker Compose
- **Testing** — Unit and integration tests with Jest + Supertest

## Tech Stack

| Component   | Technology      |
|-------------|-----------------|
| Runtime     | Node.js 20      |
| Framework   | Express.js 4    |
| Database    | MySQL 8.0       |
| Auth        | JWT (jsonwebtoken) |
| Validation  | Joi             |
| Testing     | Jest, Supertest |
| Container   | Docker, Docker Compose |

## Project Structure

```
├── src/
│   ├── config/          # Environment and database configuration
│   ├── controllers/     # Request handlers
│   ├── middleware/       # Auth, authorization, validation, error handling
│   ├── repositories/    # Data access layer (MySQL queries)
│   ├── routes/          # Express route definitions
│   ├── services/        # Business logic
│   ├── utils/           # Shared utilities (ApiError, response helpers)
│   ├── validations/     # Joi validation schemas
│   ├── app.js           # Express app setup
│   └── server.js        # Server entry point
├── sql/
│   └── schema.sql       # Database schema
├── tests/               # Test files
├── docs/
│   └── postman_collection.json
├── docker-compose.yml
├── Dockerfile
├── .env.example
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 20+ (or Docker)
- MySQL 8.0 (or Docker)

### Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your MySQL credentials and a secure JWT_SECRET
   ```

4. **Create the database**
   ```bash
   mysql -u root -p < sql/schema.sql
   ```

5. **Start the server**
   ```bash
   npm run dev    # Development with auto-reload
   npm start      # Production
   ```

### Run with Docker

```bash
# Start the entire stack (API + MySQL)
docker-compose up --build

# Run in detached mode
docker-compose up --build -d

# Stop
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

The API will be available at `http://localhost:3000`.
MySQL will be available on port `3306`.

The database schema is automatically applied on first startup via Docker's init scripts.

### Run Tests

```bash
npm test
npm run test:coverage
```

## Database Schema

### `users` Table

| Column     | Type                       | Description              |
|------------|----------------------------|--------------------------|
| id         | INT (PK, AUTO_INCREMENT)   | Unique user identifier   |
| name       | VARCHAR(100)               | User display name        |
| email      | VARCHAR(255), UNIQUE       | User email (login)       |
| password   | VARCHAR(255)               | Bcrypt-hashed password   |
| role       | ENUM('admin', 'user')      | User role for RBAC       |
| created_at | TIMESTAMP                  | Creation timestamp       |
| updated_at | TIMESTAMP                  | Last update timestamp    |

### `blogs` Table

| Column     | Type                       | Description              |
|------------|----------------------------|--------------------------|
| id         | INT (PK, AUTO_INCREMENT)   | Unique blog identifier   |
| title      | VARCHAR(255)               | Blog post title          |
| content    | TEXT                       | Full blog content        |
| summary    | TEXT                       | Auto-generated summary   |
| author_id  | INT (FK → users.id)        | Blog author reference    |
| created_at | TIMESTAMP                  | Creation timestamp       |
| updated_at | TIMESTAMP                  | Last update timestamp    |

**Relationships:** `blogs.author_id` → `users.id` (CASCADE delete)

**Indexes:** `email`, `role`, `author_id`, `created_at DESC` for query performance.

## API Documentation

Base URL: `http://localhost:3000/api`

### Authentication

#### POST `/auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com", "role": "user" },
    "token": "eyJhbGciOiJI..."
  }
}
```

#### POST `/auth/login`
Login and receive a JWT token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com", "role": "user" },
    "token": "eyJhbGciOiJI..."
  }
}
```

### Users

#### GET `/users` — Admin only
Get all users. Requires `Authorization: Bearer <token>` from an admin.

**Response (200):**
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "John Doe", "email": "john@example.com", "role": "user", "created_at": "...", "updated_at": "..." }
  ]
}
```

#### GET `/users/:id` — Protected
Get user by ID. Requires authentication.

### Blogs

#### POST `/blogs` — Protected
Create a new blog post. A summary is automatically generated from the content.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "title": "My Blog Post",
  "content": "This is the full content of my blog. It discusses important topics. More content follows here."
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "My Blog Post",
    "content": "This is the full content...",
    "summary": "This is the full content of my blog. It discusses important topics. More content follows here.",
    "author_id": 1,
    "author_name": "John Doe",
    "created_at": "...",
    "updated_at": "..."
  }
}
```

#### GET `/blogs` — Public
Get all blogs with pagination.

**Query Parameters:**
| Param  | Default      | Options                              |
|--------|-------------|--------------------------------------|
| page   | 1           | Any positive integer                 |
| limit  | 10          | 1–100                                |
| sortBy | created_at  | created_at, title, updated_at        |
| order  | desc        | asc, desc                            |

**Response (200):**
```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

#### GET `/blogs/:id` — Public
Get a single blog by ID.

#### PUT `/blogs/:id` — Owner or Admin
Update a blog post. Only the author or an admin can update.

**Headers:** `Authorization: Bearer <token>`

**Request Body (partial updates allowed):**
```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

#### DELETE `/blogs/:id` — Admin only
Delete a blog post. Requires admin role.

**Headers:** `Authorization: Bearer <token>`

**Response:** `204 No Content`

### Health Check

#### GET `/health`
```json
{ "status": "ok", "timestamp": "2026-02-07T..." }
```

### Error Responses

All errors follow a consistent format:
```json
{
  "success": false,
  "message": "Error description",
  "details": ["optional", "validation", "details"]
}
```

| Status | Meaning                |
|--------|------------------------|
| 400    | Validation error       |
| 401    | Unauthorized           |
| 403    | Forbidden              |
| 404    | Not found              |
| 409    | Conflict (e.g. duplicate email) |
| 429    | Rate limit exceeded    |
| 500    | Internal server error  |

## Design Decisions

1. **Layered Architecture** — Routes → Controllers → Services → Repositories for separation of concerns.
2. **Extractive Summarization** — Blog summaries are generated locally by extracting the first few sentences, avoiding external API dependencies.
3. **Parameterized Queries** — All SQL uses parameterized queries via `mysql2` to prevent SQL injection.
4. **Password Security** — Passwords hashed with bcrypt (10 salt rounds). Never returned in API responses.
5. **Consistent Error Handling** — Custom `ApiError` class with a global error middleware for uniform error responses.
6. **Docker Health Checks** — MySQL container includes health checks; the app waits for a healthy database before starting.

## Postman Collection

Import `docs/postman_collection.json` into Postman. The collection uses variables:
- `{{baseUrl}}` — defaults to `http://localhost:3000/api`
- `{{token}}` — auto-populated after register/login requests
