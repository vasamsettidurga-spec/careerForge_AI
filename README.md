# 🚀 CareerForge AI — Continuous Career Intelligence Platform

CareerForge AI is an integrated, continuous career intelligence operating system for students and job-seekers. Rather than offering eight disconnected tools, CareerForge AI functions as a single unified ecosystem where every student interaction (interview responses, project evidence, job descriptions) continuously mutates the shared skill intelligence, recalculates overall career readiness, and dynamically re-prioritizes learning roadmaps.

---

## 🌟 Core Features

1. **AI Career Goal Analyzer (`/career-goal`)**: Evaluates student target roles, salaries, and timelines against current market demands and computes categorized skill gaps.
2. **Dynamic Learning Roadmap (`/roadmap`)**: Personalized stage-based learning path that dynamically adapts module priorities based on AI evaluation feedback.
3. **AI Project Generator & Evidence Center (`/projects`)**: Crafts custom portfolio project specs with user stories and milestone evidence submission.
4. **AI Resume Builder & ATS Scanner (`/resume`)**: Generates ATS-optimized resumes with section-level AI improvement actions ("Improve Summary", "Quantify Achievements").
5. **AI Interview Coach (`/interview`)**: Interactive mock interview room evaluating technical knowledge, answer depth, and communication.
6. **Adaptive Interview Engine**: Dynamically escalates question difficulty (Easy → Medium → Hard → Expert) and generates follow-ups based on response depth.
7. **Job Readiness Score Center (`/readiness`)**: Multi-pillar score engine aggregating Technical Skills, Project Evidence, Resume Quality, Interview Performance, and Job Match.
8. **Job Description Analyzer (`/jobs`)**: Parses raw job postings, extracts skill requirements, computes match %, and bridges skill gaps in the roadmap.
9. **Shared Skill Intelligence (`/skills`)**: Centralized skill matrix tracking evidence lineage across all 8 features.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion, StudentProvider React Context.
- **Backend**: Python 3.11, FastAPI, SQLAlchemy ORM, Pydantic v2.
- **AI Abstraction**: Provider-agnostic `AIProvider` interface supporting Google Gemini, OpenAI, Claude, and fallback `MockProvider`.
- **Database**: PostgreSQL (pgvector support), Redis caching, SQLite local fallback.
- **Deployment**: Docker & Docker Compose.

---

## ⚡ Quick Start & Local Setup

### 🖥️ Option 1: One-Click Windows Startup (Recommended)

Simply double-click the root batch files:
- **`SETUP.bat`**: First-time wizard that checks Node.js & Python, creates `.env`, installs npm/python packages, and seeds baseline data.
- **`START.bat`**: One-click launcher that checks ports, starts Backend (8000) & Frontend (3000), and opens `http://localhost:3000` in your browser.
- **`STOP.bat`**: Safely stops backend and frontend processes.
- **`RESTART.bat`**: Restarts both servers cleanly.

---

### 💻 Option 2: Manual Terminal Startup

#### Running the Backend

```bash
cd backend
python app/seed.py
uvicorn app.main:app --reload --port 8000
```
FastAPI Swagger documentation will be live at: `http://localhost:8000/docs`

#### Running the Frontend

```bash
cd frontend
npm run dev
```
Open `http://localhost:3000` in your browser.


### Running with Docker Compose

```bash
docker-compose up --build
```
