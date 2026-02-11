# App Boilerplate (No BetterAuth)

A modern full-stack boilerplate with FastAPI backend and React 19 frontend. Built without BetterAuth to provide full control over authentication implementation.

## Architecture

```mermaid
flowchart TB
    subgraph Frontend["Frontend (React 19 + Vite)"]
        Router["React Router v7"]
        Pages["Pages"]
        Components["UI Components<br/>(Radix + Tailwind)"]
        Theme["Theme Provider<br/>(Dark/Light)"]
        
        subgraph PagesGroup["Pages"]
            Login["/login"]
            Register["/register"]
            Home["/home"]
        end
        
        subgraph UI["UI Components"]
            Button["Button"]
            Input["Input"]
            Card["Card"]
            Label["Label"]
        end
    end
    
    subgraph Backend["Backend (FastAPI)"]
        API["API Router<br/>(/auth)"]
        Schemas["Pydantic Schemas"]
        Services["Services<br/>(Auth Logic)"]
        Models["SQLAlchemy Models"]
        Database[("PostgreSQL<br/>(asyncpg)")]
        
        subgraph AuthFlow["Authentication Flow"]
            RegisterEP["POST /auth/register"]
            LoginEP["POST /auth/login"]
            JWT["JWT Token<br/>(python-jose)"]
            BCrypt["Password Hashing<br/>(bcrypt)"]
        end
    end
    
    subgraph Config["Configuration"]
        Env["Environment Variables"]
        Cors["CORS Middleware"]
        Lifespan["App Lifespan<br/>(DB Init)"]
    end
    
    Frontend <-->|"HTTP / JSON<br/>JWT Bearer Token"| Backend
    Backend -->|"SQLAlchemy 2.0<br/>AsyncSession"| Database
    Config --> Backend
```

## Tech Stack

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| Python | 3.14+ | Runtime |
| FastAPI | 0.128 | Web framework |
| SQLAlchemy | 2.0.38 | ORM (async) |
| PostgreSQL | 15+ | Database |
| asyncpg | 0.30 | Async PostgreSQL driver |
| Pydantic | 2.12 | Data validation |
| python-jose | 3.4 | JWT tokens |
| bcrypt | via passlib | Password hashing |
| Alembic | 1.14 | Database migrations |
| Uvicorn | 0.40 | ASGI server |

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2 | UI library |
| TypeScript | 5.9 | Type safety |
| Vite | 8.0 | Build tool |
| Tailwind CSS | 4.1 | Styling |
| React Router | 7.13 | Routing |
| Radix UI | latest | Headless components |
| Bun | latest | Package manager |

## Project Structure

```
.
├── back/                       # FastAPI Backend
│   ├── app/
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   └── auth.py         # Authentication endpoints
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py       # App configuration
│   │   │   └── database.py     # DB connection & session
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── user.py         # User model (SQLAlchemy)
│   │   ├── schemas/
│   │   │   ├── __init__.py
│   │   │   └── auth.py         # Pydantic schemas
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   └── auth.py         # Auth business logic
│   │   └── __init__.py
│   ├── .env                    # Environment variables
│   ├── .env.example            # Env template
│   ├── main.py                 # FastAPI app entry
│   └── requirements.txt        # Python dependencies
│
└── front/                      # React Frontend
    ├── src/
    │   ├── components/
    │   │   └── ui/             # Reusable UI components
    │   │       ├── button.tsx
    │   │       ├── card.tsx
    │   │       ├── input.tsx
    │   │       └── label.tsx
    │   ├── lib/
    │   │   └── utils.ts        # Utility functions (cn helper)
    │   ├── pages/              # Route pages
    │   │   ├── login.tsx       # Login page
    │   │   ├── register.tsx    # Register page
    │   │   └── home.tsx        # Home (protected)
    │   ├── App.tsx             # App router
    │   ├── main.tsx            # Entry point
    │   └── styles.css          # Tailwind v4 + theme vars
    ├── package.json
    ├── vite.config.ts
    └── tsconfig.json
```

## Quick Start

### Prerequisites

- Python 3.14+
- PostgreSQL 15+
- Bun (for frontend)

### Backend Setup

```bash
cd back

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Run the server
python main.py
# Or with uvicorn directly:
# uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

API Documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

```bash
cd front

# Install dependencies (using Bun)
bun install

# Create environment file
echo "VITE_API_URL=http://localhost:8000" > .env.local

# Start development server
bun dev
```

The frontend will be available at `http://localhost:5173`

## Features

### Authentication

- **Registration**: Create account with email/password
- **Login**: JWT-based authentication
- **Token Storage**: LocalStorage (can be enhanced to httpOnly cookies)
- **Protected Routes**: Automatic redirect to login if no token

### Frontend

- **Modern Stack**: React 19, TypeScript 5.9, Vite 8
- **Styling**: Tailwind CSS v4 with CSS-first configuration
- **UI Components**: Radix UI primitives (Button, Input, Card, Label)
- **Theming**: Built-in dark/light mode toggle
- **Routing**: React Router v7 with protected routes
- **Form Handling**: Native React state with validation

### Backend

- **FastAPI**: Modern, fast web framework
- **Async Support**: Full async/await with SQLAlchemy 2.0
- **Database**: PostgreSQL with asyncpg driver
- **Authentication**: JWT tokens with python-jose
- **Security**: Bcrypt password hashing
- **Validation**: Pydantic v2 schemas
- **CORS**: Configured for frontend communication

## Environment Variables

### Backend (.env)

```env
# Database
DATABASE_URL=postgresql+asyncpg://postgres:postgres@localhost:5432/app_db

# Security
SECRET_KEY=your-secret-key-change-this-in-production
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env.local)

```env
VITE_API_URL=http://localhost:8000
```

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login and get token | No |
| GET | `/health` | Health check | No |

## Database Schema

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);
```

## Development

### Backend Commands

```bash
cd back
python main.py                    # Run dev server
uvicorn main:app --reload         # Alternative
```

### Frontend Commands

```bash
cd front
bun dev                           # Start dev server
bun run build                     # Build for production
bun run lint                      # Run ESLint
bun run preview                   # Preview production build
```

## Code Quality

### Backend

- **Style**: PEP 8 compliant
- **Type Hints**: All functions typed
- **Docstrings**: Every function documented
- **Line Length**: Max 100 characters
- **Linter**: Ruff

### Frontend

- **Style**: ESLint + TypeScript strict mode
- **Formatting**: No semicolons, single quotes, 2-space indent
- **Types**: Explicit TypeScript types (no `any`)
- **Naming**: PascalCase for components, camelCase for functions

## Architecture Principles

- **Microservice-ready**: Decoupled backend/frontend
- **Clean Architecture**: Separation of concerns (API/Services/Models)
- **File Size**: Max 400 lines per file
- **Control Flow**: No deep nesting (max 2-3 levels)
- **Self-documenting**: Clear naming over comments

## License

MIT

## Contributing

This is a boilerplate project. Feel free to fork and customize for your needs.
